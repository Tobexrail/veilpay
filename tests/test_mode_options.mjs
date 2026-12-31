import assert from 'node:assert';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
let n = 0;
const has = (x, msg = x) => { assert(html.includes(x), `missing ${msg}`); n++; };

// Each receiver mode is its own large banner/card.
has('class="mode-options" role="radiogroup"');
assert.equal((html.match(/class="mode-option"/g) || []).length, 2, 'two mode banners'); n++;
assert.equal((html.match(/class="mode-check"/g) || []).length, 2, 'two square check boxes'); n++;
assert.equal((html.match(/class="mode-selected"/g) || []).length, 2, 'selected labels'); n++;

// Radio behaviour is preserved: same group, same values, one-time default.
has('<input type="radio" name="mode" value="one-time" checked');
has('<input type="radio" name="mode" value="persistent"');
// Single-source mode state: both banners can never look selected at once.
assert(main.includes('syncModeSelection(r.value); resetAll();'), 'mode change syncs single selection then resets'); n++;
assert(main.includes('enforceSingleMode(radios, chosen)'), 'exactly one radio stays checked'); n++;
assert(!main.includes('input[name="mode"]:checked'), 'mode not read from possibly-double-checked DOM'); n++;

// Bold stylized labels and helpful short descriptions.
for (const x of [
  '<strong>One-time private payment</strong>',
  'Fresh address for one payment, then closed forever.',
  '<strong>Reusable receiving address</strong>',
  'Persistent — backup + bring back. One address you keep using.',
  '.mode-copy strong{font-size:17px;font-weight:780',
]) has(x);

// Square checkmark visual + clear selected/focus states + large tap targets.
for (const x of [
  '.mode-option{position:relative;display:flex;align-items:center;gap:14px;width:100%;min-height:80px',
  '.mode-check{flex:0 0 30px;width:30px;height:30px',
  'border:2px solid var(--line-strong);border-radius:8px',
  '.mode-option:has(input[type="radio"]:checked){background:var(--brand-soft)',
  '.mode-option:has(input[type="radio"]:checked) .mode-check{background:var(--brand)',
  '.mode-option:has(input[type="radio"]:checked) .mode-selected{visibility:visible}',
  '.mode-selected{flex:0 0 auto;margin-left:auto',
  'visibility:hidden}',
  '.mode-option:focus-within{outline:3px solid var(--focus)',
  '@media(max-width:768px)',
]) has(x);

assert(!html.includes('plain English'), 'removed phrase stays removed'); n++;
console.log(`receiver mode options: ${n} checks passed`);
