// VeilPay local proof — reproducible, offline, no real money, no fake hash.
//
// Verifies, using the REAL @anomaorg/anoma-app-sdk and the app's own
// src/ modules, that everything VeilPay claims is "real today" actually
// runs locally:
//   1. SDK init + keyring creation + Pay Address derivation
//   2. Pay Address checksum validation (valid passes, 1-char tamper fails)
//   3. Encrypted backup -> restore round-trip (same Pay Address),
//      wrong password rejected, ciphertext leaks no plaintext
//   4. Payment intent validation + SHA-256 commitment + #pay= link codec
//   5. Selective-disclosure receipt text (simulation-marked, no secrets)
//   6. One-time vs reusable lifecycle + withdrawal planning rules
//
// It does NOT move money and does NOT print any transaction hash —
// the shielded transfer step is blocked on Heliax backend credentials
// (see PROOF.md / README). Exit code 0 = every check passed.
//
// Run from the repo root:  npm install && node proof/verify-local.mjs

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// The SDK's WASM bindings initialise via fetch(file://…wasm), which
// browsers support but Node's fetch does not. Serve file: URLs from
// disk so the exact same SDK code runs offline in Node. No network.
const nativeFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = String(input?.url ?? input);
  if (url.startsWith("file:")) {
    const bytes = await readFile(fileURLToPath(url));
    return new Response(bytes, { headers: { "content-type": "application/wasm" } });
  }
  return nativeFetch(input, init);
};

const {
  initSdk, createUserKeyring, getPayAddressFromKeyring,
  isValidPayAddress, toUserKeyringJson, fromUserKeyringJson,
} = await import("@anomaorg/anoma-app-sdk");
const { encryptBackup, decryptBackup } = await import("../src/backup.js");
const { validateIntent } = await import("../src/intent.js");
const { createPracticeReceipt, verifyReceipt, formatReceiptText, isShareableReceipt } = await import("../src/receipt.js");
const { encodePaymentFragment, decodePaymentFragment } = await import("../src/payment-link.js");
const { nextStatus, retireButtonState } = await import("../src/modes.js");
const { planWithdrawal, withdrawalOutcome, isValidBscAddress } = await import("../src/withdraw.js");

