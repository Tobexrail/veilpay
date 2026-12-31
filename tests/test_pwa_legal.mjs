import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { installState, isIosDevice } from "../src/pwa.js";
let n = 0; const ok = (v, m) => { assert.ok(v, m); n++; };
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("public/manifest.webmanifest"));
assert.equal(manifest.short_name, "VeilPay"); n++;
assert.equal(manifest.display, "standalone"); n++;
assert.match(manifest.description, /no real money moves yet/i); n++;
for (const icon of manifest.icons) { ok(existsSync(new URL(`../public/${icon.src}`, import.meta.url)), icon.src); }
ok(manifest.icons.some(i => i.sizes === "192x192"), "192 icon");
ok(manifest.icons.some(i => i.sizes === "512x512" && i.purpose === "maskable"), "maskable 512");
const sw = read("public/sw.js");
for (const s of ["veilpay-v12", "privacy.html", "manifest.webmanifest", "navigate", "same-origin".replace("same-origin","url.origin")]) ok(sw.includes(s), `sw ${s}`);
const index = read("public/index.html");
for (const s of ["manifest.webmanifest", "apple-touch-icon", "install-card", "Install VeilPay", "© 2026 VeilPay", "about.html", "contact.html", "support.html", "privacy.html", "terms.html", "disclaimer.html"]) ok(index.includes(s), `index ${s}`);
for (const page of ["privacy", "terms", "disclaimer", "about", "contact", "support"]) {
  const html = read(`public/${page}.html`);
  ok(html.includes("© 2026 VeilPay"), `${page} copyright`);
  // Support email lives only on Contact and Support, never repeated in footers.
  if (page === "contact" || page === "support") ok(html.includes("tobexcryptoairdrops@gmail.com"), `${page} support email`);
  else ok(!html.includes("tobexcryptoairdrops@gmail.com"), `${page} no repeated support email`);
  ok(/no real money moves yet/i.test(html), `${page} practice honesty`);
  ok(html.includes("manifest.webmanifest"), `${page} manifest`);
}
ok(read("public/privacy.html").includes("does not collect"), "privacy no key collection");
ok(read("public/about.html").includes("Our solution:"), "about why: solution stated");
ok(!read("public/contact.html").includes("About, Contact and Support — difference"), "difference section removed");
for (const page of ["index", "privacy", "terms", "disclaimer", "about", "contact", "support"]) ok(!/plain english|simple english/i.test(read(`public/${page}.html`)), `${page} no plain-English label`);
ok(read("public/support.html").includes("Add to Home Screen"), "support install help");
assert.equal(installState({ standalone: true }).show, false); n++;
assert.equal(installState({ dismissed: true }).show, false); n++;
assert.equal(installState({ hasPrompt: true }).mode, "prompt"); n++;
assert.equal(installState({ ios: true }).mode, "ios"); n++;
ok(isIosDevice({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)" }), "ios detect");
const main = read("src/main.js");
for (const s of ["beforeinstallprompt", "registerServiceWorker", "PWA_DISMISSED_KEY", "#send", "#receive"]) ok(main.includes(s), `main ${s}`);
console.log(`pwa/legal: ${n} checks passed`);
