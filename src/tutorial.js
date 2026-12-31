// Tutorial panel logic: role segments (receiver / sender / basics) and
// open/close state. Pure helpers so the behaviour is unit-testable;
// main.js applies the result to the DOM.
export const TUTORIAL_TABS = ["receiver", "sender", "basics"];

// Only known segments can be selected; anything else falls back to receiver
// (the default segment a new visitor sees first).
export function selectTutorialTab(tab) {
  return TUTORIAL_TABS.includes(tab) ? tab : "receiver";
}

// DOM state for a chosen segment: exactly one tab selected, exactly one
// panel visible, roving tabindex for keyboard users.
export function tutorialTabState(tab) {
  const active = selectTutorialTab(tab);
  return TUTORIAL_TABS.map((name) => ({
    name,
    selected: name === active,
    tabIndex: name === active ? 0 : -1,
    panelHidden: name !== active,
  }));
}

// Open/close toggle: the header button opens, either Close button closes,
// and pressing the header button again also closes.
export function nextTutorialOpen(isOpen, action) {
  if (action === "close") return false;
  if (action === "open") return true;
  if (action === "toggle") return !isOpen;
  return isOpen;
}
