# VeilPay — Design System

Canonical tokens for the VeilPay rebuild (31 Dec 2026). Professional
fintech: solid surfaces, hairline borders, restrained colour, no pastel
washes, no glassmorphism / backdrop blur, no glow or neon shadows, no
gradient decoration. Colour signals state and action — it is never
wallpaper. This file is the source of truth; if the UI and this file
disagree, fix the UI (or amend this file deliberately, with a date).

## Principles

1. **Trust before flair.** VeilPay handles keys and money-shaped flows.
   Solid ink/green/gold on neutral surfaces, generous whitespace, and
   plain-English labels. If a treatment would look at home on a casino
   or a crypto-meme landing page, it does not ship.
2. **One accent per screen.** Privacy green is the primary action colour;
   BNB gold is a sparing brand accent (logo mark, small highlights) —
   never a background wash and never competing with the primary action.
3. **State is always legible.** Real / practice (simulation) / blocked
   states are labelled in words, not colour alone. Success, warning and
   danger colours are reserved for those meanings only.
4. **Touch-first, desktop-respectful.** Minimum 48px touch targets,
   visible keyboard focus, `prefers-reduced-motion` honoured, layout
   verified at phone, tablet, desktop and phone desktop-mode widths.
5. **No fake depth.** Flat cards, 1px borders, one soft neutral shadow
   level. No glass, no blur panels, no glowing edges, no pastel tints.

## Palette

### Core (light theme is the reference; dark theme mirrors it)

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0E0F0C` | Primary text, logo, dark surfaces |
| `--paper` | `#FFFFFF` | Card / sheet surface |
| `--canvas` | `#F4F5F2` | Page background (neutral, not pastel) |
| `--surface-2` | `#ECEEE9` | Inset wells, code/address blocks |
| `--line` | `#D9DCD4` | Hairline borders, dividers |
| `--muted` | `#4A4F47` | Secondary text (≥4.5:1 on paper/canvas) |
| `--green` | `#0B6B3A` | Primary action, privacy/success accent |
| `--green-deep` | `#054D28` | Primary action hover/pressed, dark green panels |
| `--green-ink` | `#163300` | Text on green-tinted fills |
| `--gold` | `#F0B90B` | Brand accent only (logo point, small marks) |
| `--gold-deep` | `#8A6D1F` | Gold text on light surfaces (contrast-safe) |
| `--amber` | `#B86700` | Warning text/icons (practice/simulation notices) |
| `--danger` | `#C81E3A` | Errors, invalid address, destructive actions |
| `--danger-bg` | `#FDECEF` | Error banner fill (solid, not pastel wash) |
| `--warn-bg` | `#FFF4D6` | Simulation/practice banner fill (solid) |
| `--ok-bg` | `#E4F2E8` | Success banner fill (solid) |

### Dark theme

| Token | Hex | Use |
|---|---|---|
| `--ink` (text) | `#F2F4EF` | Primary text |
| `--canvas` | `#0B100C` | Page background |
| `--paper` | `#151D16` | Card / sheet surface |
| `--surface-2` | `#1B251C` | Inset wells, code/address blocks |
| `--line` | `#2A352B` | Hairline borders, dividers |
| `--muted` | `#B9C8B4` | Secondary text |
| `--green` | `#2EBD85` | Primary action / success accent on dark |
| `--gold` | `#FFD84D` | Brand accent on dark |
| `--amber` | `#F5A524` | Warning on dark |
| `--danger` | `#F6465D` | Errors / badge on dark |

Rules: never introduce a new hex in a component — add a token here
first. No colour below 4.5:1 contrast for body text. Gold is never
body text on white (use `--gold-deep`). The bright lime `#9FE870` from
the earlier approved sample is retired as a surface/accent colour in
this system (too pastel for a money product); green carries the brand.

## Typography

- **Family:** `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`.
  No webfont dependency (fast, offline-friendly PWA). Monospace for
  addresses/hashes: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
- **Display / hero:** 40–64px, weight 800, letter-spacing −0.03em,
  line-height 1.02. Sentence case — no all-caps shouting headlines.
- **Page title:** 28–36px, weight 800, −0.02em.
- **Section title:** 19–21px, weight 750.
- **Body:** 15–16px, weight 400–500, line-height 1.55.
- **Small / hint:** 13px, `--muted`, line-height 1.5.
- **Eyebrow / label:** 11–12px, weight 800, letter-spacing 0.12em,
  uppercase — labels only, never body copy.
- **Address / hash:** 12.5px monospace, `word-break: break-all`.

## Spacing & layout

- 4px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 56, 72`.
- Page gutter: 20px phone, 32px tablet, content max-width 1120px desktop.
- Card padding: 20px phone, 24–28px desktop. Gap between cards: 16–20px.
- Section rhythm: 40–56px between major sections; 12px label→field,
  8px field→hint.
- Touch targets ≥48px tall; primary buttons full-width on phone.

## Radius, borders, elevation

- Radius: cards/sheets `20px`, inputs/buttons `14px`, small chips/pills
  `999px`, inset wells `12px`. One radius family — no mixed sharp/round.
- Borders: 1px `--line` everywhere; focus ring 2px `--green` offset 2px.
- Elevation: single level, `0 8px 24px rgba(14,15,12,.08)` light /
  `0 8px 24px rgba(0,0,0,.35)` dark. No coloured shadows, no glow.

## Components (behaviour notes)

- **Primary button:** solid `--green`, white text, 14px radius, ≥48px.
  Disabled = `--surface-2` fill + `--muted` text (never opacity-only).
- **Secondary button:** paper fill, 1px `--line`, ink text.
- **SEND / RECEIVE rows:** full-width action rows, ink or green-deep
  solid fill, white text, arrow affordance. Distinct pages per role.
- **Banners:** solid `--warn-bg` / `--ok-bg` / `--danger-bg` with a
  3px left bar in amber/green/danger and words stating the state
  (e.g. "PRACTICE (SIMULATION) — no real money moves").
- **Inputs:** paper fill, 1px `--line`, 16px text (prevents iOS zoom),
  label above, hint below, error text in `--danger` below the field.
- **Icons:** brand SVG sprite (`public/icons.svg`), `currentColor`,
  20–24px. No emoji as UI icons.
- **Navigation:** rail on desktop, bottom dock on mobile
  (Home, Send, Receive, Guide, FAQ, Alerts + unread badge in `--danger`).
- **Motion:** 150–250ms ease-out fades/rises only; nothing loops,
  nothing parallaxes; fully disabled under `prefers-reduced-motion`.

## Explicitly banned

Pastel washes/gradients, glassmorphism/backdrop-blur, glow/neon
shadows, gradient text, stock-photo hero backgrounds, emoji UI icons,
all-caps display headlines, sponsor logos copied into the UI
(BNB Chain / AnomaPay are named in text, respectfully).

## Motion update (31 Dec 2026)

The earlier 150-250ms ease-out note is superseded by `MOTION-LIBRARIES.md`:
press 90ms, state 160ms, copy morph 220ms, view/panel 320ms, drawer/chat
360ms and digit roll 520ms. Entrances use
`cubic-bezier(.22,1,.36,1)`; controlled morphs use
`cubic-bezier(.65,0,.35,1)`; only small check/badge/toggle pops may use the
capped spring `cubic-bezier(.34,1.35,.64,1)`. Transform/opacity only except
FAQ disclosure height. No glass, glow, pastel, particles, animated
backgrounds or looping decoration. Reduced motion removes transforms,
rolling and stagger while preserving final states and labels.
