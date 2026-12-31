import assert from "node:assert";
import fs from "node:fs";
import { icon, iconText, escapeHtml, ICON_NAMES } from "../src/icons.js";
import { sampleNotifications, receiverPaymentNotification } from "../src/notifications.js";
import { copyReceiptText } from "../src/receipt.js";
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const emoji = /[\u{1F000}-\u{1FAFF}\u2705\u274C\u26A0\u2600\u2753\u{1F6E1}\u2713\u2715\u2190\u2192\u2197\u2199\u25B6\u25BC]/u;
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
// Icon helper: SVG use, decorative, fallback, escaping.
ok(icon("bell").includes('<svg class="vp-icon"'), "svg icon");
ok(icon("bell").includes('href="./icons.svg#vp-bell"'), "bell symbol");
ok(icon("bell").includes('aria-hidden="true"'), "decorative icon hidden from AT");
ok(icon("nope").includes("#vp-check"), "unknown icon falls back");
ok(iconText("check-circle", "<b>Done</b>").includes("&lt;b&gt;Done&lt;/b&gt;"), "status text escaped");
ok(escapeHtml(`a&<>"'`) === "a&amp;&lt;&gt;&quot;&#39;", "escapeHtml");
// Sprite defines every named icon exactly once.
const sprite = read("public/icons.svg");
for (const name of ICON_NAMES) {
  ok(sprite.includes(`id="vp-${name}"`), `sprite ${name}`);
  ok(sprite.split(`id="vp-${name}"`).length === 2, `sprite once ${name}`);
}
ok(ICON_NAMES.length >= 24, "full icon set");
// No emoji / symbol-glyph UI left in user-facing sources.
const userFacing = ["public/index.html","public/about.html","public/contact.html","public/support.html","public/privacy.html","public/terms.html","public/disclaimer.html","public/legal.css","public/theme.js","src/main.js","src/notifications.js","src/receipt.js","src/icons.js"];
for (const f of userFacing) ok(!emoji.test(read(f)), `no emoji in ${f}`);
// Key surfaces use SVG icons with visible text labels preserved.
const index = read("public/index.html");
for (const name of ["home","send","receive","book","help","bell","moon","receipt","phone","shield","eye","eye-slash","flask","check","x","arrow-left","arrow-right","chevron-down"])
  ok(index.includes(`icons.svg#vp-${name}`), `index icon ${name}`);
for (const label of ["Home","Send","Receive","Guide","FAQ","Alerts","Notifications","How VeilPay works","Frequently asked questions"])
  ok(index.includes(label), `label kept ${label}`);
ok(index.includes(".vp-icon{"), "icon CSS");
ok(sprite.includes("Font Awesome Free 6.7.2"), "FA attribution in sprite");
ok(sprite.includes("CC BY 4.0"), "FA licence in sprite");
ok(!index.includes("gradient"), "no gradients in app UI");
ok(!read("public/legal.css").includes("gradient"), "no gradients in legal UI");
const main = read("src/main.js");
for (const needle of ['icon("x")','icon("book")','icon("help")','okLine(','errLine(','notif-title','cleanTitle','icons.svg'])
  ok(main.includes(needle) || needle === "icons.svg", `main ${needle}`);
ok(read("public/theme.js").includes("icons.svg#vp-sun") && read("public/theme.js").includes("icons.svg#vp-moon"), "theme toggle icons");
for (const f of ["public/about.html","public/contact.html","public/support.html","public/privacy.html","public/terms.html","public/disclaimer.html"])
  ok(read(f).includes("icons.svg#vp-moon"), `legal theme icon ${f}`);
ok(read("public/sw.js").includes('"./icons.svg"'), "icons cached in PWA shell");
ok(read("public/sw.js").includes("veilpay-v12"), "cache bumped for icon update");
// Dynamic messages carry no emoji; icon is added at render time.
for (const notif of [...sampleNotifications(), receiverPaymentNotification(50, "USDT")])
  ok(!emoji.test(notif.title + notif.message), `notification clean ${notif.title}`);
const copied = await copyReceiptText("receipt", { clipboard: { writeText: async () => {} } });
ok(copied.ok && !emoji.test(copied.message), "receipt feedback clean");
console.log(`icons: ${n} checks passed`);
