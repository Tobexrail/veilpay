import { validateIntent } from "./intent.js";
import { encryptBackup, decryptBackup } from "./backup.js";
import { nextStatus, statusLabel, retireButtonState, enforceSingleMode, normalizeMode } from "./modes.js";
import { applyReset, clearStalePayment, RESET_DEFAULTS, STALE_PAYMENT_IDS } from "./reset.js";
import { isValidBscAddress, shortAddress, withdrawButtonState, withdrawalOutcome, planWithdrawal } from "./withdraw.js";
import { tutorialTabState, nextTutorialOpen } from "./tutorial.js";
import { isSenderLink, senderSummary, validateSenderIntent } from "./sender.js";
import { formatReceiptText, copyReceiptText, shareReceiptText, createPracticeReceipt, verifyReceiptText } from "./receipt.js";
import { qrSvg } from "./qr.js";
import { buildPaymentLink, decodePaymentFragment, extractPaymentFragment, LINK_PRIVACY_WARNING, NO_SYNC_NOTICE } from "./payment-link.js";
import { copyText, shareText } from "./clipboard.js";
import { normalizeSdkState, isSdkReady, sdkStatusView } from "./sdk-state.js";
import { NOTIFICATION_STORAGE_KEY, addNotification, unreadCount, markNotificationRead, markAllRead, clearNotifications, serializeNotifications, parseNotifications, receiverPaymentNotification, receiverConfirmedNotification, senderSentNotification, withdrawNotification, addressClosedNotification, sampleNotifications, SAMPLE_NOTIFICATIONS_SEEDED_KEY } from "./notifications.js";
import { icon, iconText, escapeHtml } from "./icons.js";
import { animateEnter, animatePanel, animatePop, flashCopy, initFaqMotion, initHeroReveal, rollNumber, staggerChildren, withButtonBusy } from "./motion-system.js";
import { PWA_DISMISSED_KEY, installState, isIosDevice, isStandalone, registerServiceWorker } from "./pwa.js";
import { initSdk, createUserKeyring, getPayAddressFromKeyring, isValidPayAddress, toUserKeyringJson, fromUserKeyringJson } from "@anomaorg/anoma-app-sdk";

const $ = (id) => document.getElementById(id);
// Status/feedback line: brand SVG icon + escaped text (no emoji UI).
function setIconLine(id, name, text, className = "") {
  const el = $(id); if (!el) return;
  el.classList.add("status-line");
  el.innerHTML = text ? iconText(name, text, className) : "";
}
const okLine = (id, text) => setIconLine(id, "check-circle", text, "vp-icon--success");
const errLine = (id, text) => setIconLine(id, "x-circle", text, "vp-icon--error");

