// Mode-switch reset: switching One-time <-> Reusable (Persistent) starts a clean
// payment session. Everything from the previous mode is cleared; only the
// newly selected mode radio stays. Pure + DOM-light so it is unit-testable.
export const RESET_DEFAULTS = {
  "my-address": { text: "Not created yet." },
  "address-meta": { text: "" },
  "status": { text: "No receiving address yet" },
  "backup-password": { value: "" },
  "restore-file": { value: "" },
  "backup-result": { text: "" },
  "download-backup": { disabled: true },
  "create-keyring": { text: "Create private key + receiving address" },
  "to": { value: "" },
  "validate-result": { text: "" },
  "amount": { value: "50" },
  "token": { value: "USDT" },
  "note": { value: "" },
  "invoice-result": { text: "" },
  "invoice-link": { value: "" },
  "copy-link": { disabled: true, text: "Copy payment request link" },
  "simulate": { disabled: true },
  "sim-result": { text: "" },
  "claim": { disabled: true },
  "retire": { disabled: true, hidden: false, text: "Close this one-time address forever" },
  "claim-result": { text: "" },
  "shielded-balance": { text: "Private balance (practice): 0" },
  "withdraw-amount": { value: "", disabled: true },
  "withdraw-amount-hint": { text: "One-time choice (mode): withdraw the full amount only. Reusable-address choice (Persistent mode): may withdraw part and keep the rest private (shielded)." },
  "withdraw-amount-result": { text: "" },
  "withdraw-address": { value: "" },
  "withdraw-validate-result": { text: "" },
  "withdraw": { disabled: true },
  "withdraw-result": { text: "" },
  "disclose": { disabled: true },
  "receipt": { text: "Receiver confirmation practice receipt appears here only after you confirm you received the payment." },
  "copy-receipt": { disabled: true, text: "Copy confirmation practice receipt" },
  "share-receipt": { disabled: true, text: "Share confirmation practice receipt" },
  "receipt-share-result": { text: "" },
  "sender-error": { text: "" },
  "sender-link-input": { value: "" },
  "sender-manual-to": { value: "" },
  "sender-manual-amount": { value: "" },
  "sender-manual-token": { value: "USDT" },
  "sender-manual-note": { value: "" },
  "sender-amount": { text: "—" },
  "sender-token": { text: "" },
  "sender-receiver-short": { text: "—" },
  "sender-receiver-full": { value: "" },
  "sender-note": { text: "—" },
  "sender-validate-result": { text: "" },
  "sender-sim-result": { text: "" },
  "sender-simulate": { disabled: true },
  "sender-disclose": { disabled: true },
  "sender-receipt": { text: "Sender practice receipt appears here after you send and create it." },
  "sender-copy-receipt": { disabled: true, text: "Copy practice receipt" },
  "sender-share-receipt": { disabled: true, text: "Share practice receipt" },
  "sender-receipt-share-result": { text: "" },
};

// els: map of id -> element-like object. Missing ids are skipped.
export function applyReset(els) {
  for (const [id, d] of Object.entries(RESET_DEFAULTS)) {
    const el = els[id];
    if (!el) continue;
    if ("value" in d) el.value = d.value;
    if ("text" in d) el.textContent = d.text;
    if ("disabled" in d) el.disabled = d.disabled;
    if ("hidden" in d) el.hidden = d.hidden;
  }
}

// Stale-payment reset (Tobex phone test 30 Dec): after money is taken out,
// a one-time address closes forever, or a fresh key is made, the old green
// safety-check marks (section 2 + section 3) and every field from the finished
// payment must clear, so the next address is checked completely fresh.
// keepAddress=true is for Reusable (Persistent) full take-out: the address
// itself stays, but its old check mark / invoice / results still clear.
export const STALE_PAYMENT_IDS = [
  "to", "validate-result", "amount", "token", "note",
  "invoice-result", "invoice-link", "copy-link", "simulate", "sim-result",
  "claim", "claim-result", "withdraw-amount", "withdraw-amount-result",
  "withdraw-address", "withdraw-validate-result", "withdraw", "withdraw-result",
];
export function clearStalePayment(els, { keepAddress = false } = {}) {
  for (const id of STALE_PAYMENT_IDS) {
    if (keepAddress && id === "to") continue;
    const el = els[id], d = RESET_DEFAULTS[id];
    if (!el || !d) continue;
    if ("value" in d) el.value = d.value;
    if ("text" in d) el.textContent = d.text;
    if ("disabled" in d) el.disabled = d.disabled;
    if ("hidden" in d) el.hidden = d.hidden;
  }
}
