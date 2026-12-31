import assert from "node:assert";
import { isValidBscAddress, shortAddress, withdrawButtonState, withdrawalOutcome, planWithdrawal } from "../src/withdraw.js";
import { nextStatus, statusLabel } from "../src/modes.js";
import { applyReset, RESET_DEFAULTS } from "../src/reset.js";

let n = 0;
const good = "0x" + "a".repeat(40);
const checksummed = "0x" + "aB".repeat(20); // mixed case (EIP-55 style) accepted
for (const v of [good, checksummed, "0x" + "F".repeat(40), "  " + good + "  "]) {
  assert.equal(isValidBscAddress(v), true, v); n++;
}
for (const v of ["", "0x", "0x" + "a".repeat(39), "0x" + "a".repeat(41),
  "a".repeat(40), "0X" + "a".repeat(40), "0x" + "g".repeat(40),
  "3ppxPayAddressNotAWallet", null, undefined, 42]) {
  assert.equal(isValidBscAddress(v), false, String(v)); n++;
}
assert.equal(shortAddress(good), "0xaaaaaa…aaaaaa"); n++;

// Withdraw (receiver step) only after received/claimed, only to a valid wallet.
assert.equal(withdrawButtonState("received", good).disabled, false); n++;
assert.equal(withdrawButtonState("claimed", good).disabled, false); n++;
for (const s of ["idle", "waiting", "withdrawn", "retired"]) {
  assert.equal(withdrawButtonState(s, good).disabled, true, s); n++;
}
assert.equal(withdrawButtonState("received", "0x123").disabled, true); n++;
assert.equal(withdrawButtonState("claimed", "").disabled, true); n++;

// Lifecycle: sender receive -> receiver withdraw -> one-time auto-retire.
assert.equal(nextStatus("one-time", "received", "withdraw"), "withdrawn"); n++;
assert.equal(nextStatus("one-time", "claimed", "withdraw"), "withdrawn"); n++;
assert.equal(nextStatus("persistent", "claimed", "withdraw"), "withdrawn"); n++;
assert.equal(nextStatus("one-time", "withdrawn", "retire"), "retired"); n++;
assert.throws(() => nextStatus("one-time", "waiting", "withdraw"), /Cannot withdraw/); n++;
assert.throws(() => nextStatus("persistent", "withdrawn", "retire"), /not closed forever/); n++;
assert.match(statusLabel("withdrawn"), /Withdrawn to external wallet \/ custodial wallet.*practice/); n++;

// Outcome: one-time auto-retires, reusable (Persistent) stays active (back to waiting).
assert.deepEqual(withdrawalOutcome("one-time"), { status: "retired", autoRetire: true }); n++;
assert.deepEqual(withdrawalOutcome("persistent"), { status: "waiting", autoRetire: false }); n++;

// Mode-switch reset clears the withdrawal field and its state.
const els = {};
for (const id of Object.keys(RESET_DEFAULTS))
  els[id] = { value: good, textContent: "old", disabled: false };
applyReset(els);
assert.equal(els["withdraw-address"].value, ""); n++;
assert.equal(els["withdraw"].disabled, true); n++;
assert.equal(els["withdraw-result"].textContent, ""); n++;
assert.equal(els["withdraw-validate-result"].textContent, ""); n++;
// Partial withdrawal: Reusable (Persistent) only; One-time locked to full.
assert.deepEqual(planWithdrawal("persistent", 100, 50), { ok: true, amount: 50, remaining: 50, partial: true, locked: false }); n++;
assert.deepEqual(planWithdrawal("persistent", 100, 100), { ok: true, amount: 100, remaining: 0, partial: false, locked: false }); n++;
assert.deepEqual(planWithdrawal("persistent", 50, 12.5), { ok: true, amount: 12.5, remaining: 37.5, partial: true, locked: false }); n++;
assert.equal(planWithdrawal("persistent", 100, 101).ok, false); n++;
assert.equal(planWithdrawal("persistent", 100, 0).ok, false); n++;
assert.equal(planWithdrawal("persistent", 100, "").ok, false); n++;
assert.equal(planWithdrawal("persistent", 0, 10).ok, false); n++;
// One-time ignores a partial request and locks to full received.
assert.deepEqual(planWithdrawal("one-time", 100, 50), { ok: true, amount: 100, remaining: 0, partial: false, locked: true }); n++;
assert.deepEqual(planWithdrawal("one-time", 100, ""), { ok: true, amount: 100, remaining: 0, partial: false, locked: true }); n++;
assert.equal(withdrawButtonState("claimed", good, false).disabled, true); n++;
assert.deepEqual(withdrawalOutcome("persistent", 50), { status: "claimed", autoRetire: false }); n++;
assert.deepEqual(withdrawalOutcome("persistent", 0), { status: "waiting", autoRetire: false }); n++;
assert.deepEqual(withdrawalOutcome("one-time", 0), { status: "retired", autoRetire: true }); n++;
// reset clears amount/balance
assert.equal(els["withdraw-amount"].value, ""); n++;
assert.equal(els["withdraw-amount"].disabled, true); n++;
assert.match(els["shielded-balance"].textContent, /Private balance \(practice\): 0/); n++;
console.log(`${n} withdraw tests pass`);
