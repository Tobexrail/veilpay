import assert from "node:assert";
import { readFileSync } from "node:fs";
import { formatReceiptText, isShareableReceipt, copyReceiptText, shareReceiptText, createPracticeReceipt, verifyReceipt } from "../src/receipt.js";
import { RESET_DEFAULTS } from "../src/reset.js";

const receipt = await createPracticeReceipt({ kind: "sender practice receipt", commitment: "abc123", amount: "50", token: "USDT", note: "Test payment", disclosedTo: "the receiver, only if you choose to share it", simulated: true });
assert.equal(isShareableReceipt(receipt), true);
assert.equal(isShareableReceipt(null), false);
assert.equal(isShareableReceipt({ amount: "50" }), false);
assert.equal(isShareableReceipt({ ...receipt, signature: "" }), false, "unsigned is not shareable");
assert.equal((await verifyReceipt(receipt)).ok, true, "signature verifies");
assert.equal((await verifyReceipt({ ...receipt, amount: "5000" })).ok, false, "forged amount detected");
const text = formatReceiptText(receipt);
assert.match(text, /VeilPay sender practice receipt/);
assert.match(text, /Amount: 50 USDT/);
assert.match(text, /Practice receipt only: no real money moved/);
assert.match(text, /not official proof/);
assert.doesNotMatch(text, /auditor|\btax\b/i);
assert.match(text, /abc123/); assert.match(text, new RegExp(receipt.receiptHash));
assert.doesNotMatch(text, /private key \(keyring\) is|seed phrase|backup password/i);
assert.equal(formatReceiptText(null), "");

// Copy: clipboard path, fallback path, empty, failure.
let copied = "";
let r = await copyReceiptText(text, { clipboard: { writeText: async (t) => { copied = t; } } });
assert.equal(r.status, "copied"); assert.equal(copied, text); assert.match(r.message, /copied/);
r = await copyReceiptText(text, { fallbackCopy: async (t) => { copied = t; } });
assert.equal(r.status, "copied");
r = await copyReceiptText("", {});
assert.equal(r.status, "empty");
r = await copyReceiptText(text, { clipboard: { writeText: async () => { throw new Error("no"); } } });
assert.equal(r.status, "copy-failed");

// Share: Web Share success, cancel, unsupported -> copy fallback, share error -> copy fallback.
let shared = null;
r = await shareReceiptText(text, { navigatorLike: { share: async (d) => { shared = d; } } });
assert.equal(r.status, "shared"); assert.equal(shared.text, text); assert.equal(shared.title, "VeilPay practice receipt");
r = await shareReceiptText(text, { navigatorLike: { share: async () => { const e = new Error("x"); e.name = "AbortError"; throw e; } } });
assert.equal(r.status, "cancelled"); assert.match(r.message, /Nothing was sent/);
r = await shareReceiptText(text, { navigatorLike: {}, copyText: async () => ({ ok: true }) });
assert.equal(r.status, "copied-fallback");
r = await shareReceiptText(text, { navigatorLike: { share: async () => { throw new Error("boom"); } }, copyText: async () => ({ ok: true }) });
assert.equal(r.status, "copied-fallback");
r = await shareReceiptText(text, { navigatorLike: {}, copyText: async () => ({ ok: false }) });
assert.equal(r.status, "share-failed");
r = await shareReceiptText("", {});
assert.equal(r.status, "empty");

// UI wiring: both views have disabled-until-receipt copy + share buttons.
const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
for (const id of ["copy-receipt", "share-receipt", "sender-copy-receipt", "sender-share-receipt"]) {
  assert.match(html, new RegExp(`id="${id}"[^>]*disabled`), `${id} present and disabled until receipt exists`);
}
assert.match(html, /Copy (signed )?(proof|practice) receipt/); assert.match(html, /Share (signed )?(proof|practice) receipt/);
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
assert.match(main, /renameLegacyReceiptLabels/, "live page always says practice receipt");
assert.match(main, /navigator\.share|shareReceiptText/);
assert.match(main, /copyReceiptText/);
// Reset disables share/copy and clears feedback in both views.
for (const id of ["copy-receipt", "share-receipt", "sender-copy-receipt", "sender-share-receipt"]) {
  assert.equal(RESET_DEFAULTS[id]?.disabled, true, `${id} reset disabled`);
}
assert.equal(RESET_DEFAULTS["receipt-share-result"]?.text, "");
assert.equal(RESET_DEFAULTS["sender-receipt-share-result"]?.text, "");
console.log("receipt share tests passed");
// QR / locked link / signed receipt / mode / SDK suite runs here until the
// package.json test list is updated at integration to name it directly.
await import("./test_qr_link_receipt.mjs");