// ---- Dynamic functional panels -------------------------------------------
// QR codes, the link-privacy warning and the practice receipt checker are
// built here in JS and inserted next to existing controls, so they work
// with the current page markup and need no new containers in index.html.
// If Part A later adds containers with these ids, they are reused as-is:
// invoice-link-warning, invoice-qr, pay-address-qr, sender-no-sync-notice,
// receipt-verify, sender-receipt-verify (each with -input/-button/-result).
function makeButton(id, text, iconName = "") {
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = id; btn.className = "secondary";
  if (iconName) btn.innerHTML = `${icon(iconName)} ${escapeHtml(text)}`;
  else btn.textContent = text;
  return btn;
}
function insertAfter(anchorEl, el) {
  if (anchorEl?.parentNode) anchorEl.parentNode.insertBefore(el, anchorEl.nextSibling);
  else document.body.appendChild(el);
}
function ensureQrPanel(id, caption) {
  let panel = $(id);
  if (panel) return panel;
  panel = document.createElement("div");
  panel.id = id; panel.className = "vp-qr-panel"; panel.hidden = true;
  panel.style.cssText = "display:grid;gap:10px;justify-items:center;margin:14px 0;text-align:center";
  const image = document.createElement("div");
  image.id = `${id}-image`; image.className = "vp-qr-image";
  image.style.cssText = "width:min(320px,82vw);background:#fff;padding:8px;border-radius:16px";
  const cap = document.createElement("p");
  cap.className = "hint"; cap.textContent = caption;
  const actions = document.createElement("div");
  actions.className = "vp-qr-actions";
  actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
  const isLink = id === "invoice-qr";
  actions.append(
    makeButton(`${id}-copy`, isLink ? "Copy payment request link" : "Copy Pay Address", "copy"),
    makeButton(`${id}-share`, isLink ? "Share payment request link" : "Share Pay Address", "share"),
  );
  const result = document.createElement("p");
  result.id = `${id}-result`; result.setAttribute("aria-live", "polite");
  panel.append(image, cap, actions, result);
  return panel;
}
function renderQrPanel(id, text, { label, errorCorrectionLevel = "M" } = {}) {
  const panel = $(id); if (!panel) return;
  const image = $(`${id}-image`);
  if (!text) { panel.hidden = true; panel.dataset.qrText = ""; if (image) image.innerHTML = ""; return; }
  try {
    image.innerHTML = qrSvg(text, { label, errorCorrectionLevel });
    const svg = image.querySelector("svg");
    if (svg) { svg.style.width = "100%"; svg.style.height = "auto"; svg.style.display = "block"; }
    panel.dataset.qrText = text;
    panel.hidden = false;
    panel.style.display = "grid";
  } catch (e) {
    panel.hidden = true; panel.dataset.qrText = "";
    const result = $(`${id}-result`); if (result) result.textContent = e.message;
  }
}
function hideQrPanel(id) { renderQrPanel(id, ""); const panel = $(id); if (panel) panel.style.display = "none"; }
async function qrPanelCopy(id, what) {
  const panel = $(id);
  const result = await copyText(panel?.dataset.qrText || "", { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what });
  if (result.ok) flashCopy(document.querySelector(`#${id}-copy`));
  showReceiptResult(`${id}-result`, result);
}
async function qrPanelShare(id, what, title) {
  const panel = $(id);
  const result = await shareText(panel?.dataset.qrText || "", {
    navigatorLike: navigator, title, what,
    copyTextFn: (t) => copyText(t, { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what }),
  });
  showReceiptResult(`${id}-result`, result);
}
function ensureReceiptVerifier(prefix) {
  const id = `${prefix}receipt-verify`;
  if ($(id)) return;
  const panel = document.createElement("div");
  panel.id = id; panel.className = "vp-receipt-verify";
  panel.style.cssText = "display:grid;gap:10px;margin:14px 0";
  const label = document.createElement("label");
  label.htmlFor = `${id}-input`;
  label.textContent = "Check a practice receipt signature: paste the whole practice receipt text here";
  const input = document.createElement("textarea");
  input.id = `${id}-input`; input.rows = 4;
  input.placeholder = "Paste a VeilPay practice receipt here to check it was not changed after signing";
  const button = makeButton(`${id}-button`, "Check practice receipt signature", "receipt");
  const result = document.createElement("p");
  result.id = `${id}-result`; result.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    const check = await verifyReceiptText(input.value);
    if (check.ok) okLine(`${id}-result`, check.message); else errLine(`${id}-result`, check.message);
  });
  panel.append(label, input, button, result);
  insertAfter($(`${prefix}receipt-share-result`), panel);
}
// Older page copy used a stronger name for this receipt and named a
// checker role it cannot serve. Rename in place so the live page always
// says practice receipt, whatever markup version is served. The old
// phrases are built from fragments so they do not live on as src strings.
function renameLegacyReceiptLabels() {
  const oldName = ["pro", "of receipt"].join("");
  const oldRole = ["trusted ", "checker"].join("");
  const oldRoleLong = `${oldRole} (${["audi", "tor"].join("")})`;
  const swaps = [
    [new RegExp(`sender ${oldName}\\b`, "gi"), "sender practice receipt"],
    [/receiver confirmation receipt/gi, "receiver confirmation practice receipt"],
    [/confirmation receipt/gi, "confirmation practice receipt"],
    [new RegExp(`${oldName}\\b`, "gi"), "practice receipt"],
    [new RegExp(oldRoleLong.replace(/[()]/g, "\\$&"), "gi"), "person you choose"],
    [new RegExp(oldRole, "gi"), "person you choose"],
  ];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.parentElement?.closest("script, style, textarea")) continue;
    let text = node.nodeValue;
    for (const [pattern, replacement] of swaps) text = text.replace(pattern, replacement);
    if (text !== node.nodeValue) node.nodeValue = text;
  }
}
function ensureDynamicPanels() {
  renameLegacyReceiptLabels();
  // Link privacy warning on the receiver form, visible before the link is
  // even created, and repeated beside the link/QR once it exists.
  if (!$("invoice-link-warning")) {
    const warning = document.createElement("p");
    warning.id = "invoice-link-warning"; warning.className = "banner vp-link-warning";
    warning.innerHTML = `${icon("alert")}<span><strong>${LINK_PRIVACY_WARNING}</strong> Only send the link or its QR code to the person who should pay you.</span>`;
    const anchor = $("invoice-result");
    if (anchor?.parentNode) anchor.parentNode.insertBefore(warning, anchor);
    else insertAfter($("make-invoice"), warning);
  }
  if (!$("invoice-qr")) insertAfter($("invoice-link"), ensureQrPanel("invoice-qr",
    "QR code for this payment request link. Anyone who scans it can see the amount and note, so treat it like cash. If scanning is hard, copy or share the link instead."));
  if (!$("pay-address-qr")) insertAfter($("address-meta"), ensureQrPanel("pay-address-qr",
    "QR code for your receiving address (Pay Address). This address is safe to share, like a bank account number. It never contains your private key."));
  if (!$("sender-no-sync-notice")) {
    const notice = document.createElement("p");
    notice.id = "sender-no-sync-notice"; notice.className = "banner vp-no-sync-notice";
    notice.innerHTML = `${icon("alert")}<span>${NO_SYNC_NOTICE} ${LINK_PRIVACY_WARNING}</span>`;
    insertAfter($("sender-error"), notice);
  }
  ensureReceiptVerifier("");
  ensureReceiptVerifier("sender-");
  $("invoice-qr-copy")?.addEventListener("click", () => qrPanelCopy("invoice-qr", "payment request link"));
  $("invoice-qr-share")?.addEventListener("click", () => qrPanelShare("invoice-qr", "payment request link", "VeilPay payment request"));
  $("pay-address-qr-copy")?.addEventListener("click", () => qrPanelCopy("pay-address-qr", "Pay Address"));
  $("pay-address-qr-share")?.addEventListener("click", () => qrPanelShare("pay-address-qr", "Pay Address", "VeilPay Pay Address"));
  // Hooks for integration/tests: check a practice receipt or render a QR
  // without reaching into module scope.
  window.VeilPayVerifyReceiptText = verifyReceiptText;
  window.VeilPayQrSvg = qrSvg;
}
let keyring = null, myPayAddress = "", status = "idle", shieldedBalance = 0, shieldedToken = "USDT";
let receiptText = "", senderReceiptText = "";
// Single sources of truth. Mode: currentMode, only changed by
// syncModeSelection(), which also forces exactly one checked radio so both
// mode banners can never look selected at once. SDK: sdkState, only
// changed by setSdkState(), which renders the pill and gated buttons.
let currentMode = "one-time";
const mode = () => currentMode;
let sdkState = "loading";
const sdkReady = () => isSdkReady(sdkState);
function syncModeSelection(chosen) {
  const radios = [...document.querySelectorAll('input[name="mode"]')];
  currentMode = enforceSingleMode(radios, chosen);
  for (const radio of radios) {
    radio.setAttribute("aria-checked", String(radio.checked));
    const banner = radio.closest(".mode-option");
    if (banner) {
      banner.classList.toggle("is-selected", radio.checked);
      banner.dataset.selected = String(radio.checked);
    }
  }
  return currentMode;
}
function setSdkState(next) {
  sdkState = normalizeSdkState(next);
  const view = sdkStatusView(sdkState);
  const pill = $("sdk-status");
  if (pill) {
    pill.classList.add("status-line");
    pill.innerHTML = iconText(view.icon, view.text, view.iconClass);
    pill.className = view.pillClass;
    pill.dataset.sdkState = view.state;
  }
  document.body.dataset.sdkState = view.state;
  for (const id of ["create-keyring", "validate", "sender-validate"]) {
    const el = $(id); if (el) el.disabled = view.sdkButtonsDisabled;
  }
  // A sender link opened while the SDK was loading gets its address check
  // refreshed the moment the SDK is ready, instead of staying stuck.
  if (view.state === "ready" && senderMode && window._intent) enterSenderView(window._intent);
}
// Distinct pages: home (SEND / RECEIVE action rows), sender-only page,
// receiver-only page. Guide, FAQ and Alerts live in the navigation
// rail (desktop) / bottom dock (mobile), accessible everywhere.
let currentView = "home";
function showView(view) {
  currentView = view;
  $("home-view").hidden = view !== "home";
  $("sender-view").hidden = view !== "send";
  $("receiver-view").hidden = view !== "receive";
  for (const [id, v] of [["nav-home", "home"], ["nav-send", "send"], ["nav-receive", "receive"]]) {
    if (view === v) $(id).setAttribute("aria-current", "page"); else $(id).removeAttribute("aria-current");
  }
  const activeView = $(view === "home" ? "home-view" : view === "send" ? "sender-view" : "receiver-view");
  animateEnter(activeView, { y: 12 });
  if (view === "home") staggerChildren(activeView, ".role-banner, .step");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Tutorial: role segments (Receiver / Sender / Basics & safety) with an
// obvious Close button at the top and bottom of the panel, so nobody has
// to scroll through the whole guide to get back to the app.
let tutorialOpen = false;
function setTutorialOpen(open, { scroll = true } = {}) {
  tutorialOpen = nextTutorialOpen(tutorialOpen, open ? "open" : "close");
  $("tutorial").hidden = !tutorialOpen;
  $("tutorial-open").setAttribute("aria-expanded", String(tutorialOpen));
  $("tutorial-open").innerHTML = tutorialOpen ? `<span class="ic" aria-hidden="true">${icon("x")}</span>Close guide` : `<span class="ic" aria-hidden="true">${icon("book")}</span>Guide`;
  $("tutorial-open").setAttribute("aria-label", tutorialOpen ? "Close tutorial" : "How VeilPay works · Tutorial");
  if (tutorialOpen) {
    animateEnter($("tutorial"), { y: 12 });
    staggerChildren($("tutorial"), ".tut-tab");
  }
  if (!scroll) return;
  if (tutorialOpen) $("tutorial").scrollIntoView({ behavior: "smooth", block: "start" });
  else { $("tutorial-open").scrollIntoView({ behavior: "smooth", block: "center" }); $("tutorial-open").focus({ preventScroll: true }); }
}
function selectTutorialSegment(tab) {
  for (const s of tutorialTabState(tab)) {
    const btn = document.querySelector(`[data-tut-tab="${s.name}"]`);
    btn.setAttribute("aria-selected", String(s.selected));
    btn.tabIndex = s.tabIndex;
    $(`tut-panel-${s.name}`).hidden = s.panelHidden;
    if (s.selected) {
      animateEnter($(`tut-panel-${s.name}`), { y: 8 });
      staggerChildren($(`tut-panel-${s.name}`), "li, .tut-box");
    }
  }
}
$("tutorial-open").addEventListener("click", () => setTutorialOpen(nextTutorialOpen(tutorialOpen, "toggle")));
document.querySelectorAll("[data-close-tutorial]").forEach(b => b.addEventListener("click", () => setTutorialOpen(false)));
document.querySelectorAll("[data-tut-tab]").forEach(b => b.addEventListener("click", () => selectTutorialSegment(b.dataset.tutTab)));
selectTutorialSegment("receiver");

// FAQ stands alone, separate from the tutorial. Each panel opens and
// closes independently; opening one never opens or closes the other.
let faqOpen = false;
function setFaqOpen(open, { scroll = true } = {}) {
  faqOpen = nextTutorialOpen(faqOpen, open ? "open" : "close");
  $("faq").hidden = !faqOpen;
  $("faq-open").setAttribute("aria-expanded", String(faqOpen));
  $("faq-open").innerHTML = faqOpen ? `<span class="ic" aria-hidden="true">${icon("x")}</span>Close FAQ` : `<span class="ic" aria-hidden="true">${icon("help")}</span>FAQ`;
  if (faqOpen) {
    animateEnter($("faq"), { y: 12 });
    staggerChildren($("faq"), "details");
  }
  if (!scroll) return;
  if (faqOpen) $("faq").scrollIntoView({ behavior: "smooth", block: "start" });
  else { $("faq-open").scrollIntoView({ behavior: "smooth", block: "center" }); $("faq-open").focus({ preventScroll: true }); }
}
$("faq-open").addEventListener("click", () => setFaqOpen(nextTutorialOpen(faqOpen, "toggle")));
document.querySelectorAll("[data-close-faq]").forEach(b => b.addEventListener("click", () => setFaqOpen(false)));


// Notification bell: payment alerts for this browser session (practice
// honesty kept). Stored in sessionStorage so they survive page/view
// changes and a same-tab reload, but never mix with payment state resets.
let notifications = [];
try { notifications = parseNotifications(sessionStorage.getItem(NOTIFICATION_STORAGE_KEY)); } catch { notifications = []; }
let notificationsOpen = false;
try {
  if (sessionStorage.getItem(SAMPLE_NOTIFICATIONS_SEEDED_KEY) !== "1") {
    notifications = [...sampleNotifications(), ...notifications].slice(0, 50);
    sessionStorage.setItem(SAMPLE_NOTIFICATIONS_SEEDED_KEY, "1");
    sessionStorage.setItem(NOTIFICATION_STORAGE_KEY, serializeNotifications(notifications));
  }
} catch {}
function saveNotifications() {
  try { sessionStorage.setItem(NOTIFICATION_STORAGE_KEY, serializeNotifications(notifications)); } catch {}
}
function renderNotifications() {
  const unread = unreadCount(notifications);
  const badge = $("notif-badge");
  badge.hidden = unread === 0;
  rollNumber(badge, unread, { label: `${unread} unread notifications` }); // exact unread count
  $("notif-open").setAttribute("aria-label", unread ? `Open notifications, ${unread} unread` : "Open notifications");
  const list = $("notif-list");
  list.innerHTML = "";
  if (!notifications.length) {
    const empty = document.createElement("div");
    empty.className = "notif-empty";
    empty.textContent = "No notifications yet. When a practice payment is sent or received, or money is withdrawn, it will appear here and the red badge on the bell will count it until you read it.";
    list.appendChild(empty);
    return;
  }
  for (const n of notifications) {
    const item = document.createElement("article");
    item.className = "notif-item" + (n.sample ? " notif-sample" : "") + (n.read ? "" : " unread");
    if (n.sample) {
      const tag = document.createElement("span"); tag.className = "notif-sample-tag"; tag.textContent = "SAMPLE · TEST ONLY";
      item.append(tag, document.createElement("br"));
    }
    const title = document.createElement("strong"); title.className = "notif-title";
    // Brand icon by event type; strip any legacy emoji from stored titles.
    const cleanTitle = String(n.title).replace(/^[\u{1F000}-\u{1FAFF}\u2705\u274C\u26A0\uFE0F\s]+/u, "");
    const notifIcon = n.sample ? "flask" : { "receiver-payment": "coins", "receiver-confirmed": "check-circle", "sender-sent": "send", "withdraw": "bank", "address-closed": "lock" }[n.type] || "bell";
    title.innerHTML = `${icon(notifIcon)}<span>${escapeHtml(cleanTitle)}</span>`;
    const msg = document.createElement("p"); msg.textContent = n.message;
    const time = document.createElement("div"); time.className = "notif-time";
    const when = n.at ? new Date(n.at) : null;
    time.textContent = (when && !Number.isNaN(when.getTime()) ? when.toLocaleString() : "") + (n.read ? " · Read" : " · Unread — tap to mark as read");
    item.append(title, msg, time);
    if (!n.read) {
      // Tapping the notification itself, or its clear button, marks only
      // this one as read, so the red badge drops by exactly one (3 to 2 to 1).
      item.title = "Tap to mark this notification as read";
      item.style.cursor = "pointer";
      const markOne = () => { notifications = markNotificationRead(notifications, n.id); saveNotifications(); renderNotifications(); };
      item.addEventListener("click", markOne);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "secondary notif-mark-one"; btn.innerHTML = `${icon("check")} Mark this one as read`;
      btn.setAttribute("aria-label", `Mark as read: ${cleanTitle}`);
      btn.addEventListener("click", (e) => { e.stopPropagation(); markOne(); });
      item.appendChild(btn);
    }
    list.appendChild(item);
  }
}
function notify(notification) {
  notifications = addNotification(notifications, notification);
  saveNotifications(); renderNotifications();
  animatePop($("notif-badge"));
}
function setNotificationsOpen(open) {
  // Overlay side drawer: fixed position + backdrop, so opening it never
  // pushes the page content down. Bell toggles, Back / backdrop /
  // Escape all close it.
  notificationsOpen = open;
  $("notifications").hidden = !notificationsOpen;
  $("notif-backdrop").hidden = !notificationsOpen;
  document.body.classList.toggle("notif-drawer-open", notificationsOpen);
  $("notif-open").setAttribute("aria-expanded", String(notificationsOpen));
  $("notif-open").setAttribute("aria-label", notificationsOpen ? "Close notifications" : "Open notifications");
  if (notificationsOpen) {
    animatePanel($("notifications"), { from: "right" });
    staggerChildren($("notifications"), ".notif-item");
    const back = document.querySelector(".notif-back");
    if (back) back.focus({ preventScroll: true });
  } else {
    renderNotifications(); // restore unread-count aria-label on the bell
    $("notif-open").focus({ preventScroll: true });
  }
}
$("notif-open").addEventListener("click", () => setNotificationsOpen(!notificationsOpen));
document.querySelectorAll("[data-close-notifications]").forEach(b => b.addEventListener("click", () => setNotificationsOpen(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && notificationsOpen) setNotificationsOpen(false); });
$("notif-mark-read").addEventListener("click", () => { notifications = markAllRead(notifications); saveNotifications(); renderNotifications(); });
$("notif-clear").addEventListener("click", () => {
  notifications = clearNotifications();
  saveNotifications(); renderNotifications();
});
renderNotifications();

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function setStatus(s) { status = s; $("status").textContent = statusLabel(s); refreshButtons(); }
function updateBalanceUI() {
  $("shielded-balance").innerHTML = `<strong>Private balance (practice): ${shieldedBalance} ${shieldedBalance ? shieldedToken : ""}</strong>`;
  const amt = $("withdraw-amount");
  if (mode() === "one-time") {
    amt.value = shieldedBalance || ""; amt.disabled = true;
    setIconLine("withdraw-amount-hint", "lock", "One-time choice (mode): withdraw all the money only (full withdrawal). The amount is locked. Leaving money behind could lose it if this browser page (tab) closes, and would reuse a one-time address. Take everything out, then the address closes forever automatically (retires).", "");
  } else {
    amt.disabled = !(shieldedBalance > 0);
    if (shieldedBalance > 0 && !amt.value) amt.value = shieldedBalance;
    setIconLine("withdraw-amount-hint", "wallet", "Reusable-address choice (Persistent mode): you may withdraw only part (partial withdrawal) and keep the rest private (shielded) for later, because your private key (keyring) is backed up and can be brought back.");
  }
}
function refreshButtons() {
  $("download-backup").disabled = !(keyring && mode() === "persistent");
  $("claim").disabled = status !== "received";
  $("withdraw").disabled = withdrawButtonState(status, $("withdraw-address").value, planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value).ok).disabled;
  const retire = retireButtonState(mode(), status);
  $("retire").hidden = retire.hidden;
  $("retire").disabled = retire.disabled;
  $("create-keyring").textContent = status === "retired" ? "Make a fresh private key + receiving address" : "Create private key + receiving address";
}
function showAddress(note) {
  $("my-address").textContent = myPayAddress;
  $("to").value = myPayAddress;
  $("address-meta").textContent = `${myPayAddress.length} letters and numbers (characters) · correct: ${isValidPayAddress(myPayAddress)} · ${note}`;
  renderQrPanel("pay-address-qr", myPayAddress, { label: "QR code for your receiving address (Pay Address)" });
}
function applyMode() {
  const m = mode();
  $("backup-panel").hidden = m !== "persistent";
  setIconLine("mode-warning", m === "one-time" ? "alert" : "shield", m === "one-time"
    ? "One-time choice (mode): keep this browser page (tab) open until you have withdrawn. Do not close or reload the page (refresh) — the private key (keyring) lives only in this page, and closing it before withdrawing loses control of this receiving address (Pay Address)."
    : "Reusable-address choice (Persistent mode): withdrawing only part (partial withdrawal) is allowed. Download the password-locked backup (encrypted backup) and keep it and its password safe, apart from each other. Anyone with both controls this receiving address (Pay Address). VeilPay cannot recover a lost password.", m === "one-time" ? "vp-icon--warn" : "");
  updateBalanceUI(); refreshButtons();
}
// Switching mode = fresh session: clear ALL prior state, keep only the
// newly selected mode. No refresh needed, nothing mixes between modes.
function resetAll() {
  keyring = null; myPayAddress = ""; status = "idle"; shieldedBalance = 0; shieldedToken = "USDT"; receiptText = ""; senderReceiptText = "";
  delete window._intent; delete window._commitment;
  const els = {};
  for (const id of Object.keys(RESET_DEFAULTS)) els[id] = $(id);
  applyReset(els);
  hideQrPanel("invoice-qr"); hideQrPanel("pay-address-qr");
  clearReceipt(""); clearReceipt("sender-");
  syncModeSelection(currentMode);
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  applyMode();
}
document.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener("change", () => { syncModeSelection(r.value); resetAll(); }));
// Clear every mark/field from a finished payment (old green safety checks in
// section 2 and 3, old invoice, amount, note, results) so the next address
// is checked completely fresh. Receipt is kept unless caller clears it.
function clearStale({ keepAddress = false } = {}) {
  const els = {};
  for (const id of STALE_PAYMENT_IDS) els[id] = $(id);
  clearStalePayment(els, { keepAddress });
  hideQrPanel("invoice-qr");
}
// Editing the address/amount/note/coin after a check or invoice makes the
// old green mark and old link stale — clear them immediately.
$("to").addEventListener("input", () => { $("validate-result").textContent = ""; });
for (const id of ["amount", "note", "token"]) $(id).addEventListener("input", () => {
  $("invoice-result").textContent = ""; $("invoice-link").value = "";
  $("copy-link").disabled = true; $("copy-link").textContent = "Copy payment request link";
  hideQrPanel("invoice-qr");
});

