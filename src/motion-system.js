// VeilPay motion system.
//
// Actual packages used here:
// - motion/mini (MIT): vanilla animate() for view/panel/stagger transitions.
// - bezier-easing (MIT): CSS-equivalent cubic-bezier functions in JS.
//
// NumberFlow, Magic UI, Animate UI, affectUI and React Bits informed native
// patterns only; their React components are not installed or copied.
import { animate } from "motion/mini";
import BezierEasing from "bezier-easing";

export const EASING_POINTS = Object.freeze({
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  spring: [0.34, 1.35, 0.64, 1],
  exit: [0.55, 0, 1, 0.45],
});

export const EASING_CSS = Object.freeze(Object.fromEntries(
  Object.entries(EASING_POINTS).map(([name, points]) => [
    name,
    `cubic-bezier(${points.join(",")})`,
  ]),
));

export const DURATIONS = Object.freeze({
  press: 90,
  state: 160,
  copy: 220,
  view: 320,
  panel: 360,
  digit: 520,
  stagger: 45,
});

const easingFunctions = Object.fromEntries(
  Object.entries(EASING_POINTS).map(([name, points]) => [name, BezierEasing(...points)]),
);

export function easingValue(name, x) {
  const fn = easingFunctions[name] || easingFunctions.out;
  return fn(Math.min(1, Math.max(0, Number(x) || 0)));
}

