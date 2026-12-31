// One-time lifecycle: idle -> waiting -> received -> claimed -> retired (-> waiting on fresh)
// Reusable (Persistent): same until claimed, then back to waiting (address reused, never retired).
export const STATUSES = ["idle", "waiting", "received", "claimed", "withdrawn", "retired"];

// Exactly one mode may be selected at any time. The mode banners are styled
// from the checked radio, so if markup or a stray script ever checks both
// radios, both banners look selected while the app silently follows one of
// them. These helpers are the single place that resolves that: the first
// valid checked value wins, everything else is unchecked, and an unknown
// or missing selection falls back to one-time (the default banner).
export const MODES = ["one-time", "persistent"];
export const DEFAULT_MODE = "one-time";

export function normalizeMode(value) {
  return MODES.includes(value) ? value : DEFAULT_MODE;
}

// checkedValues: values of radios currently checked, in document order.
// Returns the one mode that stays selected.
export function resolveModeSelection(checkedValues) {
  const first = (Array.isArray(checkedValues) ? checkedValues : []).find((v) => MODES.includes(v));
  return normalizeMode(first);
}

// Applies the single selection to radio-like objects ({ value, checked })
// and returns the selected mode. `chosen` (the radio the user just tapped)
// wins over whatever was checked before.
export function enforceSingleMode(radios, chosen) {
  const list = [...(radios || [])];
  const selected = MODES.includes(chosen)
    ? chosen
    : resolveModeSelection(list.filter((r) => r.checked).map((r) => r.value));
  for (const radio of list) radio.checked = radio.value === selected;
  return selected;
}
export function nextStatus(mode, status, event) {
  const t = {
    "idle:create": "waiting", "retired:create": "waiting", "claimed:create": "waiting",
    "waiting:receive": "received", "received:claim": "claimed",
    "received:withdraw": "withdrawn", "claimed:withdraw": "withdrawn",
  };
  if (event === "retire") {
    if (mode !== "one-time") throw new Error("Reusable addresses are not closed forever");
    if (status !== "claimed" && status !== "withdrawn") throw new Error("Confirm you received it before closing the address forever");
    return "retired";
  }
  const n = t[`${status}:${event}`];
  if (!n) throw new Error(`Cannot ${event} while ${status}`);
  return n;
}
// Retire only exists in one-time mode. In Reusable-address mode (Persistent) the button is
// hidden entirely (never shown as "Close this one-time address forever") and
// disabled, because a reusable address stays active after claiming.
export function retireButtonState(mode, status) {
  return {
    hidden: mode !== "one-time",
    disabled: !(mode === "one-time" && status === "claimed"),
  };
}
export const statusLabel = (s) => ({
  idle: "No receiving address yet", waiting: "Waiting for payment",
  received: "Payment received (practice)", claimed: "Confirmed received (practice)",
  withdrawn: "Withdrawn to external wallet / custodial wallet — practice",
  retired: "Address closed forever — make a fresh one",
}[s]);