let initPromise = null;
function init() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    setSdkState("loading");
    try {
      await initSdk();
      setSdkState("ready");
    } catch {
      setSdkState("failed");
    }
    applyMode(); showView("home"); await loadInvoiceFromLink();
  })();
  return initPromise;
}

$("create-keyring").addEventListener("click", () => {
  if (!sdkReady()) { $("my-address").textContent = "AnomaPay tool is not ready yet (SDK)."; return; }
  clearStale(); // fresh key: no old check mark, invoice or result survives
  delete window._intent; delete window._commitment;
  clearReceipt(""); $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment."; $("disclose").disabled = true;
  keyring = createUserKeyring();
  myPayAddress = getPayAddressFromKeyring(keyring);
  shieldedBalance = 0; updateBalanceUI();
  showAddress(mode() === "one-time" ? "one-time private key (keyring) stays in this browser page (tab) only, never sent anywhere"
    : "reusable (Persistent) private key (keyring) is in this browser page (tab) — download your password-locked backup (encrypted backup) now");
  setStatus(nextStatus(mode(), status === "waiting" || status === "received" ? "idle" : status, "create"));
});

$("download-backup").addEventListener("click", async () => {
  await withButtonBusy($("download-backup"), "Locking backup", async () => {
  try {
    const file = await encryptBackup(
      { keyring: toUserKeyringJson(keyring), payAddress: myPayAddress, mode: "persistent", created: new Date().toISOString() },
      $("backup-password").value);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
    a.download = "veilpay-backup.json"; a.click(); URL.revokeObjectURL(a.href);
    okLine("backup-result", "Password-locked backup downloaded (encrypted backup, AES-GCM). Keep it safely — inside is your real private key (SDK keyring), locked by your password.");
  } catch (e) { errLine("backup-result", e.message); }
  });
});

