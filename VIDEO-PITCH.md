# VeilPay — demo video script + shot list (75–90 seconds)

Format: screen recording of https://veilpay.pages.dev (phone portrait
capture placed in a 16:9 frame, or desktop) + voiceover. Total spoken
words ≈ 205 → ~82 seconds at a calm pace. Captions burned in,
word-accurate. **Do not publish without Tobex approval.** Blur any
backup password; use a throwaway test password only; no real funds,
no personal addresses or notifications on screen.

## Honesty rules for this video (non-negotiable)

- The word **"simulation" / "practice"** is spoken out loud AND shown
  on screen at the transfer step — never cut around the app's
  PRACTICE (SIMULATION) banner.
- No transaction hash is shown, because none exists. Do not add a
  fake explorer shot, fake balance, or "sent ✓" overlay.
- Everything claimed as real on camera (keyring, Pay Address,
  checksum, backup/restore, invoice link, receipt) must be the live
  app doing it, in one take per shot — no mock screens.
- End card repeats: "Practice demo today — real transfer pending
  Heliax credentials."

## Script (voiceover) + shots

**0:00–0:09 — Hook**
VO: "Every payment on BNB Chain is public. Amount, sender, receiver,
forever. VeilPay makes it private, and simple."
Shot: home hero, "Pay anyone. Show no one." SEND / RECEIVE rows visible.
On-screen text: `VeilPay · AnomaPay on BNB Chain`

**0:09–0:26 — One-time mode (real SDK)**
VO: "Pick one-time mode, and VeilPay creates a real AnomaPay keyring
and Pay Address right in your browser. One payment, then the address
is retired forever, so there's no old address in your chat history
for malware to swap."
Shot: tap RECEIVE → one-time selected → create → 184-character address
appears with "correct: true". Keep-tab-open warning visible.
On-screen text: `Real SDK keyring · created locally · never sent anywhere`

**0:26–0:42 — Invoice link + checksum (real)**
VO: "Turn it into a simple invoice link. The public commitment hides
who paid whom, and how much. Change one character of the address, and
the checksum rejects it."
Shot: amount 50 USDT, note "Test payment" → create invoice link →
copy. Cut: edit one character → checksum error. Open the link in a
fresh tab → locked sender page, "You are the sender".
On-screen text: `Invoice link · commitment hides amount + parties`

**0:42–0:57 — Reusable mode + encrypted backup (real)**
VO: "Need a stable address, like a business account number? Reusable
mode gives you a password-encrypted backup of the real keyring.
Restore it anywhere, and you get the exact same Pay Address back."
Shot: switch mode (everything visibly clears) → create → download
encrypted backup (password blurred) → restore → same address shown.
On-screen text: `PBKDF2 + AES-GCM backup · restore = same address`

**0:57–1:14 — Honest simulation + accountability**
VO: "The shielded transfer step is labelled practice simulation
today, because full AnomaPay access needs Heliax backend credentials.
Our request is in. We never fake a transaction hash. And with a
selective-disclosure receipt, you choose exactly who sees the
details. Privacy, with accountability."
Shot: sender practice-send → PRACTICE (SIMULATION) banner held on
screen a full 2 seconds → sender receipt with copy/share → who-sees-
what guide.
On-screen text: `SIMULATION — no real money moves yet` (held, not flashed)

**1:14–1:22 — Close**
VO: "VeilPay. Private payments on BNB Chain, made easy. Try the
practice demo at veilpay dot pages dot dev."
Shot: logo + URL end card, hold 3 seconds.
On-screen text: `veilpay.pages.dev · Practice demo today — real transfer pending Heliax credentials`

## Shot list (capture order, one session)

1. Home hero + SEND/RECEIVE rows (light theme; repeat dark if time).
2. RECEIVE → one-time create → address + valid + keep-tab warning.
3. Invoice create (50 USDT) → link → copy.
4. One-character tamper → checksum error.
5. Fresh tab opens `#pay=` link → locked sender page.
6. Mode switch clear → reusable create → backup download → restore → same address.
7. Practice send → SIMULATION banner (hold) → sender receipt copy/share.
8. Who-sees-what guide → end card.

## Recording checklist

- [ ] Fresh browser profile/tab; notifications cleared; no personal data visible
- [ ] Throwaway backup password only; password field blurred in edit
- [ ] SIMULATION banner shot held ≥2s; "simulation" spoken in VO
- [ ] No hash, explorer, balance or "sent" overlay added in edit
- [ ] Captions burned in, exact voiced words; VO audible over music
- [ ] Export H.264 yuv420p + AAC, faststart; verify it plays on phone
- [ ] Tobex approves the final cut before any upload/submission
- [ ] If Heliax credentials land before recording: re-script shots
      7–8 for the real transfer and update README/proof in the same change
