# VeilPay Heliax Integration Checklist

Created 31 Dec 2026 after Tobex explicit concern: demo/practice wording must be changed back everywhere after Heliax credentials land, integration is tested, and real transaction proof exists.

## Trigger
- Heliax backend, indexer and Envio credentials received.
- Real shielded mint/private transfer/burn integrated.
- Tests pass and at least one real transaction proof is verified with explorer or official proof route. No fake hash.

## Must update everywhere
1. App UI: remove practice/demo/simulation wording from money path.
2. Sender flow: remove no-sync warning only if sender/receiver truly sync.
3. Receiver flow: confirm received and withdraw reflect real state.
4. Receipt: rename signed practice receipt to signed proof receipt; only claim auditor/tax-ready if signed, verifiable and tied to real transaction proof.
5. Payment link: keep cash warning if anyone with full link can still see amount/note.
6. README/GitHub: real vs simulated table updated, architecture, SDK/backend calls, transaction proof link, setup, tests.
7. Demo video/YouTube: Tobex decision 31 Dec 2026 — do NOT upload a YouTube demo now. Publish one single final YouTube video only after Heliax integration is tested, reflecting the true state of the app; update/replace the site-hosted demo and description in the same change.
8. X post/HackQuest submission: update claims before posting/submitting.
9. Footer/legal/FAQ/tutorial/support/about: remove outdated practice/no-real-money wording where no longer true.
10. Notifications/receipts/proof files: update wording and evidence.

## Verification before claiming real
- Generate Pay Address.
- Create payment link/QR.
- Open as sender in fresh tab.
- Send real private payment.
- Receiver sees synced received state.
- Receiver withdraws to external/custodial wallet.
- Receipt verifies and links to real proof.
- Screenshot desktop and mobile.
- Update repo and live site same turn.

Linked from: README.md (judge quick path + blocker), HACKQUEST-SUBMISSION.md (checklist), X-POST-DRAFT.md (before posting).
