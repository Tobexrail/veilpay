// Practice receipt: creation, signing, checking, copying and sharing.
//
// Naming is deliberate. This is a PRACTICE receipt for the practice demo:
// no real money moved, and it must never be presented as official proof
// that a payment happened. It is signed in this browser with a fresh
// WebCrypto key (Ed25519 where available, otherwise ECDSA P-256). The
// signature only shows the receipt text was not changed after it was
// signed here; it does not prove who signed it, and the private key is
// discarded, so nobody can sign a second receipt as the same signer.
// verifyReceipt() is the checker: a changed amount, note or hash fails.
import { copyText, shareText } from "./clipboard.js";
import { b64urlEncode, b64urlDecode } from "./payment-link.js";

export const PRACTICE_RECEIPT_DISCLAIMER =
  "Practice receipt only: no real money moved, and this is not official proof that a payment happened. The signature only shows this text was not changed after it was signed in the browser that made it.";

const enc = new TextEncoder();
const dec = new TextDecoder();

function subtle(cryptoLike) {
  return cryptoLike?.subtle || globalThis.crypto?.subtle || null;
}

// Stable JSON: same fields always produce the same bytes to hash/sign,
// whatever order the object was built in.
export function canonicalReceiptJson(receipt) {
  const core = {};
  for (const key of ["kind", "commitment", "amount", "token", "note", "disclosedTo", "simulated", "receiptHash", "signedAt"]) {
    if (receipt?.[key] !== undefined) core[key] = receipt[key];
  }
  return JSON.stringify(core, Object.keys(core).sort());
}

