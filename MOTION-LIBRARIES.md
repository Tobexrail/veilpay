# VeilPay UI animation library review

Reviewed 31 Dec 2026 against the nine libraries Tobex supplied. VeilPay is a
vanilla-JS installable PWA for private payments. It has no React, Tailwind,
shadcn or Radix runtime, and its design system bans glass, glow, pastel
washes and decorative backgrounds. The best result is therefore a small
motion system, not nine component libraries in the bundle.

## Decision summary

| Library | Core usage learned | Licence | VeilPay decision |
|---|---|---|---|
| affectUI | React 19 one-file components installed by shadcn/MCP; agent trees, tool calls, traces, approvals, plus general inputs/menus. Motion includes morphs, staggered reveals and rolling numbers; reduced motion and dark mode are built in. | MIT; some Pro items are outside the repo | **Reject package, adopt principles.** Agent UI does not fit a payment flow and React 19 would be a new runtime. Adopt staggered reveals, clear live states and reduced-motion behaviour. |
| NumberFlow | Animated number component for React/Vue/Svelte/TS-JS. Value changes roll digits while symbols stay aligned. Separate transform, spin and opacity timings; trend direction; tabular numbers; respects motion preference. | MIT | **Adopt pattern natively.** Implement accessible digit-roll for the unread badge and sender amount. The React package is not installed, so no false package claim. |
| Magic UI | Copy-and-paste React/Tailwind/Framer Motion components and effects, including copy and progress micro-interactions. | MIT | **Adopt micro-interactions natively.** Copy success morph/progress, SDK progress, button press and status feedback. Reject decorative effects and the React/Tailwind stack. |
| Liquid Glass React | React wrapper with displacement/refraction, blur, saturation, chromatic aberration and elasticity props; partial Safari/Firefox support. | MIT | **Reject.** It directly conflicts with VeilPay's no-glass/no-blur fintech system, adds React and risks text legibility/performance on low-end phones. |
| dnd kit | Framework-agnostic core plus DOM/framework adapters; draggable, droppable and sortable lists/grids with pointer, touch and keyboard sensors and ARIA/live regions. | MIT | **Reject for now.** VeilPay has no user task that needs reordering. Dragging money-flow cards would add risk without value. Revisit only for a real sortable list. |
| Bézier Easing | `BezierEasing(x1,y1,x2,y2)` returns a CSS-equivalent cubic-bezier function; input is clamped to 0..1. Fast Newton-Raphson/dichotomy/sampling implementation. | MIT | **Install and use.** `bezier-easing@3.2.0` drives JS number/status timing and validates the CSS easing tokens. |
| Motion | JavaScript/React/Vue animation library. Vanilla core usage is `animate(target, keyframes, options)` with springs, layout transitions, gestures and timelines; hybrid JS/native engine and tree-shaking. | MIT (Motion+ extras are paid and not used) | **Install and use vanilla core.** `motion/mini` from `motion@15.0.4` drives view, panel, drawer, tab and stagger transitions. No React import and no Motion+ API. |
| React Bits | 220+ React animated text, cursor, component, micro and background effects in JS/TS + CSS/Tailwind flavours; installed through shadcn/jsrepo. | MIT + Commons Clause | **Reject package/backgrounds, adopt restrained text principle.** A one-time word rise on the hero only. No particles, gradients, shaders, cursor effects or letter-by-letter money text. |
| Animate UI | Animated Radix/Base UI/React Aria primitives built with Motion, TypeScript, Tailwind and shadcn CLI; swap primitive imports to animate accordions, toggles and buttons. | MIT + Commons Clause | **Adopt interaction principles natively.** Springy theme/mode toggles, animated FAQ disclosure, button loading/success states. Reject React/Radix/Tailwind runtime. |

Sources: the nine GitHub repositories supplied by Tobex, plus NumberFlow's
documentation for timing/trend/reduced-motion props. Repository licence
labels were checked on 31 Dec 2026. React Bits and Animate UI are not plain
MIT; their Commons Clause is another reason not to copy their components into
VeilPay. No code was copied from those two projects.

## Implemented motion system

Actual installed packages:

- `motion` 15.0.4, MIT — vanilla `motion/mini` `animate()` only; the full entry was rejected after bundle measurement.
- `bezier-easing` 3.2.0, MIT — easing functions for JS-driven timing.

Native equivalents, honestly labelled:

- NumberFlow-style digit roll for unread count and payment amount.
- Magic UI-style copy feedback and progress.
- Animate UI-style toggle, disclosure and loading states.
- affectUI-style stagger/live-state clarity.
- React Bits-style restrained hero word reveal.

### Easing tokens

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Entrances, panels, layout settling. Fast acknowledgement, soft landing, no overshoot. |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Theme, tabs and state morphs where both ends should feel controlled. |
| `--ease-spring` | `cubic-bezier(.34,1.35,.64,1)` | Small check/badge/toggle pops only. Overshoot is deliberately capped so money UI never feels playful. |
| `--ease-exit` | `cubic-bezier(.55,0,1,.45)` | Short exits and drawer close. |
| `--ease-linear` | `linear` | Progress/spinner only, where constant speed communicates work. |

### Durations

- Press feedback: 90ms.
- Hover/focus/state colour: 160ms.
- Copy/check morph: 220ms.
- View/panel entrance: 320ms.
- Drawer/chat: 360ms.
- Digit roll: 520ms, because numbers need time to be read while moving.
- Stagger step: 45ms, maximum five items, so the last item starts by 180ms.

Fine-tuning rule: transform and opacity only for entrances; no animated
width/height except FAQ disclosure where height is the information being
revealed. No looping decoration. The SDK pulse/progress and chat typing dots
are status indicators, not decoration. `prefers-reduced-motion: reduce`
removes transforms, digit rolling, stagger and smooth scrolling while keeping
the same final state and labels.

## Accessibility and performance guardrails

- Digit-roll containers keep an exact accessible label; decorative digit
  strips are `aria-hidden`.
- Loading buttons use `aria-busy`, keep their accessible name and cannot be
  double-submitted while busy.
- Focus rings are never animated away.
- Bottom navigation, Chat us and footer safe areas are unchanged.
- Motion is transform/opacity based and cancellable; rapid navigation does
  not queue a backlog.
- No new webfont, image, React runtime, Tailwind, glass blur or background
  effect was added.
