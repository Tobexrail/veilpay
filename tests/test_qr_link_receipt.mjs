import assert from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { qrMatrix, qrSvg } from "../src/qr.js";
import {
  LINK_PRIVACY_WARNING, NO_SYNC_NOTICE, buildPaymentLink,
  decodePaymentFragment, extractPaymentFragment, isPaymentFragment, b64urlDecode,
} from "../src/payment-link.js";
import {
  createPracticeReceipt, verifyReceipt, verifyReceiptText, formatReceiptText,
  parseReceiptInput, isShareableReceipt, PRACTICE_RECEIPT_DISCLAIMER,
} from "../src/receipt.js";
import { enforceSingleMode, resolveModeSelection, normalizeMode } from "../src/modes.js";
import { sdkStatusView, isSdkReady, normalizeSdkState } from "../src/sdk-state.js";
import { copyText, shareText } from "../src/clipboard.js";
import { isSenderLink } from "../src/sender.js";

let n = 0;
const ok = (cond, msg) => { assert(cond, msg); n += 1; };

// ---- QR: local generation, no external API ------------------------------
const addr184 = "3ppx" + "A".repeat(180);
const qr = qrMatrix(addr184);
ok(qr.size >= 41 && qr.modules.length === qr.size, "Pay Address QR matrix sized");
ok(qr.modules[0][0] && qr.modules[0][6] && qr.modules[6][0], "finder pattern top-left");
ok(qr.modules[0][qr.size - 1] && qr.modules[qr.size - 1][0], "finder patterns other corners");
const svg = qrSvg(addr184, { label: "QR code for your receiving address (Pay Address)" });
ok(svg.startsWith("<svg") && svg.includes('role="img"') && svg.includes("Pay Address"), "QR svg labelled");
ok(!/https?:\/\//.test(svg), "QR svg has no external reference");
assert.throws(() => qrMatrix(""), /Nothing to put in a QR code/); n += 1;
assert.throws(() => qrMatrix("x".repeat(5000)), /too long for a QR code/); n += 1;
ok(qrSvg("VeilPay") === qrSvg("VeilPay"), "QR generation deterministic");

// ---- Payment link: locked payload + honest warning ----------------------
ok(LINK_PRIVACY_WARNING === "Anyone with this link can see the amount and note. Treat it like cash.", "exact link warning");
ok(/do not sync automatically/.test(NO_SYNC_NOTICE), "no-sync notice wording");
const intent = { to: addr184, amount: "50", token: "USDT", note: "Rent for June" };
const { link, fragment, encrypted } = await buildPaymentLink(intent, "https://veilpay.example/");
ok(encrypted === true, "link payload locked with AES-GCM");
ok(isPaymentFragment(fragment) && isSenderLink(fragment), "locked fragment recognised as sender link");
ok(link.startsWith("https://veilpay.example/#pay=") && link.includes("&k="), "key in separate fragment param");
const payloadText = new TextDecoder().decode(b64urlDecode(fragment.slice(5, fragment.indexOf("&k="))));
ok(!payloadText.includes("Rent for June") && !payloadText.includes(addr184) && !payloadText.includes("USDT"), "payload not plain readable");
const decoded = await decodePaymentFragment(fragment);
assert.deepEqual(decoded.intent, intent); n += 1;
ok(decoded.encrypted === true, "decoded as locked link");
ok(extractPaymentFragment(link) === fragment, "fragment extracted from pasted full link");
ok(extractPaymentFragment("not a link") === "", "non-link rejected by extractor");
// Tampered payload or wrong key must fail, never partially decode.
const tampered = fragment.replace(/pay=([A-Za-z0-9_-]{4})/, (m, p1) => `pay=${p1 === "AAAA" ? "BBBB" : "AAAA"}`);
await assert.rejects(() => decodePaymentFragment(tampered), /could not be read/); n += 1;
const wrongKey = fragment.slice(0, fragment.indexOf("&k=") + 3) + "A".repeat(43);
await assert.rejects(() => decodePaymentFragment(wrongKey), /could not be read/); n += 1;
// Old plain links still open.
const legacy = `#pay=${Buffer.from(JSON.stringify({ to: addr184, amount: "5", token: "BNB", note: "old" })).toString("base64url")}`;
const legacyDecoded = await decodePaymentFragment(legacy);
ok(legacyDecoded.encrypted === false && legacyDecoded.intent.amount === "5", "legacy plain link still opens");
ok(isSenderLink(legacy) && !isSenderLink("#pay=") && !isSenderLink("#pay=abc&k="), "sender link shapes");
// A full locked link fits in a QR code.
const linkQr = qrMatrix(link, { errorCorrectionLevel: "L" });
ok(linkQr.size > 41, `payment link QR fits (${link.length} chars, ${linkQr.size} modules)`);

// ---- Practice receipt: signed, checkable, forged detection --------------
const receipt = await createPracticeReceipt({
  kind: "sender practice receipt", commitment: "abc123", amount: "50", token: "USDT",
  note: "Rent for June", disclosedTo: "the receiver, only if you choose to share it", simulated: true,
});
ok(["Ed25519", "ECDSA-P256-SHA256"].includes(receipt.signatureAlg), "signed with WebCrypto");
ok(isShareableReceipt(receipt), "signed receipt shareable");
ok(!isShareableReceipt({ ...receipt, signature: "" }), "unsigned receipt not shareable");
const good = await verifyReceipt(receipt);
ok(good.ok && good.status === "valid", "valid signature passes");
ok(/not official proof/.test(good.message), "valid result still disclaims official proof");
const forgedAmount = await verifyReceipt({ ...receipt, amount: "5000" });
ok(!forgedAmount.ok, "changed amount detected");
const other = await createPracticeReceipt({
  kind: "sender practice receipt", commitment: "abc123", amount: "5000", token: "USDT",
  note: "Rent for June", disclosedTo: "the receiver, only if you choose to share it", simulated: true,
});
const swapped = await verifyReceipt({ ...receipt, amount: "5000", receiptHash: other.receiptHash, signature: other.signature });
ok(!swapped.ok, "swapped signature from another receipt detected");
const unsigned = await verifyReceipt({ commitment: "x", amount: "1", token: "USDT", receiptHash: "y" });
ok(!unsigned.ok && unsigned.status === "unsigned", "unsigned receipt rejected by checker");
const text = formatReceiptText(receipt);
ok(text.startsWith("VeilPay sender practice receipt"), "practice receipt title");
ok(text.includes(PRACTICE_RECEIPT_DISCLAIMER), "disclaimer in shared text");
ok(/do not sync automatically/.test(text), "no-sync stated on receipt");
assert.deepEqual(parseReceiptInput(text), receipt); n += 1;
ok((await verifyReceiptText(text)).ok, "copied text verifies via check data");
ok((await verifyReceiptText(JSON.stringify(receipt))).ok, "JSON receipt verifies");
const forgedText = text.replace(/Check data \(for signature checking\): [A-Za-z0-9_-]+/,
  `Check data (for signature checking): ${Buffer.from(JSON.stringify({ ...receipt, amount: "5000" })).toString("base64url")}`);
ok(!(await verifyReceiptText(forgedText)).ok, "forged check data detected");
ok(!(await verifyReceiptText("hello")).ok, "garbage input rejected plainly");

// ---- Mode: both-selected bug --------------------------------------------
const both = [{ value: "one-time", checked: true }, { value: "persistent", checked: true }];
ok(enforceSingleMode(both) === "one-time" && both.filter((r) => r.checked).length === 1, "both checked collapses to one");
ok(enforceSingleMode(both, "persistent") === "persistent" && both[1].checked && !both[0].checked, "tapped mode wins, other unchecked");
ok(resolveModeSelection([]) === "one-time" && resolveModeSelection(["bogus"]) === "one-time", "missing/bogus selection falls back");
ok(normalizeMode("persistent") === "persistent" && normalizeMode("x") === "one-time", "mode normalisation");

// ---- SDK: single-source loading/ready/failed ----------------------------
ok(sdkStatusView("loading").sdkButtonsDisabled === true, "SDK buttons off while loading");
ok(sdkStatusView("ready").sdkButtonsDisabled === false && isSdkReady("ready"), "SDK buttons on when ready");
ok(sdkStatusView("failed").sdkButtonsDisabled === true && !isSdkReady("failed"), "SDK buttons off when failed");
ok(normalizeSdkState("bogus") === "loading", "unknown SDK state treated as loading");
ok(sdkStatusView("ready").pillClass === "pill ok" && sdkStatusView("failed").pillClass === "pill warn", "pill classes from one view model");

// ---- Copy/share beside QR ----------------------------------------------
let copied = "";
ok((await copyText("link", { clipboard: { writeText: async (t) => { copied = t; } }, what: "payment request link" })).ok && copied === "link", "QR copy works");
ok((await shareText("addr", { navigatorLike: {}, copyTextFn: async () => ({ ok: true }), what: "Pay Address" })).status === "copied-fallback", "QR share falls back to copy");

// ---- Src-wide naming/emoji/claim scan + main wiring ----------------------
const srcFiles = [];
const walk = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = `${dir}/${e.name}`; if (e.isDirectory()) walk(p); else if (e.name.endsWith(".js")) srcFiles.push(p); } };
walk(new URL("../src", import.meta.url).pathname);
const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/u;
for (const file of srcFiles) {
  const body = readFileSync(file, "utf8");
  ok(!emoji.test(body), `no emoji in ${file.split("/src/")[1]}`);
  ok(!/proof receipt/i.test(body), `practice receipt naming in ${file.split("/src/")[1]}`);
  ok(!/auditor|\btax\b/i.test(body), `no auditor/tax claim in ${file.split("/src/")[1]}`);
}
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
for (const needle of [
  "ensureDynamicPanels()", "invoice-link-warning", "LINK_PRIVACY_WARNING", "NO_SYNC_NOTICE",
  '"invoice-qr"', '"pay-address-qr"', "invoice-qr-copy", "pay-address-qr-share",
  "receipt-verify", "sender-receipt-verify", "verifyReceiptText", "createPracticeReceipt",
  "syncModeSelection", "setSdkState", "window.VeilPayVerifyReceiptText", "buildPaymentLink",
  "decodePaymentFragment",
]) ok(main.includes(needle), `main wiring: ${needle}`);
ok(!main.includes("querySelector('input[name=\"mode\"]:checked')"), "mode no longer read from possibly-double-checked DOM");

console.log(`qr/link/receipt/mode/sdk: ${n} checks passed`);