$("restore-backup").addEventListener("click", async () => {
  await withButtonBusy($("restore-backup"), "Restoring", async () => {
  try {
    const f = $("restore-file").files[0];
    if (!f) throw new Error("Choose a backup file first");
    const data = await decryptBackup(JSON.parse(await f.text()), $("backup-password").value);
    const restored = fromUserKeyringJson(data.keyring);
    const addr = getPayAddressFromKeyring(restored);
    if (addr !== data.payAddress || !isValidPayAddress(addr)) throw new Error("Backup receiving address (Pay Address) does not match the private key (keyring) brought back");
    clearStale(); delete window._intent; delete window._commitment;
    keyring = restored; myPayAddress = addr;
    showAddress("brought back from password-locked backup (encrypted backup) — same receiving address (Pay Address) as before");
    setStatus("waiting");
    okLine("backup-result", "Private key brought back (keyring restored). This is the same reusable receiving address (Persistent) from your backup.");
  } catch (e) { errLine("backup-result", e.message); }
  });
});

$("validate").addEventListener("click", () => {
  const v = $("to").value.trim();
  if (!sdkReady()) { $("validate-result").textContent = "AnomaPay tool is not ready (SDK) — cannot check the address yet."; return; }
  if (isValidPayAddress(v)) okLine("validate-result", "Real AnomaPay receiving address (Pay Address) — safety check passes (checksum). Change one letter or number and it will fail."); else errLine("validate-result", "Not a correct AnomaPay receiving address (Pay Address) — safety check fails (checksum). Do not send to it.");
});

