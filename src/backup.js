// Encrypted backup: PBKDF2-SHA256 (210k) -> AES-GCM-256. Browser + Node WebCrypto.
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function key(password, salt) {
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 210000, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
export async function encryptBackup(payload, password) {
  if (!password || password.length < 8) throw new Error("Backup password must be at least 8 letters or numbers (characters)");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(password, salt), enc.encode(JSON.stringify(payload)));
  return { format: "veilpay-backup", version: 1, kdf: "PBKDF2-SHA256-210000", cipher: "AES-GCM-256",
    salt: b64(salt), iv: b64(iv), ciphertext: b64(ct) };
}
export async function decryptBackup(file, password) {
  if (file?.format !== "veilpay-backup") throw new Error("Not a VeilPay backup file");
  try {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(file.iv) },
      await key(password, unb64(file.salt)), unb64(file.ciphertext));
    return JSON.parse(dec.decode(pt));
  } catch { throw new Error("Wrong password or damaged backup file"); }
}
