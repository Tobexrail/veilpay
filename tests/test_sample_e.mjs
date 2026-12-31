import { readFileSync } from "node:fs";
const html = readFileSync("public/index.html", "utf8");
let n = 0;
const ok = (c, m) => { if (!c) throw new Error(m); n++; };
// D2 hero equal sender
for (const s of ['id="hero-seg"','id="seg-receive"','id="seg-send"','Receive · Create link','Send · Pay a link','id="hero-keypad"','data-hero-coin="USDT"','id="hero-create-link"','id="hero-open-link"','id="hero-manual-send"','steps-rail','Treat it like cash','Sender and receiver do not sync yet'])
  ok(html.includes(s), `hero ${s}`);
// D1 balance + D3 statement
for (const s of ['balance-card','id="eye-btn"','Private balance · practice','id="act-practice-btn"','id="act-real-btn"','Activity statement','No real activity yet','Nothing here is faked','PRACTICE'])
  ok(html.includes(s), `sample-e ${s}`);
// exact logo + real controls preserved
for (const s of ['M10 10l22 44L54 10H43L32 33 21 10z','id="go-send"','id="go-receive"','id="create-keyring"','id="make-invoice"','id="sender-simulate"','id="withdraw"','id="notif-open"','id="faq-open"','id="tutorial-open"'])
  ok(html.includes(s), `preserved ${s}`);
ok(!/Sample E preview/.test(html), "no preview tag live");
console.log(`sample-e ${n} checks passed`);

// Home amount starts at 0 (Tobex): no clearing a default before typing.
ok(html.includes('<span id="hero-amount-num">0</span>'), "hero amount display starts at 0");
ok(html.includes('var amount = "0"'), "hero amount state starts at 0");
ok(!html.includes('id="hero-amount-num">250'), "no 250 hero default");
ok(html.includes('id="hero-amount-error"'), "hero amount validation message present");
ok(html.includes('Enter an amount above 0'), "hero amount >0 validation copy");
ok(html.includes('if (!(amt > 0))'), "hero create link blocks zero amount");
ok(html.includes('<input id="amount" type="number" min="0" step="any" placeholder="0"'), "receive amount blank with 0 placeholder");
console.log(`sample-e amount-default ${n} checks passed`);