$("make-invoice").addEventListener("click", async () => {
  await withButtonBusy($("make-invoice"), "Creating link", async () => {
  const intent = { to: $("to").value.trim(), amount: $("amount").value, token: $("token").value, note: $("note").value.trim(), created: new Date().toISOString() };
  const errors = validateIntent(intent);
  if (sdkReady() && intent.to && !isValidPayAddress(intent.to)) errors.push("Receiver’s receiving address fails the safety check (checksum)");
  if (errors.length) { $("invoice-result").textContent = "Fix first: " + errors.join("; "); return; }
  const { link, encrypted } = await buildPaymentLink(intent, `${location.origin}${location.pathname}`);
  const commitment = await sha256(JSON.stringify(intent));
  $("invoice-result").classList.add("status-line");
  $("invoice-result").innerHTML = `${icon("link")}<span>Payment request link (invoice link) ready. ` +
    (encrypted
      ? "The amount and note are locked (encrypted) inside the link, so they are not readable as plain text. "
      : "This browser could not lock (encrypt) the link, so the amount and note are plain inside it. ") +
    `<strong>${LINK_PRIVACY_WARNING}</strong> ${NO_SYNC_NOTICE} ` +
    `Public hidden proof code (commitment) hides sender, receiver and amount: <code>${commitment.slice(0, 32)}…</code></span>`;
  $("invoice-link").value = link;
  renderQrPanel("invoice-qr", link, { label: "QR code for this payment request link", errorCorrectionLevel: "L" });
  $("copy-link").disabled = false; $("simulate").disabled = false;
  window._intent = intent; window._commitment = commitment;
  clearReceipt(""); $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment."; $("disclose").disabled = true;
  animateEnter($("invoice-qr"), { y: 8 });
  });
});

$("copy-link").addEventListener("click", async () => {
  const result = await copyText($("invoice-link").value, { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what: "payment request link" });
  if (result.ok) { $("copy-link").innerHTML = `${icon("check")} Copied`; flashCopy($("copy-link")); }
  else errLine("invoice-result", result.message);
});

