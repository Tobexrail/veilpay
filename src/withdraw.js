// External BSC withdrawal wallet validation + withdraw/burn outcome.
// Address format: 0x followed by exactly 40 hex characters. EIP-55
// checksum casing is optional (all-lower, all-upper and checksummed
// mixed-case are all accepted); format is what gates the simulation.
const BSC_ADDRESS = /^0x[0-9a-fA-F]{40}$/;

export function isValidBscAddress(value) {
  return typeof value === "string" && BSC_ADDRESS.test(value.trim());
}

export function shortAddress(value) {
  const v = String(value || "").trim();
  return v.length > 14 ? `${v.slice(0, 8)}…${v.slice(-6)}` : v;
}

// Withdraw is the receiver's step, after the sender's shielded transfer has
// been received (claiming first is optional in the demo flow).
export function withdrawButtonState(status, address, amountValid = true) {
  return { disabled: !((status === "received" || status === "claimed") && isValidBscAddress(address) && amountValid) };
}

const round8 = (n) => Math.round(n * 1e8) / 1e8;

// Partial withdrawal is Reusable (Persistent)-only. One-time must withdraw the full
// received amount: leaving a remainder in a tab-only keyring risks losing
// it on close/refresh and turns a one-time address into a reused address.
export function planWithdrawal(mode, received, requested) {
  const bal = Number(received);
  if (!Number.isFinite(bal) || bal <= 0) return { ok: false, error: "No private balance (shielded balance) to withdraw yet." };
  if (mode === "one-time") {
    return { ok: true, amount: round8(bal), remaining: 0, partial: false, locked: true };
  }
  const amt = Number(requested);
  if (!Number.isFinite(amt) || amt <= 0) return { ok: false, error: "Enter an amount to withdraw above 0." };
  if (amt > bal + 1e-9) return { ok: false, error: `Amount is more than your private balance (shielded balance) (${round8(bal)}).` };
  const amount = round8(Math.min(amt, bal));
  const remaining = round8(bal - amount);
  return { ok: true, amount, remaining, partial: remaining > 0, locked: false };
}

// After a simulated withdraw/burn: a one-time address auto-retires so it
// can never be reused; a reusable address stays active for the next payment.
export function withdrawalOutcome(mode, remaining = 0) {
  if (mode === "one-time") return { status: "retired", autoRetire: true };
  // Reusable (Persistent) with a remainder stays claimed so the receiver can withdraw
  // the rest later; fully withdrawn returns to waiting for next payment.
  return remaining > 0
    ? { status: "claimed", autoRetire: false }
    : { status: "waiting", autoRetire: false };
}