async function sha256Hex(text, cryptoLike) {
  const buf = await subtle(cryptoLike).digest("SHA-256", enc.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function generateSigningKey(cryptoLike) {
  const s = subtle(cryptoLike);
  try {
    const pair = await s.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
    return { pair, signatureAlg: "Ed25519", signParams: { name: "Ed25519" } };
  } catch {
    const pair = await s.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    return { pair, signatureAlg: "ECDSA-P256-SHA256", signParams: { name: "ECDSA", hash: "SHA-256" } };
  }
}

// core: { kind, commitment, amount, token, note, disclosedTo, simulated }
// Returns the full signed practice receipt. Throws if WebCrypto signing
// is unavailable, rather than handing out an unsigned receipt.
export async function createPracticeReceipt(core, { cryptoLike, now = new Date() } = {}) {
  if (!subtle(cryptoLike)) throw new Error("This browser cannot sign a practice receipt. Try a newer browser.");
  const receipt = { ...core, simulated: core?.simulated !== false, signedAt: now.toISOString() };
  receipt.receiptHash = await sha256Hex(canonicalReceiptJson({ ...receipt, receiptHash: undefined }), cryptoLike);
  const { pair, signatureAlg, signParams } = await generateSigningKey(cryptoLike);
  const signature = await subtle(cryptoLike).sign(signParams, pair.privateKey, enc.encode(canonicalReceiptJson(receipt)));
  receipt.signatureAlg = signatureAlg;
  receipt.signature = b64urlEncode(signature);
  receipt.publicKey = await subtle(cryptoLike).exportKey("jwk", pair.publicKey);
  return receipt;
}

export function isShareableReceipt(receipt) {
  return Boolean(receipt && receipt.commitment && receipt.amount && receipt.token
    && receipt.receiptHash && receipt.signature && receipt.signatureAlg && receipt.publicKey);
}

// Checker for a practice receipt object. Never throws: forged, changed or
// unsigned input comes back { ok:false, ... } with a plain reason.
export async function verifyReceipt(receipt, { cryptoLike } = {}) {
  const fail = (status, message) => ({ ok: false, status, message });
  if (!receipt || typeof receipt !== "object") {
    return fail("unreadable", "That practice receipt could not be read. Paste the whole receipt text, including its check data line.");
  }
  if (!receipt.signature || !receipt.publicKey || !receipt.signatureAlg) {
    return fail("unsigned", "This practice receipt has no signature, so there is nothing to check it against. Do not trust it.");
  }
  if (!subtle(cryptoLike)) return fail("unsupported", "This browser cannot check signatures. Try a newer browser.");
  try {
    const expectedHash = await sha256Hex(canonicalReceiptJson({ ...receipt, receiptHash: undefined }), cryptoLike);
    if (expectedHash !== receipt.receiptHash) {
      return fail("changed", "Signature check failed: this practice receipt was changed after it was signed. Do not trust it.");
    }
    const isEd = receipt.signatureAlg === "Ed25519";
    if (!isEd && receipt.signatureAlg !== "ECDSA-P256-SHA256") {
      return fail("unsupported", "This practice receipt uses a signature type this browser does not know. Do not trust it.");
    }
    const publicKey = await subtle(cryptoLike).importKey(
      "jwk", receipt.publicKey,
      isEd ? { name: "Ed25519" } : { name: "ECDSA", namedCurve: "P-256" },
      false, ["verify"]);
    const valid = await subtle(cryptoLike).verify(
      isEd ? { name: "Ed25519" } : { name: "ECDSA", hash: "SHA-256" },
      publicKey, b64urlDecode(receipt.signature), enc.encode(canonicalReceiptJson(receipt)));
    if (!valid) {
      return fail("forged", "Signature check failed: this practice receipt was changed or forged after signing. Do not trust it.");
    }
    return {
      ok: true,
      status: "valid",
      message: "Signature check passed: this practice receipt is unchanged since it was signed. It is still only a practice receipt: no real money moved, and it is not official proof that a payment happened.",
    };
  } catch {
    return fail("forged", "Signature check failed: this practice receipt could not be verified. Do not trust it.");
  }
}

// Accepts the JSON shown on screen, or the copied/shared text (which
// carries the same receipt in its check data line).
export function parseReceiptInput(input) {
  const text = String(input || "").trim();
  if (!text) return null;
  try { return JSON.parse(text); } catch { /* fall through to check data */ }
  const match = text.match(/Check data \(for signature checking\):\s*([A-Za-z0-9_-]+)/);
  if (!match) return null;
  try { return JSON.parse(dec.decode(b64urlDecode(match[1]))); } catch { return null; }
}

export async function verifyReceiptText(input, options = {}) {
  const receipt = parseReceiptInput(input);
  if (!receipt) {
    return { ok: false, status: "unreadable", message: "That practice receipt could not be read. Paste the whole receipt text, including its check data line." };
  }
  return verifyReceipt(receipt, options);
}

export function receiptTitle(receipt) {
  return String(receipt?.kind || "").includes("receiver")
    ? "VeilPay receiver confirmation practice receipt"
    : "VeilPay sender practice receipt";
}

export function formatReceiptText(receipt) {
  if (!isShareableReceipt(receipt)) return "";
  const lines = [
    receiptTitle(receipt),
    PRACTICE_RECEIPT_DISCLAIMER,
    `Amount: ${receipt.amount} ${receipt.token}`,
  ];
  if (receipt.note) lines.push(`Note: ${receipt.note}`);
  lines.push(
    `Share with: ${receipt.disclosedTo || "the other person, only if you choose to share it"}`,
    `Hidden proof code (commitment): ${receipt.commitment}`,
    `Practice receipt check code (receipt hash): ${receipt.receiptHash}`,
    `Signature (${receipt.signatureAlg}): ${receipt.signature}`,
    `Check data (for signature checking): ${b64urlEncode(enc.encode(JSON.stringify(receipt)))}`,
    "This practice receipt has no private key, backup or password. Only share it with the person you choose.",
    "Sender and receiver pages do not sync automatically, so this receipt only reaches the other person if you send it to them.",
  );
  return lines.join("\n");
}

export async function copyReceiptText(text, { clipboard, fallbackCopy } = {}) {
  const result = await copyText(text, { clipboard, fallbackCopy, what: "practice receipt" });
  if (result.status === "empty") return { ...result, message: "Create the practice receipt first, then copy it." };
  if (result.ok) return { ...result, message: "Practice receipt copied. You can now paste it to the person you choose." };
  return result;
}

export async function shareReceiptText(text, { navigatorLike, copyText: copyFn } = {}) {
  const result = await shareText(text, {
    navigatorLike,
    copyTextFn: copyFn,
    title: "VeilPay practice receipt",
    what: "practice receipt",
  });
  if (result.status === "empty") return { ...result, message: "Create the practice receipt first, then share it." };
  return result;
}