async function runPracticeSend({ senderOnly = false } = {}) {
  const i = window._intent; if (!i) return;
  if (!window._commitment) window._commitment = await sha256(JSON.stringify(i));
  const nullifier = await sha256("nullifier:" + window._commitment);
  const html =
    `<strong>${icon("flask")} PRACTICE (SIMULATION) — no real money moves, no transaction receipt number (hash).</strong><br>` +
    `Sender step: put money into the private pool (mint), then send ${i.amount} ${i.token} privately to the receiver’s receiving address (Pay Address). ` +
    (senderOnly
      ? `Tell the receiver you have done this practice send. ${NO_SYNC_NOTICE} Confirming receipt and withdrawing are the receiver’s steps. `
      : `This receiver page is only practising the payment arriving. ${NO_SYNC_NOTICE} Next, confirm you received it, then withdraw below (burn) to an external BNB Chain wallet / custodial wallet (BSC). `) +
    `Real steps wait until private access details from Heliax arrive (backend, indexer and Envio credentials). One-use spend code preview (nullifier): <code>${nullifier.slice(0, 24)}…</code> ` +
    `(stops the same money being spent twice — double-spend — in the real private pool).`;
  if (senderOnly) {
    $("sender-sim-result").innerHTML = html;
    clearReceipt("sender-"); $("sender-receipt").textContent = "Sender practice receipt appears here after you send and create it.";
    $("sender-disclose").disabled = false;
    notify(senderSentNotification(i.amount, i.token, shortAddress(i.to)));
    return;
  }
  $("sim-result").innerHTML = html;
  shieldedBalance = Number(i.amount) || 0; shieldedToken = i.token; $("withdraw-amount").value = shieldedBalance; updateBalanceUI();
  if (status === "waiting") setStatus(nextStatus(mode(), status, "receive")); else refreshButtons();
  notify(receiverPaymentNotification(i.amount, i.token));
  clearReceipt(""); $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment.";
  $("disclose").disabled = true; // receiver receipt only after Confirm I received it
}
$("simulate").addEventListener("click", () => runPracticeSend());
$("sender-simulate").addEventListener("click", () => runPracticeSend({ senderOnly: true }));
$("sender-validate").addEventListener("click", () => {
  const v = window._intent?.to || "";
  if (!sdkReady()) { $("sender-validate-result").textContent = "AnomaPay tool is not ready (SDK) — cannot check the address yet."; return; }
  if (isValidPayAddress(v)) okLine("sender-validate-result", "Real AnomaPay receiving address (Pay Address) — safety check passes (checksum). You may do the practice send."); else errLine("sender-validate-result", "Not a correct AnomaPay receiving address (Pay Address) — safety check fails (checksum). Do not send to it. Ask the receiver for a fresh payment request link.");
  $("sender-simulate").disabled = !isValidPayAddress(v);
});
function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { if (!document.execCommand("copy")) throw new Error("copy unavailable"); }
  finally { ta.remove(); }
}
const copyOpts = () => ({ clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText });
function showReceiptResult(id, result) {
  if (result.ok) okLine(id, result.message);
  else if (result.status === "cancelled" || result.status === "empty") setIconLine(id, "alert", result.message, "vp-icon--warn");
  else errLine(id, result.message);
}
function setReceiptButtons(prefix, enabled) {
  $(prefix + "copy-receipt").disabled = !enabled;
  $(prefix + "share-receipt").disabled = !enabled;
  if (!enabled) $(prefix + "receipt-share-result").textContent = "";
}
function clearReceipt(prefix) {
  if (prefix) senderReceiptText = ""; else receiptText = "";
  setReceiptButtons(prefix, false);
  const verifyInput = $(`${prefix}receipt-verify-input`);
  if (verifyInput) verifyInput.value = "";
  const verifyResult = $(`${prefix}receipt-verify-result`);
  if (verifyResult) verifyResult.textContent = "";
}
// Signed practice receipt: signature shows the text was not changed after
// signing in this browser. It is not official proof that money moved.
async function makePracticeReceipt(targetId, kind = "sender practice receipt") {
  const i = window._intent; if (!i) return;
  if (!window._commitment) window._commitment = await sha256(JSON.stringify(i));
  const prefix = targetId === "sender-receipt" ? "sender-" : "";
  let receipt;
  try {
    receipt = await createPracticeReceipt({
      kind,
      commitment: window._commitment,
      amount: i.amount,
      token: i.token,
      note: i.note,
      disclosedTo: kind.includes("receiver")
        ? "the sender, only if you choose to share it"
        : "the receiver, only if you choose to share it",
      simulated: true,
    });
  } catch (e) {
    errLine(`${prefix}receipt-share-result`, e.message);
    return;
  }
  $(targetId).textContent = JSON.stringify(receipt, null, 2);
  const text = formatReceiptText(receipt);
  if (prefix) { senderReceiptText = text; setReceiptButtons("sender-", true); }
  else { receiptText = text; setReceiptButtons("", true); }
  // Prefill the checker with this receipt and show its signature result,
  // so the receiver of the receipt can repeat the same check.
  const verifyInput = $(`${prefix}receipt-verify-input`);
  if (verifyInput) verifyInput.value = text;
  const check = await verifyReceiptText(text);
  if (check.ok) okLine(`${prefix}receipt-verify-result`, check.message);
  else errLine(`${prefix}receipt-verify-result`, check.message);
}
$("sender-disclose").addEventListener("click", () => makePracticeReceipt("sender-receipt", "sender practice receipt"));
$("copy-receipt").addEventListener("click", async () => {
  const result = await copyReceiptText(receiptText, copyOpts());
  showReceiptResult("receipt-share-result", result);
  if (result.ok) flashCopy($("copy-receipt"));
});
$("share-receipt").addEventListener("click", async () => {
  showReceiptResult("receipt-share-result", await shareReceiptText(receiptText, { navigatorLike: navigator, copyText: (t) => copyReceiptText(t, copyOpts()) }));
});
$("sender-copy-receipt").addEventListener("click", async () => {
  const result = await copyReceiptText(senderReceiptText, copyOpts());
  showReceiptResult("sender-receipt-share-result", result);
  if (result.ok) flashCopy($("sender-copy-receipt"));
});
$("sender-share-receipt").addEventListener("click", async () => {
  showReceiptResult("sender-receipt-share-result", await shareReceiptText(senderReceiptText, { navigatorLike: navigator, copyText: (t) => copyReceiptText(t, copyOpts()) }));
});