export function prefersReducedMotion(win = globalThis.window) {
  try {
    return Boolean(win?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  } catch {
    return false;
  }
}

const running = new WeakMap();

function stopExisting(el) {
  const previous = running.get(el);
  if (previous?.stop) previous.stop();
  else if (previous?.cancel) previous.cancel();
  running.delete(el);
}

function run(el, keyframes, options) {
  if (!el || prefersReducedMotion()) return null;
  stopExisting(el);
  const controls = animate(el, keyframes, options);
  running.set(el, controls);
  const done = controls?.finished || controls?.then?.bind(controls);
  if (done) {
    Promise.resolve(done).catch(() => {}).finally(() => {
      if (running.get(el) === controls) running.delete(el);
    });
  }
  return controls;
}

export function animateEnter(el, { y = 10, scale = 0.995, duration = DURATIONS.view } = {}) {
  if (!el || prefersReducedMotion()) return null;
  return run(
    el,
    { opacity: [0, 1], transform: [`translateY(${y}px) scale(${scale})`, "translateY(0) scale(1)"] },
    { duration: duration / 1000, ease: EASING_POINTS.out },
  );
}

export function animatePanel(el, { from = "right" } = {}) {
  if (!el || prefersReducedMotion()) return null;
  const start = from === "bottom"
    ? "translateY(18px) scale(.985)"
    : "translateX(28px)";
  return run(
    el,
    { opacity: [0, 1], transform: [start, "translate(0,0) scale(1)"] },
    { duration: DURATIONS.panel / 1000, ease: EASING_POINTS.out },
  );
}

export function animatePop(el) {
  if (!el || prefersReducedMotion()) return null;
  return run(
    el,
    { transform: ["scale(.82)", "scale(1.08)", "scale(1)"] },
    { duration: DURATIONS.copy / 1000, ease: EASING_POINTS.spring },
  );
}

export function staggerChildren(container, selector) {
  if (!container || prefersReducedMotion()) return;
  [...container.querySelectorAll(selector)].slice(0, 5).forEach((el, index) => {
    run(
      el,
      { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0)"] },
      {
        duration: DURATIONS.view / 1000,
        delay: (index * DURATIONS.stagger) / 1000,
        ease: EASING_POINTS.out,
      },
    );
  });
}

function digitColumn(oldDigit, newDigit, direction) {
  const viewport = document.createElement("span");
  viewport.className = "vp-roll-digit";
  viewport.setAttribute("aria-hidden", "true");
  const strip = document.createElement("span");
  strip.className = "vp-roll-strip";
  const oldValue = Number(oldDigit);
  const newValue = Number(newDigit);
  let steps = direction >= 0
    ? (newValue - oldValue + 10) % 10
    : (oldValue - newValue + 10) % 10;
  if (steps === 0) steps = 0;
  const sequence = [oldValue];
  for (let i = 1; i <= steps; i += 1) {
    sequence.push((oldValue + direction * i + 100) % 10);
  }
  sequence.forEach((digit) => {
    const item = document.createElement("span");
    item.textContent = String(digit);
    strip.appendChild(item);
  });
  viewport.appendChild(strip);
  requestAnimationFrame(() => {
    const distance = steps;
    strip.style.transform = `translateY(${-distance}em)`;
  });
  return viewport;
}

// NumberFlow-style digit roll, implemented natively for vanilla VeilPay.
// Symbols stay fixed; only digits move. The exact value remains available
// through aria-label, and reduced-motion users get the final value at once.
export function rollNumber(el, nextValue, { label = "" } = {}) {
  if (!el) return;
  const next = String(nextValue);
  const previous = el.dataset.vpRollValue || el.textContent.trim();
  el.dataset.vpRollValue = next;
  el.setAttribute("aria-label", label || next);
  if (prefersReducedMotion() || previous === next || !/\d/.test(next)) {
    el.textContent = next;
    return;
  }

  const oldNumber = Number(previous.replace(/[^0-9.-]/g, ""));
  const newNumber = Number(next.replace(/[^0-9.-]/g, ""));
  const direction = Number.isFinite(oldNumber) && Number.isFinite(newNumber) && newNumber < oldNumber ? -1 : 1;
  const oldChars = [...previous];
  const nextChars = [...next];
  const oldDigits = oldChars.filter((char) => /\d/.test(char));
  const nextDigits = nextChars.filter((char) => /\d/.test(char));
  let digitIndex = 0;

  el.classList.add("vp-roll");
  el.replaceChildren();
  nextChars.forEach((char) => {
    if (!/\d/.test(char)) {
      const symbol = document.createElement("span");
      symbol.className = "vp-roll-symbol";
      symbol.setAttribute("aria-hidden", "true");
      symbol.textContent = char;
      el.appendChild(symbol);
      return;
    }
    const offset = nextDigits.length - oldDigits.length;
    const oldDigit = oldDigits[digitIndex - offset] || char;
    digitIndex += 1;
    el.appendChild(digitColumn(oldDigit, char, direction));
  });

  window.setTimeout(() => {
    if (el.dataset.vpRollValue === next) {
      el.classList.remove("vp-roll");
      el.textContent = next;
      el.setAttribute("aria-label", label || next);
    }
  }, DURATIONS.digit + 40);
}

export function setButtonBusy(button, busy, busyLabel = "Working") {
  if (!button) return () => {};
  if (busy) {
    if (!button.dataset.vpIdleHtml) button.dataset.vpIdleHtml = button.innerHTML;
    button.dataset.vpWasDisabled = String(button.disabled);
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.classList.add("vp-button-busy");
    button.innerHTML = `<span class="vp-spinner" aria-hidden="true"></span><span>${busyLabel}</span>`;
    return () => setButtonBusy(button, false);
  }
  button.removeAttribute("aria-busy");
  button.classList.remove("vp-button-busy");
  if (button.dataset.vpIdleHtml) button.innerHTML = button.dataset.vpIdleHtml;
  delete button.dataset.vpIdleHtml;
  if (button.dataset.vpWasDisabled === "false") button.disabled = false;
  delete button.dataset.vpWasDisabled;
  return () => {};
}

export async function withButtonBusy(button, busyLabel, work) {
  const restore = setButtonBusy(button, true, busyLabel);
  try {
    return await work();
  } finally {
    restore();
  }
}

export function flashCopy(button) {
  if (!button) return;
  button.classList.remove("vp-copy-success");
  // Restart the progress/check morph even on repeated copy taps.
  void button.offsetWidth;
  button.classList.add("vp-copy-success");
  animatePop(button.querySelector(".vp-icon") || button);
  window.setTimeout(() => button.classList.remove("vp-copy-success"), 1400);
}

export function initFaqMotion(root = document) {
  root.querySelectorAll(".faq-panel details").forEach((details) => {
    const summary = details.querySelector("summary");
    const body = details.querySelector("p");
    if (!summary || !body || summary.dataset.vpMotionBound) return;
    summary.dataset.vpMotionBound = "1";
    summary.addEventListener("click", (event) => {
      if (prefersReducedMotion()) return;
      event.preventDefault();
      if (details.open) {
        const height = body.offsetHeight;
        const controls = animate(body, { height: [`${height}px`, "0px"], opacity: [1, 0] }, {
          duration: DURATIONS.state / 1000,
          ease: EASING_POINTS.exit,
        });
        Promise.resolve(controls?.finished).catch(() => {}).finally(() => {
          details.open = false;
          body.style.height = "";
          body.style.opacity = "";
        });
      } else {
        details.open = true;
        const height = body.offsetHeight;
        animate(body, { height: ["0px", `${height}px`], opacity: [0, 1] }, {
          duration: DURATIONS.view / 1000,
          ease: EASING_POINTS.out,
        });
      }
    });
  });
}

export function initHeroReveal(root = document) {
  const heading = root.querySelector(".hero h1");
  if (!heading || heading.dataset.vpMotionBound) return;
  heading.dataset.vpMotionBound = "1";
  if (prefersReducedMotion()) return;
  const words = heading.textContent.trim().split(/\s+/);
  heading.setAttribute("aria-label", heading.textContent.trim());
  heading.replaceChildren(...words.map((word, index) => {
    const span = document.createElement("span");
    span.className = "vp-hero-word";
    span.setAttribute("aria-hidden", "true");
    span.textContent = word + (index < words.length - 1 ? " " : "");
    return span;
  }));
  staggerChildren(heading, ".vp-hero-word");
}
