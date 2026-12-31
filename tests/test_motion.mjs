import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DURATIONS, EASING_CSS, EASING_POINTS, easingValue, prefersReducedMotion } from "../src/motion-system.js";

let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks += 1; };

ok(EASING_CSS.out === "cubic-bezier(0.22,1,0.36,1)", "entrance easing token");
ok(EASING_CSS.spring === "cubic-bezier(0.34,1.35,0.64,1)", "capped spring token");
ok(EASING_POINTS.out.length === 4, "bezier points");
ok(easingValue("out", 0) === 0, "easing starts at zero");
ok(easingValue("out", 1) === 1, "easing ends at one");
ok(easingValue("out", -1) === 0, "easing clamps low input");
ok(easingValue("out", 2) === 1, "easing clamps high input");
ok(easingValue("out", 0.5) > 0.8, "entrance easing acknowledges quickly then settles");
ok(DURATIONS.press === 90 && DURATIONS.view === 320 && DURATIONS.digit === 520, "fine-tuned durations");
ok(prefersReducedMotion({ matchMedia: () => ({ matches: true }) }), "reduced motion detected");
ok(!prefersReducedMotion({ matchMedia: () => ({ matches: false }) }), "normal motion detected");

const css = readFileSync(new URL("../public/motion.css", import.meta.url), "utf8");
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
const index = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const sw = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
const doc = readFileSync(new URL("../MOTION-LIBRARIES.md", import.meta.url), "utf8");

for (const token of ["--ease-out:cubic-bezier(.22,1,.36,1)", "--dur-digit:520ms", ".vp-roll-digit", ".vp-copy-success", ".vp-button-busy", "@media(prefers-reduced-motion:reduce)"]) {
  ok(css.includes(token), `motion CSS includes ${token}`);
}
ok(!/backdrop-filter|glass|linear-gradient|radial-gradient/i.test(css), "no glass or gradient decoration in motion CSS");
ok(main.includes('from "./motion-system.js"'), "main imports motion system");
ok(main.includes("rollNumber(badge"), "badge digit roll wired");
ok(main.includes("rollNumber($(\"sender-amount\")"), "sender amount digit roll wired");
ok(main.includes("flashCopy($(\"copy-link\"))"), "copy feedback wired");
ok(main.includes("withButtonBusy($(\"make-invoice\")"), "loading button wired");
ok(index.includes('./motion.css'), "index links motion CSS");
ok(sw.includes('veilpay-v10') && sw.includes('./motion.css'), "service worker caches motion CSS");
for (const name of ["affectUI", "NumberFlow", "Magic UI", "Liquid Glass React", "dnd kit", "Bézier Easing", "Motion", "React Bits", "Animate UI"]) {
  ok(doc.includes(name), `library review covers ${name}`);
}
ok(doc.includes("Commons Clause"), "non-plain-MIT licences documented");
ok(doc.includes("No code was copied"), "copying boundary documented");

console.log(`motion: ${checks} checks passed`);
