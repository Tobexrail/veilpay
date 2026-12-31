import assert from 'node:assert'; import fs from 'node:fs';
const html=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8'); let n=0;
// Professional fintech chrome: top navbar, one-line headline, Send/Receive first.
for(const x of ['brand-mark','Veil<span>Pay</span>','Private payments · BNB Chain','Send and receive <span class="gold">privately</span>','start sending','start receiving','theme-color','prefers-reduced-motion',':focus-visible','overflow-x:hidden','id="hero-seg"','id="hero-keypad"','balance-card','Activity statement','How VeilPay works in three steps','Receiver creates a link','Who sees what','class="topbar"','class="primary-nav"','id="nav-home"','id="nav-send"','id="nav-receive"','id="tutorial-open"','id="faq-open"','id="notif-open"','AnomaPay SDK ready','Loading AnomaPay SDK','sdk-line']){assert(html.includes(x),`missing ${x}`);n++;}
assert(!html.includes('normal wallet'));n++;
// No pastel/gradient/glass/glow/doodle leftovers from earlier designs.
for(const bad of ['gradient','backdrop-filter','vp-rail','pay-visual','vp-showcase','trust-chip','eyebrow','sample3','Preview only','Not live yet','Design sample']){assert(!html.includes(bad),`leftover ${bad}`);n++;}
// Guide and FAQ replace each other; footer shortcuts drive real controls.
for(const x of ['data-open-guide','data-open-faq','data-footer-view','Guide and FAQ replace each other']){assert(html.includes(x),`missing ${x}`);n++;}
console.log(`brand + responsive: ${n} checks passed`);
