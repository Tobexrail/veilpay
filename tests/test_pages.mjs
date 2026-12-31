import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const between = (a,b)=>html.slice(html.indexOf(a), html.indexOf(b));
// Home: Sample E segmented hero (equal sender/receiver)
for (const n of ['id="home-view"','id="go-send"','icons.svg#vp-send','id="go-receive"','icons.svg#vp-receive','id="seg-send"','id="seg-receive"','id="panel-send"','id="panel-receive"'])
  assert(html.includes(n), `missing home hero: ${n}`);
// Distinct pages
assert(html.includes('id="receiver-view" hidden'), 'receiver page starts hidden');
assert(html.includes('id="sender-view" hidden'), 'sender page starts hidden');
const sender = between('id="sender-view"','id="faq"');
const receiver = between('id="receiver-view"','<footer');
// Sender-only: manual + link entry, check/send/receipt; NO receiver tools
for (const n of ['id="sender-link-input"','id="sender-open-link"','Open payment link','id="sender-manual-to"','id="sender-manual-amount"','id="sender-use-manual"','Use these details','Check address','Send money privately — practice (sender)','Back to home'])
  assert(sender.includes(n), `sender page missing: ${n}`);
// Practice receipt labels (index.html rename is Part A; src renames live).
for (const re of [/Create sender (signed )?(signed )?(proof|practice) receipt/, /Copy (signed )?(proof|practice) receipt/, /Share (signed )?(proof|practice) receipt/])
  assert(re.test(sender), `sender page missing: ${re}`);
for (const banned of ['Create private key','Download password-locked backup','Bring back from backup','Create payment request link','Copy payment request link','Confirm I received it','Withdraw to external wallet / custodial wallet','Close this one-time address','Create receiver confirmation'])
  assert(!sender.includes(banned), `receiver tool leaked into sender page: ${banned}`);
// Receiver-only: mode/create/backup/request/confirm/take-out/confirmation receipt; NO sender send button
for (const n of ['Receive money privately','Create private key + receiving address','Download password-locked backup','Create payment request link','Practice: payment has arrived','Confirm I received it','Withdraw to external wallet / custodial wallet','Back to home'])
  assert(receiver.includes(n), `receiver page missing: ${n}`);
for (const re of [/Create receiver confirmation (practice )?receipt/, /Copy confirmation (practice )?receipt/, /Share confirmation (practice )?receipt/])
  assert(re.test(receiver), `receiver page missing: ${re}`);
for (const banned of ['Send money privately — practice (sender)','Create sender proof receipt','Create sender practice receipt','sender-manual','sender-link-input'])
  assert(!receiver.includes(banned), `sender tool leaked into receiver page: ${banned}`);
// Receiver receipt only after confirm
assert(receiver.includes('Only available after you tap Confirm I received it'), 'receiver receipt gating explained');
assert(main.includes('$("disclose").disabled = true; // receiver receipt only after Confirm I received it'));
assert(main.includes('$("disclose").disabled = false; // receiver confirmation receipt unlocks only now'));
// Router + payment link goes straight to sender page
for (const n of ['function showView(view)','showView("home")','showView("send")','showView("receive")','"go-send"','"go-receive"','data-go-home','isSenderLink(location.hash)','enterSenderView','sender-open-link','sender-use-manual'])
  assert(main.includes(n), `missing page routing: ${n}`);
// Tutorial/FAQ in header, outside all three pages (accessible everywhere)
assert(html.indexOf('id="tutorial-open"') < html.indexOf('id="home-view"'), 'tutorial button in header');
assert(html.indexOf('id="faq-open"') < html.indexOf('id="home-view"'), 'FAQ button in header');
assert(!html.includes('receiver-only'), 'old receiver-only hiding must be gone');
console.log('distinct Send/Receive pages tests pass');
