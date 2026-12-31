// VeilPay icons: Font Awesome Free 6.7.2 solid paths (CC BY 4.0,
// https://fontawesome.com), reproduced unmodified in public/icons.svg
// under VeilPay-local symbol ids. No custom icon set, no emoji UI.
// Every icon is decorative beside visible text, so it is aria-hidden;
// buttons/headings keep their accessible text labels.
export const ICON_NAMES = ['home', 'send', 'receive', 'book', 'help', 'bell', 'moon', 'sun', 'lock', 'link', 'receipt', 'check', 'check-circle', 'x', 'x-circle', 'alert', 'phone', 'shield', 'bank', 'coins', 'flask', 'wallet', 'arrow-left', 'arrow-right', 'arrow-up-right', 'arrow-down-left', 'chevron-right', 'chevron-down', 'copy', 'share', 'download', 'key', 'info', 'eye', 'eye-slash', 'envelope', 'file-lines', 'scale-balanced', 'handshake', 'arrow-right-arrow-left'];

export function icon(name, className = "") {
  const safe = ICON_NAMES.includes(name) ? name : "check";
  const cls = className ? `vp-icon ${className}` : "vp-icon";
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="./icons.svg#vp-${safe}"></use></svg>`;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Status line with a leading icon; text is escaped, never raw HTML.
export function iconText(name, text, className = "") {
  return `${icon(name, className)}<span>${escapeHtml(text)}</span>`;
}
