import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const index = read("public/index.html");
const legalCss = read("public/legal.css");
const themeJs = read("public/theme.js");
const sw = read("public/sw.js");
const legalPages = ["about", "contact", "support", "privacy", "terms", "disclaimer"];

let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks += 1; };

// Top navbar: logo left, links centre/left, actions right (FAQ, alerts pill, theme).
ok(index.includes('class="topbar"'), "top navbar exists");
ok(index.indexOf('class="brand"') < index.indexOf('class="primary-nav"'), "logo before nav links");
ok(index.indexOf('class="primary-nav"') < index.indexOf('class="top-actions"'), "nav links before actions");
ok(index.indexOf('id="faq-open"') < index.indexOf('id="notif-open"'), "FAQ before alerts pill");
ok(index.indexOf('id="notif-open"') < index.indexOf("data-theme-toggle"), "alerts pill before theme toggle");
ok(index.includes('class="notif-btn"'), "notification pill");
ok(index.includes('id="notif-badge"'), "unread badge on pill");
ok(index.includes('<script src="./theme.js"></script>'), "home loads theme script");
ok(index.includes('aria-label="Switch to dark theme"'), "theme toggle has clear label");
// Icon-only theme toggle: no Light/Dark text label.
ok(!themeJs.includes("</svg> Light") && !themeJs.includes("</svg> Dark"), "theme toggle icon-only");
ok(themeJs.includes("icons.svg#vp-sun") && themeJs.includes("icons.svg#vp-moon"), "moon/sun icons");
// Mobile: compact header + bottom nav Home/Send/Receive/Guide, alerts not in bottom nav.
ok(index.includes("@media(max-width:768px)"), "mobile breakpoint");
ok(index.includes(".primary-nav{position:fixed;left:0;right:0;bottom:0"), "bottom nav on mobile");
ok(index.includes(".faq-btn{display:none}"), "FAQ hidden in compact mobile header");
ok(index.includes("env(safe-area-inset-bottom)"), "safe-area padding");
const navBlock = index.slice(index.indexOf('class="primary-nav"'), index.indexOf('class="top-actions"'));
for (const label of ["Home", "Send", "Receive", "Guide"]) ok(navBlock.includes(label), `bottom/top nav ${label}`);
ok(!navBlock.includes("notif-open"), "alerts not in bottom nav");
ok(index.includes('.nav-item[aria-current="page"]'), "nav active state");
ok(index.includes('.nav-item[aria-expanded="true"]'), "guide active state");

// Persistence + system-first behaviour.
ok(themeJs.includes("veilpay-theme"), "theme choice storage key");
ok(themeJs.includes("localStorage.getItem"), "reads remembered choice");
ok(themeJs.includes("localStorage.setItem"), "remembers manual choice");
ok(themeJs.includes("prefers-color-scheme: dark"), "first visit respects system theme");
ok(themeJs.includes("data-theme"), "sets data-theme on html");
ok(themeJs.includes("aria-pressed"), "toggle pressed state updates");
ok(themeJs.includes("theme-color"), "browser theme colour updates");

// Dark theme variables cover every surface; no gradient/glass/glow anywhere.
ok(index.includes('html[data-theme="dark"]{'), "dark variables");
ok(index.includes("--muted:#b8c4ba"), "dark muted text is light enough");
ok(index.includes("--ink:#f1f4f0"), "dark main text is near-white");
for (const bad of ["gradient", "backdrop-filter", "text-shadow"]) {
  ok(!index.includes(bad), `no ${bad} in app`);
  ok(!legalCss.includes(bad), `no ${bad} in legal css`);
}
ok(index.includes(":focus-visible{outline:3px solid var(--focus)"), "visible focus ring");

// Structured footer: Brand/Product/Proof/Company/Legal + bottom bar.
for (const col of ["Product", "Proof", "Company", "Legal"]) ok(index.includes(`<h3>${col}</h3>`), `footer column ${col}`);
ok(index.includes("footer-grid"), "footer grid");
ok(index.includes("© 2026 VeilPay. All rights reserved."), "footer copyright");
ok(index.includes("Practice status:"), "footer practice status");
ok(!index.includes("tobexcryptoairdrops@gmail.com"), "no support email repeated on home");
ok(index.includes("min-height:44px"), "44px footer tap targets");

ok(index.includes('.footer-col h3{display:flex;align-items:center;min-height:44px'), "footer headers are banners");
ok(index.includes('html[data-theme="dark"] .footer-col a,html[data-theme="dark"] .footer-col button{color:#ffd84d}'), "dark footer subsections consistently yellow");
ok(legalCss.includes('.footer-col h3{display:flex;align-items:center;min-height:44px'), "legal footer headers are banners");
ok(legalCss.includes('html[data-theme="dark"] .footer-col a{color:#ffd84d}'), "legal dark footer subsections consistently yellow");

// Every legal page: same navbar/footer, toggle, theme script, all page links.
for (const page of legalPages) {
  const html = read(`public/${page}.html`);
  ok(html.includes('class="topbar"'), `${page} top navbar`);
  ok(html.includes("data-theme-toggle"), `${page} theme toggle`);
  ok(html.includes('<script src="./theme.js"></script>'), `${page} theme script`);
  for (const col of ["Product", "Proof", "Company", "Legal"]) ok(html.includes(`<h3>${col}</h3>`), `${page} footer ${col}`);
  for (const target of legalPages) ok(html.includes(`href="./${target}.html"`), `${page} links ${target}`);
  if (page === "contact" || page === "support") ok(html.includes("tobexcryptoairdrops@gmail.com"), `${page} support email`);
  else ok(!html.includes("tobexcryptoairdrops@gmail.com"), `${page} no repeated email`);
}
ok(legalCss.includes('html[data-theme="dark"]{'), "legal dark variables");
ok(legalCss.includes(".footer-grid"), "legal footer grid");

// PWA cache refresh includes the new script.
ok(index.includes('#sender-view .tut-head h2'), "sender major heading banner");
ok(index.includes('#receiver-view .card>h2'), "receiver step heading banners");
ok(index.includes('#sender-view>h3'), "check-before-send banner");
ok(index.includes('#sender-view .sender-summary>.tut-box>strong'), "sender summary heading banners");
ok(index.includes('#sender-view label:not(.mode-option)'), "sender field label banners");
ok(index.includes('#receiver-view label:not(.mode-option)'), "receiver field label banners");
ok(index.includes('html[data-theme="dark"] #sender-view label:not(.mode-option)'), "dark sender label banners");
ok(index.includes('background:#123f30;color:#ffd84d'), "dark heading banners yellow on green");
ok(sw.includes("veilpay-v14"), "service worker cache bumped");
ok(sw.includes('"./theme.js"'), "theme script in app shell cache");

console.log(`theme/footer: ${checks} checks passed`);
