import assert from "node:assert";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
require("../public/chatbot.js");
const bot = globalThis.VeilPayChatbot;
let n=0; const ok=(c,m)=>{assert.ok(c,m);n++;};
const cases=[
 ["How do I receive a payment?","receive"],["How do I send money?","send"],
 ["One-time or reusable?","modes"],["Is real money moving?","real-money"],
 ["Why do sender and receiver not sync?","no-sync"],["Is the QR code private?","link-qr"],
 ["Can I verify the receipt?","receipt"],["I lost my backup password","backup"],
 ["Can I withdraw part?","withdraw"],["What are the fees?","fees"],
 ["Who can see the amount?","privacy"],["I need a live agent","live-agent"]];
for(const [q,id] of cases) ok(bot.answerQuestion(q).id===id,`${q} -> ${id}`);

for(const q of ["Can you help me generate private key?","How do I create a private key?","Make me a keyring","Generate a receiving address","Create address"]){
 const a=bot.answerQuestion(q);
 ok(a.id==="create-private-key"&&a.text.startsWith("No, I can't generate a private key for you, but I can guide you on how to generate one yourself.")&&a.text.includes("Open Receive")&&a.text.includes("One-time")&&a.text.includes("Reusable")&&a.text.includes("Create private key + receiving address")&&a.text.includes("Never share"),`${q} steps`);
 ok(a.action&&a.action.label==="Open Receive"&&a.action.href==="./index.html#receive",`${q} action`);
}
ok(bot.answerQuestion("What is a private key?").id==="private-key","definition still secrecy intent");
const launch=bot.answerQuestion("When are you officially launching the app?");
ok(launch.id==="launch"&&launch.text.includes("no official launch date")&&launch.text.includes("Heliax"),"launch question answered honestly, not greeting");
ok(bot.answerQuestion("hello").id==="greeting","pure greeting still greets");
ok(bot.answerQuestion("hi, when is the release date?").id==="launch","greeting plus question answers question");
const complaint=bot.answerQuestion("You didn't answer my question",{previousQuestion:"When are you officially launching the app?"});
ok(complaint.id==="complaint-retry"&&complaint.text.includes("You are right, sorry")&&complaint.text.includes("no official launch date"),"complaint acknowledges and retries previous question");
const complaintUnknown=bot.answerQuestion("You didn't answer my question",{previousQuestion:"Can VeilPay book a flight to Mars?"});
ok(complaintUnknown.handoff&&complaintUnknown.retriedQuestion.includes("Mars"),"complaint unknown hands off previous question");
ok(bot.answerQuestion("You didn't answer my question").id==="complaint-no-context","complaint without context asks repeat");
const unknown=bot.answerQuestion("Can VeilPay book a flight to Mars?");
ok(unknown.id==="unknown"&&unknown.handoff,"unknown hands off");
ok(bot.mailtoFor("help me").startsWith("mailto:tobexcryptoairdrops@gmail.com"),"support mailto");
ok(decodeURIComponent(bot.mailtoFor("help me")).includes("help me"),"question in handoff");
const secret="my private key is 0x"+"a".repeat(64);
const warned=bot.answerQuestion(secret);
ok(warned.secret&&warned.text.includes("never send"),"secret warning");
ok(!decodeURIComponent(bot.mailtoFor(secret)).includes("a".repeat(64)),"secret removed from handoff");
ok(bot.QUICK_QUESTIONS.length>=5,"quick questions");
const src=fs.readFileSync(new URL("../public/chatbot.js",import.meta.url),"utf8");
for(const needle of ["min-height:0","flex:0 0 auto","launcher.hidden = true","launcher.style.display = \"none\"","body.vp-chat-open .vp-chat-launcher","vp-chat-action","Open Receive","calc(84px + env(safe-area-inset-bottom))","Chat us","Mate is typing","aria-expanded","aria-live","Email live agent","calc(78px + env(safe-area-inset-bottom))",'icon("help")','icon("send")','icon("envelope")'])
 ok(src.includes(needle),`chat UI ${needle}`);
ok(!/api[_-]?key|openai|anthropic/i.test(src),"no external AI key/service");
for(const f of ["index.html","about.html","contact.html","support.html","privacy.html","terms.html","disclaimer.html"]){
 const html=fs.readFileSync(new URL(`../public/${f}`,import.meta.url),"utf8");
 ok(html.includes('src="./chatbot.js?v=9"'),`chatbot on ${f}`);
}
const sw=fs.readFileSync(new URL("../public/sw.js",import.meta.url),"utf8");
ok(sw.includes("veilpay-v10")&&sw.includes('"./chatbot.js?v=9"')&&sw.includes('url.pathname.endsWith("/chatbot.js")'),"chatbot cached v9");
console.log(`chatbot: ${n} checks passed`);