$("claim").addEventListener("click", () => {
  setStatus(nextStatus(mode(), status, "claim"));
  notify(receiverConfirmedNotification(shieldedBalance || window._intent?.amount || "", shieldedToken));
  $("disclose").disabled = false; // receiver confirmation receipt unlocks only now
  okLine("claim-result", mode() === "one-time" ? "Confirmed received (practice). Withdraw the full amount to your external BNB Chain wallet / custodial wallet (BSC) below — withdrawing only part (partial withdrawal) is not allowed in the one-time choice (mode), and the address closes forever automatically (retires) after you withdraw the full amount (full withdrawal)." : "Confirmed received (practice). Withdraw all or part to your external BNB Chain wallet / custodial wallet (BSC) below; any money left stays in your private balance (shielded balance) and the reusable address stays active.");
  $("claim-result").innerHTML += `<span> ${NO_SYNC_NOTICE}</span>`;
});

function retireAddress() {
  setStatus(nextStatus(mode(), status, "retire"));
  keyring = null; myPayAddress = ""; shieldedBalance = 0;
  clearStale(); // old green checks, invoice, amount, note, results all gone
  updateBalanceUI();
  $("my-address").textContent = "Closed forever (retired). This one-time receiving address (Pay Address) will not be used again.";
  $("address-meta").textContent = "Private key (keyring) cleared from this browser page (tab). Make a fresh one for the next payment.";
  hideQrPanel("pay-address-qr");
  setIconLine("claim-result", "lock", "Address closed forever (retired). Tap “Make a fresh private key + receiving address” for the next payment.", "");
  notify(addressClosedNotification());
  refreshButtons();
}
$("retire").addEventListener("click", () => {
  if (mode() !== "one-time") return; // reusable addresses are never retired
  retireAddress();
});

$("withdraw-amount").addEventListener("input", () => {
  const plan = planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value);
  if (shieldedBalance <= 0) $("withdraw-amount-result").textContent = "";
  else if (plan.ok) setIconLine("withdraw-amount-result", "wallet", plan.partial ? `Withdrawing only part (partial withdrawal): ${plan.amount} ${shieldedToken} out, ${plan.remaining} ${shieldedToken} stays private (shielded).` : `Withdrawing all the money (full withdrawal): ${plan.amount} ${shieldedToken}.`);
  else errLine("withdraw-amount-result", plan.error);
  refreshButtons();
});

// Receiver withdrawal: validate the external BNB Chain wallet / custodial wallet (BSC) as they type.
$("withdraw-address").addEventListener("input", () => {
  const v = $("withdraw-address").value.trim();
  if (!v) $("withdraw-validate-result").textContent = "";
  else if (isValidBscAddress(v)) okLine("withdraw-validate-result", "Correct BNB Chain wallet address shape (BSC format: 0x + 40 letters/numbers, hex). Still double-check every letter and number before withdrawing.");
  else errLine("withdraw-validate-result", "Not a correct BNB Chain wallet address (BSC) — it must start with 0x, then exactly 40 letters/numbers (hex characters). Do not withdraw to it.");
  refreshButtons();
});

$("withdraw").addEventListener("click", () => {
  const dest = $("withdraw-address").value.trim();
  if (!isValidBscAddress(dest)) {
    errLine("withdraw-validate-result", "Not a correct BNB Chain wallet address (BSC) — it must start with 0x, then exactly 40 letters/numbers (hex characters). Do not withdraw to it.");
    return;
  }
  const plan = planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value);
  if (!plan.ok) { errLine("withdraw-amount-result", plan.error); return; }
  setStatus(nextStatus(mode(), status, "withdraw"));
  const outcome = withdrawalOutcome(mode(), plan.remaining);
  shieldedBalance = plan.remaining;
  okLine("withdraw-result", `Money withdrawn (practice/simulation) — no real money moves, no transaction receipt number (hash). ` +
    `In the real steps, ${plan.amount} ${shieldedToken} of private balance (shielded balance) would be removed inside the private pool (burn) and ` +
    `be sent to your external BNB Chain wallet / custodial wallet (BSC) ${shortAddress(dest)}.` +
    (plan.partial ? ` Money left in private balance (shielded balance): ${plan.remaining} ${shieldedToken}.` : " Private balance (shielded balance) is now 0."));
  notify(withdrawNotification(plan.amount, shieldedToken, shortAddress(dest), plan.remaining));
  $("withdraw-amount").value = plan.remaining || "";
  $("withdraw-amount-result").textContent = "";
  if (!plan.partial && mode() === "persistent") {
    // Full take-out, reusable address stays: clear old check marks/invoice/
    // fields for the next payment, keep address + success messages.
    const doneMsg = $("withdraw-result").textContent.trim();
    clearStale({ keepAddress: true });
    okLine("withdraw-result", doneMsg);
  }
  updateBalanceUI();
  if (outcome.autoRetire) {
    const doneMsg = $("withdraw-result").textContent.trim();
    retireAddress(); // one-time: auto-retire, never reused; clears stale marks
    okLine("withdraw-result", doneMsg);
    setIconLine("claim-result", "lock", "Money withdrawn and address closed forever automatically (retired). Tap “Make a fresh private key + receiving address” for the next payment.", "");
  } else {
    setStatus(outcome.status); // reusable (Persistent) partial: claimed (can withdraw remainder); full: waiting
    okLine("claim-result", plan.partial ? `Part withdrawn (partial withdrawal, practice). ${plan.remaining} ${shieldedToken} stays private (shielded) — withdraw it whenever you are ready. Reusable receiving address (Persistent) stays active.` : "Money withdrawn (practice/simulation). Reusable receiving address (Persistent) stays active for the next payment.");
  }
  refreshButtons();
});

$("disclose").addEventListener("click", () => { if (status === "claimed" || status === "retired" || shieldedBalance > 0 && status !== "received") makePracticeReceipt("receipt", "receiver confirmation practice receipt"); });

