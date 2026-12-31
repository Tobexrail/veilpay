# VeilPay design references (checked 31 Dec 2026)

Local design store checked before this UI pass:
- `~/workspace/design-library/` (design-template-library skill) — gallery/component sources, inspiration only.
- `~/workspace/tools/design-stack/awesome-design-md/design-md/` (134 brand DESIGN.md files, MIT for the files).

References studied (principles adapted, nothing copied — no logos, brand colours,
copy, images or code from any reference):
- Revolut DESIGN.md — stark black canvas, oversized tight display headlines,
  pill-shaped actions, saturated product cards, generous whitespace,
  product shown as hero object.
- Mercury DESIGN.md — quiet night surfaces, hairline borders, calm spacing
  rhythm, restrained type weights.
- Coinbase / Binance / Stripe / Linear DESIGN.md also compared; Binance's
  dark + yellow voltage was already close to VeilPay's existing gold theme,
  so Revolut + Mercury gave the bigger quality jump.

Applied to VeilPay (own gold/green identity kept): true-black canvas, larger
tighter hero headline, example payment-request card as hero visual, SEND /
RECEIVE as saturated product cards with pill cues, three-step strip,
pill buttons, hairline cards, calmer muted text, light rise-in motion with
reduced-motion support.

## Approved final design — Sample 3 (Tobex approved 31 Dec 2026, deployed)
Tobex reviewed three samples. Sample 2 (light Coinbase/Stripe) was rejected
as a light-theme version of Sample 1. Sample 3 was approved ("so beautiful,
deploy this") and folded into the live app properly — preview strip/helper
removed, navigation and phone visual are native markup, not injected.
Principles adapted from Wise (heavy 900 display type, sage canvas, vivid
green, rounded white cards) + Square/Cash-App app-first structure
(persistent navigation rail / mobile bottom dock, phone-mockup product
visual, full-width action rows). Nothing copied; VeilPay gold/green kept.
Structure: centred "Pay anyone. Show no one." hero, SEND/RECEIVE stacked
action rows, phone chat mockup + vertical how-it-works timeline,
Guide/FAQ/Alerts in the rail/dock on every page.
