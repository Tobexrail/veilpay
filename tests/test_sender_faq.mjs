import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { isSenderLink, shortPayAddress, senderSummary, validateSenderIntent } from '../src/sender.js';
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
// FAQ standalone: own button/panel/close buttons, outside tutorial section
for (const needle of ['id="faq-open"','aria-controls="faq"','id="faq" hidden','data-close-faq','Close FAQ','Close FAQ — back to the app','Short answers for first-time users'])
  assert(html.includes(needle), `missing standalone FAQ: ${needle}`);
assert.equal((html.match(/data-close-faq/g)||[]).length, 2, 'FAQ needs top + bottom close buttons');
const tutStart = html.indexOf('id="tutorial"'), tutEnd = html.indexOf('id="sender-view"'), faqStart = html.indexOf('id="faq"');
assert(tutStart < tutEnd && tutEnd < faqStart, 'FAQ panel must be after/outside tutorial panel');
assert(!html.slice(tutStart, tutEnd).includes('Frequently asked questions (FAQ)'), 'FAQ must not be embedded in tutorial');
assert.equal((html.match(/<details><summary>/g)||[]).length, 12, 'FAQ trimmed to 12 real questions');
// Independent open/close wiring
for (const needle of ['let faqOpen = false','setFaqOpen','data-close-faq','let tutorialOpen = false','setTutorialOpen'])
  assert(main.includes(needle), `missing independent panel wiring: ${needle}`);
// Sender view markup
for (const needle of ['id="sender-view" hidden','You are the sender','Amount to send','Receiver’s receiving address (short)','Note','id="sender-receiver-full" rows="3" readonly','id="sender-validate"','id="sender-simulate"','Send money privately — practice (sender)','id="sender-disclose"','Back to home','You will not see receiver tools here','does not update the receiver’s page automatically'])
  assert(html.includes(needle), `missing sender view: ${needle}`);
for (const needle of ['isSenderLink(location.hash)','enterSenderView','exitSenderView','goHome','hashchange','senderOnly: true','readOnly = true'])
  assert(main.includes(needle), `missing sender logic: ${needle}`);
// Pure sender helpers
assert(/Create sender (signed )?(proof|practice) receipt/.test(html), 'sender practice receipt button');
assert.equal(isSenderLink('#pay=abc_DEF-123'), true);
assert.equal(isSenderLink('#pay=abc_DEF-123&k=xyz_ABC-789'), true, 'locked link with key param');
assert.equal(isSenderLink('#pay='), false);
assert.equal(isSenderLink('#tutorial'), false);
assert.equal(isSenderLink(''), false);
const addr = '3ppxAkZJgKAMcVGv6zCUeY9pqmWqBZoi3i61ZnqeUuAXa8QDVtdX1iRQjQ93j';
assert.equal(shortPayAddress(addr), '3ppxAkZJgKAM…X1iRQjQ93j');
assert(shortPayAddress(addr).includes('…') && shortPayAddress(addr).length < addr.length);
const intent = { to: addr, amount: '100', token: 'USDT', note: 'Test payment' };
assert.deepEqual(validateSenderIntent(intent), []);
assert(validateSenderIntent({ ...intent, amount: '0' }).length);
assert(validateSenderIntent({ ...intent, token: 'DOGE' }).length);
assert(validateSenderIntent(null).length);
const sum = senderSummary(intent);
assert.equal(sum.amount, '100'); assert.equal(sum.token, 'USDT'); assert.equal(sum.note, 'Test payment');
assert.equal(sum.receiverFull, addr); assert.equal(sum.locked, true);
assert(sum.receiverShort.length < addr.length);
console.log('sender + standalone FAQ tests pass');