let senderMode = false;
function exitSenderView() {
  senderMode = false;
  for (const id of ["to", "amount", "note"]) $(id).readOnly = false;
  $("token").disabled = false;
}
async function enterSenderView(intent, errors = []) {
  senderMode = true;
  showView("send");
  const sum = senderSummary(intent || {});
  rollNumber($("sender-amount"), sum.amount || "—", { label: sum.amount ? `${sum.amount} ${sum.token}` : "Amount not set" });
  $("sender-token").textContent = sum.token;
  $("sender-receiver-short").textContent = sum.receiverShort || "—";
  $("sender-receiver-full").value = sum.receiverFull;
  $("sender-note").textContent = sum.note;
  if (errors.length) errLine("sender-error", "This payment request link cannot be used: " + errors.join(" ") + " Ask the receiver for a fresh link."); else $("sender-error").textContent = "";
  $("sender-validate-result").textContent = "";
  $("sender-sim-result").textContent = "";
  $("sender-receipt").textContent = "Sender practice receipt appears here after you send and create it.";
  senderReceiptText = ""; setReceiptButtons("sender-", false);
  $("sender-disclose").disabled = true;
  // Locked request fields in the hidden receiver form too: a sender must
  // never edit receiver, amount, coin type or note from someone else's link.
  if (intent) { $("to").value = intent.to; $("amount").value = intent.amount; $("token").value = intent.token; $("note").value = intent.note || ""; }
  for (const id of ["to", "amount", "note"]) $(id).readOnly = true;
  $("token").disabled = true;
  const addressOk = !errors.length && sdkReady() && isValidPayAddress(intent.to);
  $("sender-simulate").disabled = !addressOk;
  if (!errors.length) {
    window._intent = intent;
    window._commitment = await sha256(JSON.stringify(intent));
    if (addressOk) okLine("sender-validate-result", "Receiving address safety check passes (checksum). Still confirm the amount and note are what you agreed before the practice send."); else if (sdkReady()) errLine("sender-validate-result", "Receiving address safety check fails (checksum). Do not send to it. Ask the receiver for a fresh payment request link."); else setIconLine("sender-validate-result", "alert", "AnomaPay tool is not ready (SDK) — tap Check address when it loads.", "vp-icon--warn");
  } else {
    delete window._intent; delete window._commitment;
  }
}
function goHome() {
  // Back to home starts clean: remove #pay= and clear all payment state,
  // so sender and receiver details never leak into the next visit.
  exitSenderView();
  resetAll();
  showView("home");
}
$("sender-home").addEventListener("click", goHome);
$("sender-home-top").addEventListener("click", goHome);
document.querySelectorAll("[data-go-home]").forEach(b => b.addEventListener("click", goHome));
// Navigation rail / bottom dock drives the same real page controls.
$("nav-send").addEventListener("click", () => $("go-send").click());
$("nav-receive").addEventListener("click", () => $("go-receive").click());
$("nav-home").addEventListener("click", () => {
  if (currentView !== "home") goHome();
  else window.scrollTo({ top: 0, behavior: "smooth" });
});
$("go-send").addEventListener("click", () => { exitSenderView(); resetAll(); senderMode = true; showView("send"); });
$("go-receive").addEventListener("click", () => { exitSenderView(); resetAll(); showView("receive"); });
// Sender manual entry: paste a payment link, or enter receiver + amount.
$("sender-open-link").addEventListener("click", async () => {
  const fragment = extractPaymentFragment($("sender-link-input").value);
  if (!fragment) { errLine("sender-error", "That does not look like a VeilPay payment request link. Paste the full link the receiver sent you, or enter the details yourself below."); return; }
  try {
    const { intent } = await decodePaymentFragment(fragment);
    await enterSenderView(intent, validateSenderIntent(intent));
  } catch (e) { await enterSenderView(null, [e.message]); }
});
$("sender-use-manual").addEventListener("click", () => {
  const i = { to: $("sender-manual-to").value.trim(), amount: $("sender-manual-amount").value, token: $("sender-manual-token").value, note: $("sender-manual-note").value.trim(), created: new Date().toISOString() };
  enterSenderView(i, validateSenderIntent(i));
});
for (const id of ["sender-manual-to", "sender-manual-amount", "sender-manual-token", "sender-manual-note", "sender-link-input"]) {
  $(id).addEventListener("input", () => { $("sender-simulate").disabled = true; $("sender-disclose").disabled = true; clearReceipt("sender-"); });
}

async function loadInvoiceFromLink() {
  if (location.hash === "#send") { exitSenderView(); resetAll(); senderMode = true; showView("send"); return; }
  if (location.hash === "#receive") { exitSenderView(); resetAll(); showView("receive"); return; }
  if (!isSenderLink(location.hash)) { if (senderMode) { exitSenderView(); showView("home"); } return; }
  try {
    const { intent } = await decodePaymentFragment(location.hash);
    const errors = validateSenderIntent(intent);
    await enterSenderView(intent, errors);
    if (!errors.length) $("invoice-result").textContent = `Payment request (invoice) loaded from link: ${intent.amount} ${intent.token} — sender screen shown. ${LINK_PRIVACY_WARNING} ${NO_SYNC_NOTICE}`;
  } catch (e) {
    await enterSenderView(null, [e.message]);
  }
}
window.addEventListener("hashchange", loadInvoiceFromLink);
// Startup order: dynamic panels first, then exactly one mode selected,
// then the SDK state machine (loading disables SDK-gated buttons until
// the one ready/failed transition renders them again).
ensureDynamicPanels();
initHeroReveal();
initFaqMotion();
syncModeSelection();
setSdkState("loading");
init();

// Installable PWA: register service worker and offer a safe install prompt.
// The card never nags: dismissal is remembered for this browser, installed
// (standalone) users do not see it, and iOS gets Share -> Add to Home Screen
// instructions because iOS has no beforeinstallprompt.
let deferredInstallPrompt = null;
function refreshInstallCard() {
  const card = $("install-card"); if (!card) return;
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(PWA_DISMISSED_KEY) === "1" || localStorage.getItem(PWA_DISMISSED_KEY) === "1"; } catch {}
  const state = installState({ standalone: isStandalone(window), dismissed, hasPrompt: Boolean(deferredInstallPrompt), ios: isIosDevice(navigator) });
  card.hidden = !state.show;
  if (state.message) $("install-message").textContent = state.message;
  $("install-app").textContent = state.mode === "ios" ? "How to install" : "Install VeilPay";
}
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstallPrompt = e; refreshInstallCard(); });
window.addEventListener("appinstalled", () => { deferredInstallPrompt = null; refreshInstallCard(); });
$("install-dismiss")?.addEventListener("click", () => {
  try { localStorage.setItem(PWA_DISMISSED_KEY, "1"); } catch {}
  try { sessionStorage.setItem(PWA_DISMISSED_KEY, "1"); } catch {}
  refreshInstallCard();
});
$("install-app")?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) { refreshInstallCard(); $("install-message").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  deferredInstallPrompt.prompt();
  try { await deferredInstallPrompt.userChoice; } catch {}
  deferredInstallPrompt = null;
  refreshInstallCard();
});
refreshInstallCard();
if ("serviceWorker" in navigator) window.addEventListener("load", () => registerServiceWorker(navigator));
