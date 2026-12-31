"""VeilPay Checkpoint A — SIMULATION ONLY.

Private payment intent + shielded-pool model for BNB Privacy Hackathon
(AnomaPay track concept). This is NOT AnomaPay, NOT zero-knowledge,
and moves NO funds. It proves the product flow: shield -> private
transfer -> selective disclosure, with commitments/nullifiers modelled
by SHA-256 so double-spend and tampering are detectable in tests.
Real build must use @anomaorg/anoma-app-sdk + Heliax backend credentials.
"""
from __future__ import annotations
import hashlib, json, secrets
from dataclasses import dataclass, field

def _h(*parts: str) -> str:
    return hashlib.sha256("|".join(parts).encode()).hexdigest()

@dataclass
class Note:
    owner_pay_address: str
    amount: int  # smallest unit, e.g. wei-style integer
    token: str
    secret: str = field(default_factory=lambda: secrets.token_hex(16))
    @property
    def commitment(self) -> str:
        return _h("commit", self.owner_pay_address, str(self.amount), self.token, self.secret)
    @property
    def nullifier(self) -> str:
        return _h("nullify", self.secret)

@dataclass
class PaymentIntent:
    payer_pay_address: str
    payee_pay_address: str
    amount: int
    token: str
    memo_hash: str = ""
    @property
    def intent_id(self) -> str:
        return _h("intent", self.payer_pay_address, self.payee_pay_address,
                  str(self.amount), self.token, self.memo_hash)[:32]
    def public_view(self) -> dict:
        """What an outside observer sees: no parties, no amount."""
        return {"intent_id": self.intent_id, "token": self.token,
                "parties": "hidden", "amount": "hidden", "simulated": True}

class ShieldedPoolSim:
    """In-memory shielded pool simulation. Labelled simulation everywhere."""
    def __init__(self) -> None:
        self._notes: dict[str, Note] = {}       # commitment -> note
        self._spent_nullifiers: set[str] = set()
        self.events: list[dict] = []

    def shield(self, owner_pay_address: str, amount: int, token: str) -> Note:
        if amount <= 0: raise ValueError("amount must be positive")
        note = Note(owner_pay_address, amount, token)
        self._notes[note.commitment] = note
        self.events.append({"type": "shield", "commitment": note.commitment[:16],
                            "amount": "hidden", "simulated": True})
        return note

    def private_transfer(self, note: Note, payee_pay_address: str,
                         amount: int) -> tuple[Note, Note | None]:
        if amount <= 0 or amount > note.amount:
            raise ValueError("invalid transfer amount")
        if note.commitment not in self._notes:
            raise ValueError("unknown note")
        if note.nullifier in self._spent_nullifiers:
            raise ValueError("double-spend: note already spent")
        self._spent_nullifiers.add(note.nullifier)
        del self._notes[note.commitment]
        payee_note = Note(payee_pay_address, amount, note.token)
        self._notes[payee_note.commitment] = payee_note
        change = None
        if note.amount - amount > 0:
            change = Note(note.owner_pay_address, note.amount - amount, note.token)
            self._notes[change.commitment] = change
        self.events.append({"type": "private_transfer",
                            "nullifier": note.nullifier[:16],
                            "parties": "hidden", "amount": "hidden",
                            "simulated": True})
        return payee_note, change

    def balance(self, owner_pay_address: str, token: str) -> int:
        return sum(n.amount for n in self._notes.values()
                   if n.owner_pay_address == owner_pay_address and n.token == token)

    def selective_disclosure(self, note: Note, audience: str) -> dict:
        """Owner-chosen proof for e.g. an auditor: reveals only this note."""
        return {"audience": audience, "owner": note.owner_pay_address,
                "amount": note.amount, "token": note.token,
                "commitment": note.commitment,
                "proof": _h("disclose", note.commitment, audience),
                "simulated": True}

def demo() -> dict:
    pool = ShieldedPoolSim()
    alice, bob = "pay_alice_demo", "pay_bob_demo"
    note = pool.shield(alice, 100_000, "USDT")
    intent = PaymentIntent(alice, bob, 40_000, "USDT", _h("invoice-001"))
    bob_note, change = pool.private_transfer(note, bob, 40_000)
    return {"simulated": True, "intent_public_view": intent.public_view(),
            "bob_balance": pool.balance(bob, "USDT"),
            "alice_change_balance": pool.balance(alice, "USDT"),
            "events": pool.events}

if __name__ == "__main__":
    print(json.dumps(demo(), indent=2))
