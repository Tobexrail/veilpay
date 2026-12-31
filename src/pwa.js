// Installable PWA helpers: safe install prompt, no nagging.
// Pure decisions are exported for tests; browser wiring lives in main.js.
export const PWA_DISMISSED_KEY = "veilpay-install-dismissed";
export function isStandalone(win) {
  return Boolean(win?.matchMedia?.("(display-mode: standalone)")?.matches || win?.navigator?.standalone);
}
export function isIosDevice(nav) {
  const ua = nav?.userAgent || "";
  return /iphone|ipad|ipod/i.test(ua) || (nav?.platform === "MacIntel" && nav?.maxTouchPoints > 1);
}
export function installState({ standalone = false, dismissed = false, hasPrompt = false, ios = false } = {}) {
  if (standalone) return { show: false, mode: "installed", message: "VeilPay is already installed on this device." };
  if (dismissed) return { show: false, mode: "dismissed", message: "" };
  if (hasPrompt) return { show: true, mode: "prompt", message: "Install VeilPay on your home screen for quick access. It is still the practice demo — no real money moves yet." };
  if (ios) return { show: true, mode: "ios", message: "On iPhone or iPad: tap Share, then Add to Home Screen to install VeilPay. It is still the practice demo — no real money moves yet." };
  return { show: true, mode: "browser-menu", message: "Your browser may offer Install app or Add to Home Screen in its menu. VeilPay is still the practice demo — no real money moves yet." };
}
export async function registerServiceWorker(nav, url = "./sw.js") {
  if (!nav?.serviceWorker) return null;
  try { return await nav.serviceWorker.register(url); } catch { return null; }
}
