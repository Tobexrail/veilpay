# VeilPay — reproducible local proof

**What this proves:** everything VeilPay claims is real today runs
locally, offline, with the real `@anomaorg/anoma-app-sdk@2.0.1` and the
app's own `src/` modules — keyring, Pay Address, checksum, encrypted
backup/restore, payment intent + commitment + invoice link, receipt,
and the one-time/reusable lifecycle rules.

**What this does not prove, and does not fake:** a shielded transfer.
No money moves in this proof, no network call is made, and there is
**no transaction hash** — because the shielded mint → send → burn step
needs Heliax backend/indexer/Envio credentials that have not arrived
yet (blocker documented in the README, dated 31 Dec 2026). Anyone
showing you a VeilPay transaction hash today is showing you a fake.

## Rerun it (judge, ~1 minute)

```sh
git clone <repo-url> veilpay && cd veilpay   # or unzip the submission
npm install                                  # Node >= 22 (SDK requirement)
node proof/verify-local.mjs
```

Expected: `Result: 28 passed, 0 failed.` and exit code 0.
(A Node `DEP0151` deprecation warning about the SDK's
`@anomaorg/arm-bindings` package `main` field may print on stderr —
that is upstream packaging, not a failure; the exit code is the verdict.)

Why the script contains a small `fetch` shim: the SDK's WASM bindings
initialise via `fetch(file://…index_bg.wasm)`, which browsers support
but Node's fetch does not. The shim serves `file:` URLs from disk so
the **exact same SDK code** that runs in the browser runs offline in
Node. It makes no network requests; non-`file:` fetches pass through
untouched and none occur.

## The 28 checks

1. **SDK keyring/address** — `initSdk()`, `createUserKeyring()`,
   `getPayAddressFromKeyring()` → 184-character Pay Address; a second
   keyring gives a different address.
2. **Checksum** — `isValidPayAddress()` accepts the fresh address and
   rejects a one-character tamper and garbage input.
3. **Backup/restore** — real keyring JSON (`toUserKeyringJson`) is
   encrypted with PBKDF2-SHA256 (210k) + AES-GCM-256 (`src/backup.js`);
   ciphertext leaks neither address nor keyring; restore
   (`fromUserKeyringJson`) reproduces the exact same Pay Address;
   wrong password is rejected.
4. **Intent/commitment/link** — `validateIntent()` accepts a valid
   intent and rejects zero amount / over-long note; the public
   commitment is a deterministic 64-hex SHA-256 revealing neither
   address nor amount; the `#pay=` invoice link is AES-GCM locked
   (`src/payment-link.js`), is not readable plain text, and round-trips.
5. **Signed practice receipt** — `createPracticeReceipt()` signs the
   receipt in-browser (Ed25519 or ECDSA P-256); text carries commitment
   + receipt check code, is marked practice / "not official proof",
   `verifyReceipt()` passes untouched and fails on a changed amount,
   and it contains no keyring/backup/password.
6. **Lifecycle/withdrawal rules** — one-time waiting → received →
   claimed → retired; reusable can never retire; one-time withdrawal
   locked to full amount; reusable allows partial; BSC address gate.

## Last run

- **31 Dec 2026** (this rebuild, Node v24.22.1): **28 passed, 0 failed**,
  exit code 0. Fresh Pay Address generated in that run began
  a fresh prefix each run (184 chars, checksum valid, tamper rejected) — a
  throwaway keyring created and discarded by the script; it holds no
  funds and its private key was never printed or stored.
- Re-run after any `src/` change and update this section with the date,
  Node version and result. If a check fails, fix the code — never edit
  the check to pass.
