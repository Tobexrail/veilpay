// Payment request link encoding, with honest privacy limits.
//
// New links lock (encrypt) the request with AES-GCM-256. The random key
// travels in a separate fragment parameter:  #pay=<locked payload>&k=<key>
// The fragment is never sent to a server, and the payload is not readable
// as plain text if the link is pasted somewhere careless. But be clear:
// anyone who has the FULL link also has the key, so anyone with the full
// link can open it and see the amount and note. Encryption here stops
// casual reading, not a holder of the link. That is why the form carries
// LINK_PRIVACY_WARNING word for word, next to the link and its QR code.
//
// Old plain base64 links (#pay=<base64 JSON>, no &k=) still open, so links
// already shared keep working. If WebCrypto is unavailable the encoder
// falls back to that plain form and reports encrypted:false, and the same
// warning label still applies.

export const LINK_PRIVACY_WARNING =
  "Anyone with this link can see the amount and note. Treat it like cash.";

// Sender and receiver run in separate pages with no server between them in
// this practice version. Say so in every flow instead of implying sync.
export const NO_SYNC_NOTICE =
  "Sender and receiver pages do not sync automatically: nothing you do on this page updates the other person's page. Tell them yourself when you have sent or received.";

const enc = new TextEncoder();
const dec = new TextDecoder();

export function b64urlEncode(bytes) {
  let bin = "";
  for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function b64urlDecode(text) {
  const padded = String(text).replaceAll("-", "+").replaceAll("_", "/")
    .padEnd(Math.ceil(String(text).length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}

// Short keys keep the link (and therefore its QR code) as small as
// possible: a Pay Address alone is 184 characters.
function compactIntent(intent) {
  return {
    t: String(intent.to || "").trim(),
    a: String(intent.amount ?? ""),
    k: String(intent.token || ""),
    n: String(intent.note || ""),
  };
}

function expandIntent(data) {
  if (!data || typeof data !== "object") throw new Error("Payment request link could not be read.");
  if ("t" in data || "a" in data) {
    return { to: data.t || "", amount: data.a ?? "", token: data.k || "", note: data.n || "" };
  }
  // Legacy long-key payload.
  return { to: data.to || "", amount: data.amount ?? "", token: data.token || "", note: data.note || "", created: data.created || "" };
}

function subtle(cryptoLike) {
  return cryptoLike?.subtle || globalThis.crypto?.subtle || null;
}

// Returns { fragment, encrypted }. fragment starts with "#pay=".
export async function encodePaymentFragment(intent, { cryptoLike } = {}) {
  const plain = enc.encode(JSON.stringify(compactIntent(intent)));
  const subtleCrypto = subtle(cryptoLike);
  const random = cryptoLike?.getRandomValues?.bind(cryptoLike)
    || globalThis.crypto?.getRandomValues?.bind(globalThis.crypto);
  if (subtleCrypto && random) {
    try {
      const key = await subtleCrypto.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
      const iv = random(new Uint8Array(12));
      const ciphertext = new Uint8Array(await subtleCrypto.encrypt({ name: "AES-GCM", iv }, key, plain));
      const payload = new Uint8Array(iv.length + ciphertext.length);
      payload.set(iv); payload.set(ciphertext, iv.length);
      const rawKey = await subtleCrypto.exportKey("raw", key);
      return { fragment: `#pay=${b64urlEncode(payload)}&k=${b64urlEncode(rawKey)}`, encrypted: true };
    } catch {
      // Fall through to the plain form below; the warning label still shows.
    }
  }
  return { fragment: `#pay=${b64urlEncode(plain)}`, encrypted: false };
}

export async function buildPaymentLink(intent, baseUrl, options = {}) {
  const { fragment, encrypted } = await encodePaymentFragment(intent, options);
  return { link: `${baseUrl}${fragment}`, fragment, encrypted };
}

// Accepts a full pasted link, a "#pay=..." fragment, or "pay=...".
// Returns the normalised "#pay=..." fragment, or "" if it is not one.
export function extractPaymentFragment(input) {
  const raw = String(input || "").trim();
  const hashIndex = raw.indexOf("#pay=");
  const fragment = hashIndex >= 0 ? raw.slice(hashIndex)
    : raw.startsWith("pay=") ? `#${raw}` : "";
  return isPaymentFragment(fragment) ? fragment : "";
}

export function isPaymentFragment(fragment) {
  return /^#pay=[A-Za-z0-9_-]+(&k=[A-Za-z0-9_-]+)?$/.test(String(fragment || ""));
}

// Decodes either form. Throws a plain-language error for a damaged link;
// a tampered locked payload fails AES-GCM authentication and is rejected,
// never partially shown.
export async function decodePaymentFragment(fragment, { cryptoLike } = {}) {
  if (!isPaymentFragment(fragment)) throw new Error("Payment request link could not be read.");
  const params = new URLSearchParams(String(fragment).slice(1));
  const payload = b64urlDecode(params.get("pay"));
  const keyText = params.get("k");
  if (!keyText) {
    return { intent: expandIntent(JSON.parse(dec.decode(payload))), encrypted: false };
  }
  const subtleCrypto = subtle(cryptoLike);
  if (!subtleCrypto) throw new Error("This browser cannot unlock this payment request link. Try a newer browser.");
  try {
    const key = await subtleCrypto.importKey("raw", b64urlDecode(keyText), { name: "AES-GCM" }, false, ["decrypt"]);
    const plain = await subtleCrypto.decrypt(
      { name: "AES-GCM", iv: payload.slice(0, 12) }, key, payload.slice(12));
    return { intent: expandIntent(JSON.parse(dec.decode(plain))), encrypted: true };
  } catch {
    throw new Error("Payment request link could not be read. It may be damaged or changed. Ask the receiver for a fresh link.");
  }
}
