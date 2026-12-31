import assert from "node:assert";
import { encryptBackup, decryptBackup } from "../src/backup.js";
import { nextStatus, statusLabel } from "../src/modes.js";

const payload = { keyring: { storageKey: "0xabc" }, payAddress: "3ppxTest", mode: "persistent" };
const file = await encryptBackup(payload, "correct horse battery");
assert.equal(file.format, "veilpay-backup");
assert.ok(!JSON.stringify(file).includes("3ppxTest"), "ciphertext must not leak plaintext");
assert.deepEqual(await decryptBackup(file, "correct horse battery"), payload);
await assert.rejects(() => decryptBackup(file, "wrong password!"), /Wrong password/);
await assert.rejects(() => encryptBackup(payload, "short"), /at least 8/);
await assert.rejects(() => decryptBackup({ format: "nope" }, "whatever123"), /Not a VeilPay/);

// one-time lifecycle
let s = "idle";
s = nextStatus("one-time", s, "create"); assert.equal(s, "waiting");
s = nextStatus("one-time", s, "receive"); assert.equal(s, "received");
s = nextStatus("one-time", s, "claim"); assert.equal(s, "claimed");
s = nextStatus("one-time", s, "retire"); assert.equal(s, "retired");
s = nextStatus("one-time", s, "create"); assert.equal(s, "waiting");
assert.throws(() => nextStatus("persistent", "claimed", "retire"), /not closed forever/);
assert.throws(() => nextStatus("one-time", "waiting", "retire"), /Confirm you received it before/);
assert.throws(() => nextStatus("one-time", "waiting", "claim"), /Cannot claim/);
assert.match(statusLabel("retired"), /make a fresh one/);
console.log("14 backup+mode tests pass");
