# VeilPay — Private payments on BNB Chain, made easy


| Live app | Code | Demo (site-hosted) | Proof |
|---|---|---|---|
| [veilpay.pages.dev](https://veilpay.pages.dev) | [github.com/Tobexrail/veilpay](https://github.com/Tobexrail/veilpay) | [veilpay-demo.mp4](https://veilpay.pages.dev/veilpay-demo.mp4) | [proof/PROOF.md](proof/PROOF.md) |

**Hackathon:** BNB Chain Privacy Hackathon (hosted on HackQuest) — AnomaPay track "Onchain Privacy Made Easy" ($10,000)
**Submission deadline:** 16 Jan 2027 00:59 WAT (15 Jan 2027 23:59 UTC) · target submit 15 Jan 2027 evening WAT, only on Tobex approval
**Judge quick path:** [Architecture](#architecture) · [Exact SDK calls](#exact-anomapay-sdk-calls-used) · [Real vs simulated vs blocked](#real-vs-simulated-vs-blocked) · [Setup](#setup-build-run) · [Tests](#test-results) · [Heliax integration checklist](HELIAX-INTEGRATION-CHECKLIST.md)
**Design system:** [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) · **Motion libraries:** [MOTION-LIBRARIES.md](MOTION-LIBRARIES.md) · **Demo script:** [VIDEO-PITCH.md](VIDEO-PITCH.md)
**Video note:** the site-hosted demo shows the current practice flow. A single final YouTube video is deliberately held until Heliax integration is tested, so there are not two conflicting videos.

![VeilPay Sample E home — mobile](docs/screenshots/sample-e-home-mobile.png)

| Mobile home | Receiver payment link + QR | Sender signed practice receipt |
|---|---|---|
| ![VeilPay Receive balance card](docs/screenshots/sample-e-receive-balance.png) | ![Receiver payment link and QR](docs/screenshots/receive-link-qr.png) | ![VeilPay activity statement](docs/screenshots/sample-e-activity.png) |

Screenshots are from the Sample E combined design deployed live 31 Dec 2026: payment-link keypad hero with equal sender entry, Receive private-balance card, bank-style activity statement. No private key, backup or password is shown.

> Pay anyone on BNB Chain — without your amount on public display.

VeilPay turns AnomaPay private (shielded) payments into a simple payment
request link. The receiver creates a real AnomaPay receiving address
(Pay Address), shares an invoice link, and chooses exactly who can see
the details: the public verifies the rules, you control the details.

**Honest status up front:** the keyring, Pay Address, checksum,
encrypted backup/restore, invoice link, commitment and receipt are
**real and run locally** with the official AnomaPay SDK. The shielded
transfer itself (mint → send → burn) is a **clearly labelled practice
simulation** today because it needs Heliax backend credentials that
have not arrived yet — see [the blocker](#blocker-heliax-credentials-31-dec-2026).
No real money moves yet and **no transaction hash is ever faked**.

## The idea: choose how your address lives

Most privacy apps offer one address you reuse forever. VeilPay offers two:

1. **One-time private payment (default)** — a fresh keyring + Pay Address
   for a single payment, then the address is retired forever and can
   never be reused. No address reuse, no history-copy mistakes, no
   malware-swapped address from an old chat. The keyring lives only in
   the browser tab, so the app warns you to keep the tab open until the
   **full amount is withdrawn**; partial withdrawal is locked off in
   this mode because a remainder in a tab-only keyring could be lost.
2. **Reusable receiving address (Persistent)** — one stable address,
   like a business bank account number, with a password-encrypted
   backup of the real SDK keyring (PBKDF2-SHA256, 210k iterations +
   AES-GCM-256, WebCrypto) that restores to the exact same Pay Address.
   Partial withdrawal is allowed here only. Anyone with the backup file
   **and** password controls the address; a lost password cannot be
   recovered.

Switching modes starts a completely fresh session — every field, result
and status from the previous mode is cleared without a page reload.
SEND and RECEIVE are distinct pages: the sender page can only check an
address, practice-send and share a sender receipt; the receiver page
creates addresses, backups, invoice links, confirms receipt and
withdraws. Opening a `#pay=…` invoice link lands on the locked sender
page ("You are the sender").

Plain words used in the app: sender/receiver, private key (keyring),
receiving address (Pay Address), payment request (invoice), private /
hidden (shielded), put money in (mint) / withdraw (burn), safety check
(checksum), hidden proof code (commitment), one-use spend code
(nullifier), signed practice receipt to share, practice
demo (simulation). Technical terms always appear with their plain
meaning beside them.

## Architecture

```mermaid
flowchart LR
    subgraph Browser["Browser (installable PWA, Cloudflare Pages)"]
        UI["public/index.html<br/>SEND / RECEIVE pages, guide, FAQ, alerts"]
        MAIN["src/main.js<br/>screen wiring"]
        SDK["@anomaorg/anoma-app-sdk 2.0.1<br/>(WASM, runs locally)"]
        MOD["src modules<br/>backup · intent · modes · receipt<br/>withdraw · reset · sender · notifications"]
        UI --> MAIN
        MAIN --> SDK
        MAIN --> MOD
    end
    LINK["Invoice link<br/>#pay=… (base64url intent)"]
    BACKUP["Encrypted backup file<br/>PBKDF2 + AES-GCM"]
    subgraph Blocked["Blocked — awaiting Heliax credentials"]
        BE["AnomaPay backend / indexer<br/>/ Envio endpoint"]
        CHAIN["BNB Chain shielded pool<br/>mint → send → burn"]
        BE --> CHAIN
    end
    MAIN -. "creates / opens" .-> LINK
    MOD -. "export / restore" .-> BACKUP
    MAIN -. "practice simulation today;<br/>real transfer wires here" .-> BE
```

```
┌──────────────────────── Browser (PWA) ────────────────────────┐
│  index.html ──► src/main.js ──► @anomaorg/anoma-app-sdk (WASM) │
│                     │            keyring · Pay Address ·       │
│                     │            checksum · keyring JSON       │
│                     └──► src/*.js  backup · intent · modes ·   │
│                                    receipt · withdraw · reset  │
└──────────┬──────────────────────────────┬─────────────────────┘
     #pay= invoice link          encrypted backup file
           │                              (password-locked)
           ▼
   sender page (locked)        restore → same Pay Address

   Shielded mint → send → burn:  PRACTICE SIMULATION today.
   Real path needs Heliax backend/indexer/Envio credentials (below).
```

There is no VeilPay server and no account system. The private key
(keyring) is generated in the browser, never sent anywhere, and only
ever leaves the device inside the user's own password-encrypted backup.

## Motion system

VeilPay reviewed nine UI animation libraries and deliberately kept the
runtime small. Actual installed packages are `motion/mini` from
`motion@15.0.4` (MIT) and `bezier-easing@3.2.0` (MIT). NumberFlow-style
digit rolling, Magic UI-style copy/progress feedback, Animate UI-style
toggle/disclosure/loading states, affectUI-style stagger and a restrained
React Bits-style hero word reveal are native vanilla implementations; their
React components are not installed or copied. Liquid Glass, drag-and-drop,
animated backgrounds and React/Tailwind component stacks were rejected for
this fintech PWA. Full selection, licence notes, easing curves and durations
are in [MOTION-LIBRARIES.md](MOTION-LIBRARIES.md). Reduced-motion users keep
the same final states without transforms, rolling or stagger.

## Exact AnomaPay SDK calls used

All from `@anomaorg/anoma-app-sdk@2.0.1`, imported once in
`src/main.js` (line 12) and called only there — no other file touches
the SDK, and no SDK function is called that is not listed here:

| Call | Where | Purpose |
|---|---|---|
| `initSdk()` | `src/main.js` on load | Initialise the SDK WASM bindings |
| `createUserKeyring()` | "Make a fresh private key + receiving address" | Create a real user keyring locally |
| `getPayAddressFromKeyring(keyring)` | after create / restore | Derive the 184-character Pay Address |
| `isValidPayAddress(address)` | address check, invoice creation, sender page | Checksum validation; one changed character fails |
| `toUserKeyringJson(keyring)` | reusable-mode backup export | Serialise the real keyring into the encrypted backup payload |
| `fromUserKeyringJson(json)` | backup restore | Rebuild the keyring; restore is rejected unless it reproduces the exact same Pay Address |

Not called yet (blocked, below): any backend/indexer client, shielded
mint/transfer/burn builders, balance or resource queries. The Python
model in `veilpay.py` (commitments, nullifiers, change notes,
double-spend/overspend rejection) is a local teaching model of the
shielded pool, not chain code.

## Chat us support

Every VeilPay screen has a fixed **Chat us** button. Mate support answers in seconds from a local VeilPay FAQ knowledge engine covering Send, Receive, one-time/reusable modes, payment links and QR codes, signed practice receipts, backup, withdrawal, no-sync and Heliax practice status. It uses no external AI service or API key and sends nothing from the browser. Unknown questions offer a live-agent email handoff with the question prefilled for review. The bot warns users never to send a private key, seed phrase, backup file or password, and removes likely secrets from the handoff.

## Real vs simulated vs blocked

| Capability | Status | Evidence |
|---|---|---|
| Keyring creation, Pay Address derivation | ✅ Real (SDK, local) | `proof/verify-local.mjs` checks 1 |
| Pay Address checksum validation | ✅ Real (SDK, local) | proof checks 2; tamper fails |
| Encrypted backup + restore to same address | ✅ Real (WebCrypto + SDK JSON) | proof checks 3; wrong password rejected |
| Invoice intent validation, SHA-256 commitment, AES-GCM-locked `#pay=` link | ✅ Real (local) | proof checks 4; locked payload is not plain text (anyone with the full link can open it) |
| Signed practice receipt (copy/share, verify) | ✅ Real signature; marked practice, not official proof | proof checks 5; tampered amount fails verification; never contains key/backup/password |
| One-time retire + reusable partial-withdrawal rules | ✅ Real logic | proof checks 6; `src/modes.js`, `src/withdraw.js` |
| Shielded mint → private send → burn/withdraw | 🟡 Practice simulation, labelled in UI | "PRACTICE (SIMULATION) — no real money moves, no transaction hash" |
| Confirm-received / shielded balance | 🟡 Practice state in the tab only | marked "(practice)"; pages do not sync |
| Real transfer, balances, indexer sync | ⛔ Blocked on Heliax credentials | blocker section below |
| Transaction hash | ⛔ Does not exist yet — never faked | nothing in the app or proof prints one |

## Blocker: Heliax credentials (31 Dec 2026)

A full AnomaPay app needs backend, indexer and Envio endpoint
credentials, which the Anoma docs say to request from Heliax.
**Status at 31 Dec 2026:** credentials were requested through the BNB
Hackathon organisers; in the BNB Hack Telegram, Gwen pinged the Anoma
team on **30 Dec 2026** and we are awaiting their reply. A daily check
runs until the credentials land, are refused, or the deadline forces a
simulation-only submission.

Until they arrive: no real money moves, confirm-received is practice
state, and you must not send real money to a VeilPay Pay Address. The
moment credentials arrive, the simulated step wires to the real
shielded mint → send → burn calls; the screens around it do not change,
and this README, the proof and the video script get updated in the
same change, following [HELIAX-INTEGRATION-CHECKLIST.md](HELIAX-INTEGRATION-CHECKLIST.md).

## Setup, build, run

Requirements: Node.js ≥ 22 (SDK requirement), Python 3 for the static
server and the pool-model tests.

```sh
npm install        # installs @anomaorg/anoma-app-sdk + esbuild
npm run build      # esbuild bundle: src/main.js -> public/app.js (+ WASM)
npm run serve      # python3 -m http.server --directory public
                   # then open http://localhost:8000
npm test           # Node suites in tests/ + Python unittest discovery
node proof/verify-local.mjs   # 28-check offline proof (see proof/PROOF.md)
```

Deploy (maintainer only, after approval): Cloudflare Pages project
`veilpay` — `npx wrangler pages deploy public --project-name=veilpay`.

## Test results

> Re-run on the current tree, 31 Dec 2026: `npm test` passed and `node proof/verify-local.mjs` returned 28 passed, 0 failed.

| Suite | Command | Result | Date |
|---|---|---|---|
| Local proof (SDK/backup/intent/receipt/rules) | `node proof/verify-local.mjs` | ✅ 28 passed, 0 failed | 31 Dec 2026 |
| Node suites (`tests/*.mjs`) | `npm test` | Pass (icons 154, theme/footer 136, mode 25, pwa/legal 69, brand 42, notifications 83, qr/link/receipt 119, plus pages/tutorial/intent/backup/reset/retire/withdraw) | 31 Dec 2026 |
| Python shielded-pool model (`tests/test_veilpay.py`) | `python3 -m unittest discover -s tests` | 7 passed | 31 Dec 2026 |
| Browser check (desktop/tablet/mobile, light/dark) | headless Chromium screenshots + click flow | Pass, no overflow at 1280/980/768/390 | 31 Dec 2026 |

## Project layout

- `public/index.html` — the app (SEND/RECEIVE pages, guide, FAQ, alerts; light/dark)
- `public/manifest.webmanifest`, `public/sw.js`, `public/icons/` — installable PWA
- `public/about|contact|support|privacy|terms|disclaimer.html` — legal/info pages
- `src/main.js` — screen wiring + the six SDK calls listed above
- `src/backup.js` — encrypted backup/restore (PBKDF2-SHA256 + AES-GCM-256)
- `src/intent.js` · `src/sender.js` — invoice intent + sender-link validation
- `src/modes.js` · `src/withdraw.js` · `src/reset.js` — lifecycle, withdrawal, session-reset rules
- `src/receipt.js` — signed practice receipt create/verify/copy/share
- `src/payment-link.js` — AES-GCM-locked `#pay=` invoice link encode/decode
- `src/notifications.js` · `src/tutorial.js` · `src/pwa.js` · `src/icons.js` — alerts, guide, install prompt, icons
- `veilpay.py` — shielded-pool teaching model (commitments/nullifiers)
- `proof/` — reproducible offline proof script + [PROOF.md](proof/PROOF.md)
- `tests/` — Node + Python suites
- `DESIGN-SYSTEM.md` — palette, type, spacing, radius, principles
- `VIDEO-PITCH.md` — demo script/shot list (simulation honestly marked; final YouTube held until Heliax tested)
- `HELIAX-INTEGRATION-CHECKLIST.md` — binding checklist to replace every practice/demo claim after Heliax integration is tested
- `docs/screenshots/` — judge screenshots linked at the top of this README

Support: [veilpay.pages.dev/support](https://veilpay.pages.dev/support.html) · Contact: [veilpay.pages.dev/contact](https://veilpay.pages.dev/contact.html) — support never asks for your private key, backup file or password. © 2026 VeilPay.

## Licence

MIT — see [LICENSE](LICENSE). Author: Tobexrail.