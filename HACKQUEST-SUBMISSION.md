# VeilPay — HackQuest submission draft + checklist

Hackathon: BNB Chain Privacy Hackathon (HackQuest)
Track: AnomaPay — "Onchain Privacy Made Easy" ($10,000)
Deadline: 16 Jan 2027 00:59 WAT · target submit 15 Jan 2027 evening WAT
**Final submission only on Tobex's explicit approval.**

## Fields draft (paste-ready, adjust to the live form)

**Project name:** VeilPay

**Tagline:** Pay anyone on BNB Chain — without your amount on public display.

**Live website:** https://veilpay.pages.dev

**Codebase:** https://github.com/Tobexrail/veilpay (public; README has architecture, exact SDK calls, screenshots, setup, tests and proof)

**X post:** ⏳ Not posted. Draft prepared in X-POST-DRAFT.md; post only on Tobex approval, close to submission, after same-day Heliax status check

**Video pitch:** Site-hosted demo: https://veilpay.pages.dev/veilpay-demo.mp4 · YouTube deliberately held — single final video only after Heliax integration is tested (Tobex decision, 31 Dec 2026), so there are not two conflicting videos. Script: VIDEO-PITCH.md

**Description:**
VeilPay turns AnomaPay shielded payments into a simple invoice link,
with one twist most privacy apps miss: you choose how your address
lives. One-time mode creates a fresh real AnomaPay keyring + Pay
Address for a single payment, then retires it forever — no address
reuse, no history-copy mistakes, no malware-swapped address from an
old chat. Persistent mode gives one stable Pay Address, like a
business account number, with an encrypted backup/restore of the real
SDK keyring (PBKDF2-SHA256 + AES-GCM-256, WebCrypto). Invoice links
carry a public SHA-256 commitment hiding parties and amount; Pay
Address checksum validation rejects a single changed character; a
who-sees-what table and a signed practice receipt give privacy with
accountability — the public verifies the rules, you control the
details. Local proof: 28 passed, 0 failed (`node proof/verify-local.mjs`);
full `npm test` suite passes (see README test table).

**AnomaPay integration:** Real `@anomaorg/anoma-app-sdk@2.0.1` in the
browser (WASM): `initSdk`, `createUserKeyring`,
`getPayAddressFromKeyring`, `isValidPayAddress`,
`toUserKeyringJson`/`fromUserKeyringJson` for encrypted backup/restore
(restore verified to reproduce the identical 184-char Pay Address).

**Honest status (include in submission):** The shielded mint →
transfer → burn step is a clearly labelled simulation because a full
AnomaPay app needs Heliax backend, indexer and Envio credentials (per
docs.anoma.net), and our credential request is in progress through
the BNB Hackathon organisers. No funds move in the demo and no
transaction hash is faked. When credentials land, the simulated step
wires to the real shielded flow without changing the UX.

## Checklist
- [ ] Verify judging weights + payout/KYC/Nigeria terms in logged-in
      HackQuest (cloud 2 residential only)
- [ ] Heliax credentials landed? If yes: follow HELIAX-INTEGRATION-CHECKLIST.md exactly — wire real transfer, retest, replace every practice/demo claim in app, README/GitHub, video/YouTube, X draft and this submission before submitting
- [x] GitHub repo public + URL read back: https://github.com/Tobexrail/veilpay
- [ ] X post live + URL saved (Tobex approval first)
- [ ] Final video: site-hosted demo plays; YouTube held until Heliax tested, then one final video only (Tobex approval first)
- [ ] Live app final check on phone: both modes, reset, retire hidden
      in Persistent mode
- [ ] Tobex explicit final-submission approval
- [ ] Submit, screenshot confirmation, update Contest Tracker same turn
