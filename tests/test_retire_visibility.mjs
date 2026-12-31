import assert from "node:assert";
import { retireButtonState, nextStatus, STATUSES } from "../src/modes.js";

let n = 0;
// Reusable-address mode (Persistent): retire button hidden + disabled at every status,
// so "Close this one-time address forever" can never appear there.
for (const s of STATUSES) {
  const st = retireButtonState("persistent", s);
  assert.equal(st.hidden, true, `persistent/${s} hidden`); n++;
  assert.equal(st.disabled, true, `persistent/${s} disabled`); n++;
}
// One-time mode: always visible; enabled only after claim.
for (const s of STATUSES) {
  const st = retireButtonState("one-time", s);
  assert.equal(st.hidden, false, `one-time/${s} visible`); n++;
  assert.equal(st.disabled, s !== "claimed", `one-time/${s} disabled=${s !== "claimed"}`); n++;
}
// Lifecycle guard still holds behind the UI.
assert.equal(nextStatus("one-time", "claimed", "retire"), "retired"); n++;
assert.throws(() => nextStatus("persistent", "claimed", "retire"), /not closed forever/); n++;
assert.throws(() => nextStatus("one-time", "waiting", "retire"), /Confirm you received it before/); n++;
console.log(`${n} retire-visibility tests pass`);