let passed = 0, failed = 0;
function check(name, condition, detail = "") {
  if (condition) { passed++; console.log(`  PASS  ${name}${detail ? ` — ${detail}` : ""}`); }
  else { failed++; console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ""}`); }
}
const sha256 = async (text) => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

console.log("VeilPay local proof (offline, no real money, no transaction hash)\n");

console.log("[1] AnomaPay SDK: init, keyring, Pay Address");
await initSdk();
const keyring = createUserKeyring();
const payAddress = getPayAddressFromKeyring(keyring);
check("initSdk() + createUserKeyring() run locally", Boolean(keyring));
check("getPayAddressFromKeyring() returns a 184-character Pay Address",
  payAddress.length === 184, `length=${payAddress.length}, starts ${payAddress.slice(0, 12)}…`);
const second = getPayAddressFromKeyring(createUserKeyring());
check("a second keyring yields a different Pay Address", second !== payAddress);

console.log("\n[2] Checksum validation (isValidPayAddress)");
check("fresh Pay Address validates", isValidPayAddress(payAddress) === true);
const last = payAddress.at(-1);
const tampered = payAddress.slice(0, -1) + (last === "A" ? "B" : "A");
check("one-character tamper fails the checksum", isValidPayAddress(tampered) === false);
check("garbage string fails the checksum", isValidPayAddress("not-an-address") === false);

console.log("\n[3] Encrypted backup -> restore (src/backup.js, real keyring JSON)");
const password = "proof-only-throwaway-password";
const payload = { keyring: toUserKeyringJson(keyring), payAddress, mode: "persistent", created: new Date().toISOString() };
const backupFile = await encryptBackup(payload, password);
check("backup format is veilpay-backup v1, PBKDF2-SHA256-210000 + AES-GCM-256",
  backupFile.format === "veilpay-backup" && backupFile.kdf === "PBKDF2-SHA256-210000" && backupFile.cipher === "AES-GCM-256");
check("ciphertext contains neither the Pay Address nor the keyring JSON",
  !backupFile.ciphertext.includes(payAddress) && !JSON.stringify(backupFile).includes(JSON.stringify(payload.keyring).slice(20, 60)));
const restoredPayload = await decryptBackup(backupFile, password);
const restoredAddress = getPayAddressFromKeyring(fromUserKeyringJson(restoredPayload.keyring));
check("restore reproduces the exact same Pay Address", restoredAddress === payAddress);
check("restored Pay Address still validates", isValidPayAddress(restoredAddress) === true);
let wrongPasswordRejected = false;
try { await decryptBackup(backupFile, "wrong-password-entirely"); } catch { wrongPasswordRejected = true; }
check("wrong password is rejected", wrongPasswordRejected);

console.log("\n[4] Payment intent, commitment, locked #pay= link (src/intent.js, src/payment-link.js)");
const intent = { to: payAddress, amount: "50", token: "USDT", note: "Proof payment", created: new Date().toISOString() };
check("valid intent passes validateIntent()", validateIntent(intent).length === 0);
check("zero amount is rejected", validateIntent({ ...intent, amount: "0" }).length > 0);
check("over-long note is rejected", validateIntent({ ...intent, note: "x".repeat(141) }).length > 0);
const commitment = await sha256(JSON.stringify(intent));
check("commitment is a 64-hex SHA-256 and is deterministic",
  /^[0-9a-f]{64}$/.test(commitment) && commitment === (await sha256(JSON.stringify(intent))));
check("commitment itself reveals neither address nor amount",
  !commitment.includes(payAddress.slice(0, 16)) && !commitment.includes("50 USDT"));
const { fragment, encrypted } = await encodePaymentFragment(intent);
const { intent: decoded, encrypted: decodedEncrypted } = await decodePaymentFragment(fragment);
check("#pay= invoice link is AES-GCM locked and round-trips to the same intent",
  encrypted === true && decodedEncrypted === true && decoded.to === intent.to && decoded.amount === intent.amount && decoded.token === intent.token);
check("locked link payload is not readable plain text",
  !fragment.includes(payAddress.slice(0, 24)) && !fragment.includes("Proof"));

console.log("\n[5] Signed practice receipt (src/receipt.js)");
const receipt = await createPracticeReceipt({ kind: "sender proof", commitment, amount: intent.amount,
  token: intent.token, note: intent.note,
  disclosedTo: "receiver or trusted checker (auditor) of your choice", simulated: true });
const receiptText = formatReceiptText(receipt);
check("receipt is shareable, signed, and carries commitment + receipt check code",
  isShareableReceipt(receipt) && receiptText.includes(commitment) && receiptText.includes(receipt.receiptHash));
check("receipt is honestly marked practice: no real money, not official proof",
  receiptText.includes("no real money moved") && receiptText.includes("not official proof"));
const verdict = await verifyReceipt(receipt);
const tamperedVerdict = await verifyReceipt({ ...receipt, amount: "5000" });
check("signature check passes untouched and fails on a changed amount",
  verdict.ok === true && tamperedVerdict.ok === false);
check("receipt contains no keyring, backup or password material",
  !receiptText.includes(password) && !receiptText.includes(JSON.stringify(payload.keyring).slice(20, 60)));

console.log("\n[6] Lifecycle + withdrawal rules (src/modes.js, src/withdraw.js)");
check("one-time: waiting -> received -> claimed -> retired",
  nextStatus("one-time", "waiting", "receive") === "received" &&
  nextStatus("one-time", "received", "claim") === "claimed" &&
  nextStatus("one-time", "claimed", "retire") === "retired");
let reusableRetireBlocked = false;
try { nextStatus("persistent", "claimed", "retire"); } catch { reusableRetireBlocked = true; }
check("reusable address can never be retired", reusableRetireBlocked && retireButtonState("persistent", "claimed").hidden);
const oneTimePlan = planWithdrawal("one-time", 50, 10);
check("one-time withdrawal is locked to the full amount",
  oneTimePlan.ok && oneTimePlan.amount === 50 && oneTimePlan.remaining === 0 && oneTimePlan.locked);
const partialPlan = planWithdrawal("persistent", 50, 20);
check("reusable withdrawal allows a partial amount, remainder stays shielded",
  partialPlan.ok && partialPlan.amount === 20 && partialPlan.remaining === 30 && partialPlan.partial);
check("withdrawal outcome: one-time auto-retires, reusable stays active",
  withdrawalOutcome("one-time", 0).status === "retired" &&
  withdrawalOutcome("persistent", 30).status === "claimed");
check("BSC withdrawal address format gate (0x + 40 hex)",
  isValidBscAddress("0x" + "a".repeat(40)) && !isValidBscAddress("0x1234"));

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
console.log("No network call was made, no money moved, and no transaction hash exists to show —");
console.log("the shielded mint/send/burn step is blocked on Heliax credentials (see PROOF.md).");
process.exit(failed ? 1 : 0);
