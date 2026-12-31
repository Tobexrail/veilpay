// Single source of truth for the AnomaPay SDK lifecycle.
//
// Before this, a loose boolean plus separately written pill text could
// disagree: buttons stayed tappable while the SDK was still loading, and a
// sender link opened before the SDK finished never got its address check
// refreshed once the SDK became ready. Now every consumer reads the one
// state value ("loading" | "ready" | "failed") and sdkStatusView() is the
// only place that turns it into words, icon and button availability.

export const SDK_STATES = ["loading", "ready", "failed"];

export function normalizeSdkState(state) {
  return SDK_STATES.includes(state) ? state : "loading";
}

export function isSdkReady(state) {
  return normalizeSdkState(state) === "ready";
}

// Pure view model for the status pill + SDK-gated buttons.
export function sdkStatusView(state) {
  switch (normalizeSdkState(state)) {
    case "ready":
      return {
        state: "ready",
        icon: "check-circle",
        iconClass: "vp-icon--success",
        pillClass: "pill ok",
        text: "AnomaPay tool is ready (SDK live) — private key (keyring) and receiving address (Pay Address) run for real in your browser",
        sdkButtonsDisabled: false,
      };
    case "failed":
      return {
        state: "failed",
        icon: "alert",
        iconClass: "vp-icon--warn",
        pillClass: "pill warn",
        text: "AnomaPay tool did not load (SDK failed) — payment-request tools still work, private key (keyring) is off",
        sdkButtonsDisabled: true,
      };
    default:
      return {
        state: "loading",
        icon: "alert",
        iconClass: "vp-icon--warn",
        pillClass: "pill",
        text: "Loading the AnomaPay tool (SDK)…",
        sdkButtonsDisabled: true,
      };
  }
}
