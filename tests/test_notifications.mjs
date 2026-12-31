import assert from "node:assert";
import { readFileSync } from "node:fs";
import {
  addNotification, unreadCount, markNotificationRead, markAllRead, clearNotifications,
  serializeNotifications, parseNotifications,
  receiverPaymentNotification, receiverConfirmedNotification,
  senderSentNotification, withdrawNotification, addressClosedNotification, sampleNotification, sampleNotifications,
} from "../src/notifications.js";

let n = 0;
const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");

// Bell + badge + panel UI at the top of the app.
for (const needle of [
  'id="notif-open"', "icons.svg#vp-bell", 'id="notif-badge"', 'id="notifications" hidden',
  "Notifications", 'id="notif-list"', 'id="notif-mark-read"', "Mark all as read",
  'id="notif-clear"', "Clear all", "data-close-notifications",
]) { assert(html.includes(needle), `missing ${needle}`); n++; }
// Only the back arrow (visible) + backdrop (invisible) close via data attr; bell toggles in main.js.
assert.equal((html.match(/data-close-notifications/g) || []).length, 2, "backdrop + back arrow only"); n++;
assert(!html.includes("Close notifications — back to the app"), "extra notification close buttons removed"); n++;
assert(!html.includes('aria-label="Close notifications">Close'), "top close button removed"); n++;
// Side drawer: fixed overlay, backdrop, back arrow — never pushes content down.
for (const needle of [
  'id="notif-backdrop"', "notif-backdrop", "Back", "Back — close notifications panel",
  "position:fixed;top:0;right:0;height:100dvh", "width:min(400px,92vw)",
  "width:min(360px,92vw)", "body.notif-drawer-open{overflow:hidden}",
  'role="dialog"', 'aria-modal="true"', "notif-slide-in",
]) { assert(html.includes(needle), `drawer missing ${needle}`); n++; }
assert(!html.includes(".notif-panel{margin-top:22px"), "panel must not be in-flow"); n++;
for (const needle of [
  "setNotificationsOpen(!notificationsOpen)", // bell toggles open/closed
  '$("notif-backdrop").hidden = !notificationsOpen',
  'document.body.classList.toggle("notif-drawer-open", notificationsOpen)',
  'e.key === "Escape" && notificationsOpen',
  "sampleNotifications()", "SAMPLE · TEST ONLY",
  "SAMPLE_NOTIFICATIONS_SEEDED_KEY", "Mark this one as read",
  "markNotificationRead(notifications, n.id)",
  'badge.textContent = String(unread); // exact unread count',
  "badge.hidden = unread === 0",
]) { assert(main.includes(needle), `main drawer missing ${needle}`); n++; }
assert(!main.includes('$("notifications").scrollIntoView'), "drawer must not scroll/push page"); n++;
const sample = sampleNotification();
assert.equal(sample.sample, true); n++;
assert.match(sample.title, /Sample 1 of 3/); n++;
assert.match(sample.message, /SAMPLE · TEST ONLY/); n++;
assert.match(sample.message, /No real money moved/); n++;
// Badge counter: 3 samples unread -> read one by one 3->2->1->0; new adds.
let badgeList = sampleNotifications();
assert.equal(badgeList.length, 3); n++;
assert.equal(unreadCount(badgeList), 3); n++;
assert.ok(badgeList.every((x) => x.sample && !x.read)); n++;
assert.equal(new Set(badgeList.map((x) => x.id)).size, 3); n++;
badgeList = markNotificationRead(badgeList, badgeList[0].id);
assert.equal(unreadCount(badgeList), 2); n++;
badgeList = markNotificationRead(badgeList, badgeList[1].id);
assert.equal(unreadCount(badgeList), 1); n++;
badgeList = addNotification(badgeList, receiverPaymentNotification(10, "USDT"));
assert.equal(unreadCount(badgeList), 2, "new unread increments badge"); n++;
badgeList = markAllRead(badgeList);
assert.equal(unreadCount(badgeList), 0, "mark all read removes badge"); n++;
assert.deepEqual(parseNotifications(serializeNotifications(sampleNotifications())).map((x) => x.sample), [true, true, true]); n++;
assert.equal(unreadCount(clearNotifications()), 0, "clear all removes badge"); n++;
assert(html.indexOf('id="notif-open"') < html.indexOf('id="home-view"'), "bell is at the top"); n++;

// Wording: new withdraw label, old label gone everywhere user-facing.
assert(html.includes("Withdraw to external wallet / custodial wallet — practice")); n++;
assert(!html.includes("Take money out to my normal wallet")); n++;
assert(!html.includes("normal wallet")); n++;
assert(!main.includes("normal wallet")); n++;
assert(html.includes("custodial wallet (for example an exchange deposit address)")); n++;

// Wiring: session persistence + every event notifies.
for (const needle of [
  "sessionStorage.getItem(NOTIFICATION_STORAGE_KEY)",
  "sessionStorage.setItem(NOTIFICATION_STORAGE_KEY",
  "notify(senderSentNotification(i.amount, i.token, shortAddress(i.to)))",
  "notify(receiverPaymentNotification(i.amount, i.token))",
  "notify(receiverConfirmedNotification(",
  "notify(withdrawNotification(plan.amount, shieldedToken, shortAddress(dest), plan.remaining))",
  "notify(addressClosedNotification())",
  "markAllRead(notifications)", "clearNotifications()",
  'sessionStorage.getItem(SAMPLE_NOTIFICATIONS_SEEDED_KEY) !== "1"',
]) { assert(main.includes(needle), `main missing ${needle}`); n++; }

// Pure store behaviour.
let list = [];
list = addNotification(list, receiverPaymentNotification(100, "USDT"));
list = addNotification(list, senderSentNotification(50, "USDT", "42sEYctt…XC8C"));
assert.equal(list.length, 2); n++;
assert.equal(unreadCount(list), 2); n++;
assert.match(list[1].title, /Payment received \(practice\)/); n++;
assert.match(list[1].message, /Receiver: 100 USDT has arrived/); n++;
assert.match(list[1].message, /No real money moved/); n++;
assert.match(list[0].message, /Sender: you sent 50 USDT privately to receiver 42sEYctt…XC8C/); n++;
list = markAllRead(list);
assert.equal(unreadCount(list), 0); n++;
assert.deepEqual(parseNotifications(serializeNotifications(list)), list); n++;
assert.deepEqual(parseNotifications("not json"), []); n++;
assert.deepEqual(clearNotifications(), []); n++;

const confirmed = receiverConfirmedNotification(100, "USDT");
assert.match(confirmed.message, /confirmed receiving 100 USDT/); n++;
assert.match(confirmed.message, /external wallet \/ custodial wallet/); n++;
const wd = withdrawNotification(50, "USDT", "0x1234…abcd", 50);
assert.match(wd.message, /withdrew 50 USDT to external wallet \/ custodial wallet 0x1234…abcd/); n++;
assert.match(wd.message, /50 USDT stays in your private balance/); n++;
assert.match(addressClosedNotification().message, /closed forever/); n++;

console.log(`notifications: ${n} checks passed`);
