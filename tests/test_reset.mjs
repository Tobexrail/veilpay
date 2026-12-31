import assert from "node:assert";
import { applyReset, RESET_DEFAULTS } from "../src/reset.js";

// Simulate a fully dirty session from the previous mode.
function dirtyEls() {
  const els = {};
  for (const id of Object.keys(RESET_DEFAULTS))
    els[id] = { value: "OLD-SECRET-VALUE", textContent: "old result", disabled: false };
  els["amount"].value = "999"; els["token"].value = "BNB";
  els["copy-link"].textContent = "Copied";
  els["create-keyring"].textContent = "Make a fresh private key + receiving address";
  return els;
}

let n = 0;
for (const direction of ["one-time->persistent", "persistent->one-time"]) {
  const els = dirtyEls();
  applyReset(els);
  // every field back to its fresh-session default, nothing old survives
  for (const [id, d] of Object.entries(RESET_DEFAULTS)) {
    if ("value" in d) assert.equal(els[id].value, d.value, `${direction} ${id} value`);
    if ("text" in d) assert.equal(els[id].textContent, d.text, `${direction} ${id} text`);
    if ("disabled" in d) assert.equal(els[id].disabled, d.disabled, `${direction} ${id} disabled`);
    if ("value" in d) assert.ok(!String(els[id].value).includes("OLD"), `${direction} ${id} leaked old value`);
    if ("text" in d) assert.ok(!String(els[id].textContent).includes("old result"), `${direction} ${id} leaked old text`);
  }
  n++;
}
// spot-check the defaults Tobex asked for
const els = dirtyEls(); applyReset(els);
assert.equal(els["amount"].value, "50"); n++;
assert.equal(els["token"].value, "USDT"); n++;
assert.equal(els["my-address"].textContent, "Not created yet."); n++;
assert.equal(els["status"].textContent, "No receiving address yet"); n++;
assert.equal(els["backup-password"].value, ""); n++;
assert.equal(els["restore-file"].value, ""); n++;
assert.equal(els["copy-link"].textContent, "Copy payment request link"); n++;
assert.equal(els["simulate"].disabled, true); n++;
// missing elements are skipped, not fatal
applyReset({}); n++;
console.log(`${n} reset tests pass`);
