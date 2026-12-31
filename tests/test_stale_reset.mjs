import assert from "node:assert";
import { readFileSync } from "node:fs";
import { clearStalePayment, STALE_PAYMENT_IDS, RESET_DEFAULTS } from "../src/reset.js";
const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
function dirty(){const e={};for(const id of STALE_PAYMENT_IDS)e[id]={value:"OLD",textContent:"old green check",disabled:false,hidden:false};e.amount.value="20";return e;}
// one-time close/fresh: everything stale clears, no old green check anywhere
let els=dirty(); clearStalePayment(els);
for(const id of STALE_PAYMENT_IDS){const d=RESET_DEFAULTS[id];
 if("value" in d)assert.equal(els[id].value,d.value,id);
 if("text" in d)assert.equal(els[id].textContent,d.text,id);
 if("text" in d)assert.ok(!String(els[id].textContent).includes("old green check"),id+" old check leaked");}
assert.equal(els["validate-result"].textContent,""); // section 2 checksum mark gone
assert.equal(els["withdraw-validate-result"].textContent,""); // section 3 mark gone
assert.equal(els.amount.value,"50"); assert.equal(els.to.value,"");
// persistent full take-out: address kept, marks/invoice still clear
els=dirty(); els.to.value="KEEP-ME"; clearStalePayment(els,{keepAddress:true});
assert.equal(els.to.value,"KEEP-ME"); assert.equal(els["validate-result"].textContent,"");
assert.equal(els["invoice-link"].value,""); assert.equal(els["sim-result"].textContent,"");
// wiring: retire, fresh create, full take-out, and editing fields clear stale marks
for(const n of ["clearStalePayment","function clearStale(","clearStale(); // fresh key","retireAddress()","keepAddress: true"])
 assert(main.includes(n), "main missing stale wiring: "+n);
assert(main.includes('$("to").addEventListener("input"'), "editing address must clear old check");
// mobile sender optimisation present
for(const n of ["@media(max-width:768px)",".tutorial,.faq-panel{padding:20px 16px",".sender-grid,.sender-summary{grid-template-columns:1fr}","font-size:16px","overflow-x:hidden"])
 assert(html.includes(n), "mobile CSS missing: "+n);
console.log("stale-reset + mobile sender tests pass");
