import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { TUTORIAL_TABS, selectTutorialTab, tutorialTabState, nextTutorialOpen } from '../src/tutorial.js';
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
for (const needle of [
  'How VeilPay works · Tutorial','id="tutorial"','id="tutorial-open"','aria-controls="tutorial"',
  // Role segmentation: receiver, sender, shared basics — jump straight to your role
  'I’m the Receiver','I’m the Sender','Basics &amp; safety',
  'data-tut-tab="receiver"','data-tut-tab="sender"','data-tut-tab="basics"',
  'id="tut-panel-receiver"','id="tut-panel-sender"','id="tut-panel-basics"',
  'Receiver guide — receiving money privately','Sender guide — sending money privately',
  'You only need to read your own segment',
  // Close buttons: top and bottom of the panel
  'Close tutorial','Close tutorial — back to the app',
  'One-time private payment','Reusable (Persistent)',
  'Check address','checksum','Download password-locked backup','Bring back from backup',
  'practice demo (simulation)','never fakes a transaction receipt number (transaction hash)','Who sees what?',
  'Creates your hidden private key (keyring)','Ends a one-time address after you confirm receipt',
  'Safety warnings','Withdraw to external wallet / custodial wallet (burn)',
  'Your external wallet / custodial wallet address on BNB Chain (receiver)','closes forever automatically (retires)','reusable receiving address (Persistent) stays active',
  'Sender sends privately','Receiver withdraws the chosen private amount','partial withdrawal','full amount must be withdrawn','id="withdraw-amount"','Private balance (practice)'
]) assert(html.includes(needle), `missing tutorial content: ${needle}`);
assert((html.match(/class="hint"/g)||[]).length >= 13, 'one-line hints missing');
// Sender/receiver only, technical words explained simply first
assert(!/\b(payer|payee)\b/i.test(html), 'payer/payee must be replaced by sender/receiver');
for (const needle of ['What the words mean','Sender / Receiver','Private key (keyring)','Receiving address (Pay Address)',
 'Payment request (invoice)','Private / hidden (shielded)','Put money in (mint)','Withdraw (burn)',
 'Safety check (checksum)','Hidden proof code (commitment)','One-use spend code (nullifier)',
 'Signed practice receipt to share (selective disclosure)','Reusable address (Persistent)','Close forever (retire)',
 'Practice demo (simulation)','Password-locked backup (encrypted backup)','Coin type (token)',
 'Create private key + receiving address','Send money privately — practice (sender)',
 'Confirm I received it (receiver, practice)'])
  assert(html.includes(needle), `missing glossary content: ${needle}`);
// Tobex tutorial tweaks: key-point headings, removed sender paragraph, simple FAQ
for (const needle of ['Key points for receiver','Key points for sender','Frequently asked questions (FAQ)',
 'What is VeilPay?','Is real money moving in VeilPay right now?','Why is sending still a practice demo?',
 'What is the difference between One-time and Reusable address?','Is the payment request link private?',
 'What happens if I close or refresh the page in One-time choice?','What if I lose my reusable-address backup or password?',
 'Can I withdraw only part of the money?','Who can see the amount, note and who paid whom?',
 'private access details (backend credentials) from Heliax','Fees, final coin list and real payment timing are not confirmed yet'])
  assert(html.includes(needle), `missing FAQ/tutorial tweak: ${needle}`);
assert(!html.includes('Receiver buttons, in one line each'), 'old receiver heading must be gone');
assert(!html.includes('Sender buttons, in one line each'), 'old sender heading must be gone');
assert(!html.includes('You can ignore section 1'), 'removed sender paragraph must be gone');
assert.equal((html.match(/<details><summary>/g)||[]).length, 12, 'FAQ trimmed to 12 real questions');
// Exactly two close buttons inside the panel (top + bottom), panel starts hidden
assert.equal((html.match(/data-close-tutorial/g)||[]).length, 2, 'need top + bottom close buttons');
assert(html.includes('id="tutorial" hidden'), 'tutorial panel must start closed');
assert(!html.includes('<details class="tutorial"'), 'old details tutorial must be gone');
// Receiver panel visible by default, sender + basics hidden until chosen
assert(html.includes('id="tut-panel-receiver" role="tabpanel" aria-labelledby="tut-tab-receiver">'), 'receiver panel default visible');
assert(html.includes('id="tut-panel-sender" role="tabpanel" aria-labelledby="tut-tab-sender" hidden'), 'sender panel starts hidden');
assert(html.includes('id="tut-panel-basics" role="tabpanel" aria-labelledby="tut-tab-basics" hidden'), 'basics panel starts hidden');
// Tab logic: one selected, one visible, unknown falls back to receiver
assert.deepEqual(TUTORIAL_TABS, ['receiver','sender','basics']);
assert.equal(selectTutorialTab('sender'), 'sender');
assert.equal(selectTutorialTab('nonsense'), 'receiver');
for (const tab of TUTORIAL_TABS) {
  const s = tutorialTabState(tab);
  assert.equal(s.filter(x => x.selected).length, 1, `${tab}: one selected`);
  assert.equal(s.filter(x => !x.panelHidden).length, 1, `${tab}: one panel visible`);
  assert.equal(s.find(x => x.selected).name, tab);
  assert.equal(s.find(x => !x.panelHidden).name, tab);
}
// Open/close logic
assert.equal(nextTutorialOpen(false, 'open'), true);
assert.equal(nextTutorialOpen(true, 'close'), false);
assert.equal(nextTutorialOpen(false, 'toggle'), true);
assert.equal(nextTutorialOpen(true, 'toggle'), false);
assert.equal(nextTutorialOpen(true, 'bogus'), true);
console.log('tutorial tests pass');

// FAQ banners: long landscape cards, bold large text, big arrow, generous tap target
for (const needle of ['.faq-panel details{border:1px solid var(--line)','.faq-panel summary{list-style:none;display:flex','min-height:56px','font-size:16.5px;font-weight:720','.faq-chevron','details[open] summary .faq-chevron{transform:rotate(180deg)}'])
  assert(html.includes(needle), `missing FAQ banner style: ${needle}`);
assert(!/plain english|simple english/i.test(html), 'no plain-English label in app');

// Tutorial spacing: sender/receiver points are separate neat blocks, evenly
// spaced with clear number badges, readable in light and dark themes.
for (const needle of [
  '.tut-panel ol{counter-reset:tut-step;list-style:none;padding:0;margin:16px 0 0;display:grid;gap:10px}',
  '.tut-panel ol li{counter-increment:tut-step;position:relative;background:var(--surface-2)',
  'border-radius:12px;padding:16px 18px 16px 62px',
  '.tut-panel ol li::before{content:counter(tut-step)',
  'width:32px;height:32px;border-radius:50%',
  '@media(max-width:420px)',
  '.tut-panel ol li{padding-left:56px}'
]) assert(html.includes(needle), `missing tutorial spacing style: ${needle}`);
// Trimmed guide: receiver 6 steps + 3 key points, sender 5 + 2.
const panel = (id) => html.split(`id="${id}"`)[1].split('id="tut-panel-')[0];
const count = (s, tag) => (s.match(new RegExp(`<${tag}>`, 'g')) || []).length;
assert.equal(count(panel('tut-panel-receiver'), 'li'), 9, 'receiver guide points');
assert.equal(count(panel('tut-panel-sender'), 'li'), 7, 'sender guide points');
