// Sender view helpers: a payment request link (#pay=...) opens a distinct
// sender screen, separate from the receiver home screen. Pure helpers so
// link detection and the locked summary are unit-testable.
import { isPaymentFragment } from "./payment-link.js";

export const SENDER_TOKENS = ["USDT", "USDC", "BNB"];

// Accepts both the locked form (#pay=<payload>&k=<key>) and old plain
// links (#pay=<payload>). Decoding lives in payment-link.js.
export function isSenderLink(hash) {
  return isPaymentFragment(hash);
}

// Long receiving addresses are shown shortened on the sender screen, with
// enough of the start and end visible to compare against the receiver.
export function shortPayAddress(value) {
  const v = String(value || "").trim();
  return v.length > 24 ? `${v.slice(0, 12)}…${v.slice(-10)}` : v;
}

// A link only opens the sender screen when its contents are complete and
// sane. Anything else is shown as a broken link, never as a payable request.
export function validateSenderIntent(intent) {
  const errors = [];
  if (!intent || typeof intent !== "object") return ["Payment request link could not be read."];
  if (!intent.to || String(intent.to).trim().length < 20) errors.push("Receiver’s receiving address looks too short.");
  if (!(Number(intent.amount) > 0)) errors.push("Amount must be above zero.");
  if (!SENDER_TOKENS.includes(intent.token)) errors.push("Coin type is not supported in this practice version.");
  if (String(intent.note || "").length > 140) errors.push("Note is too long.");
  return errors;
}

// Locked, read-only summary shown to the sender. The sender cannot edit
// the receiver, amount, coin type or note from a payment request link.
export function senderSummary(intent) {
  return {
    receiverShort: shortPayAddress(intent?.to),
    receiverFull: String(intent?.to || "").trim(),
    amount: String(intent?.amount ?? ""),
    token: String(intent?.token ?? ""),
    note: String(intent?.note || "No note"),
    locked: true,
  };
}
