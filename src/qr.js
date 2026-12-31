// Local QR code generation. The encoder is vendored in
// src/vendor/qrcode-generator.js (MIT, Kazuhiko Arase) and runs entirely
// in this browser: the payment link and Pay Address are never sent to an
// external QR API or any other server to make the code.
import qrcode from "./vendor/qrcode-generator.js";

// UTF-8 bytes, so notes/links with non-ASCII characters encode correctly.
if (qrcode.stringToBytesFuncs?.["UTF-8"]) {
  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
}

export const QR_ERROR_CORRECTION_LEVELS = ["L", "M", "Q", "H"];

// Returns { size, modules } where modules[y][x] is true for a dark module.
// The smallest QR version that fits is chosen automatically (typeNumber 0).
export function qrMatrix(text, { errorCorrectionLevel = "M" } = {}) {
  const value = String(text ?? "");
  if (!value) throw new Error("Nothing to put in a QR code yet.");
  if (!QR_ERROR_CORRECTION_LEVELS.includes(errorCorrectionLevel)) {
    throw new Error("Unknown QR error correction level.");
  }
  let qr;
  try {
    qr = qrcode(0, errorCorrectionLevel);
    qr.addData(value);
    qr.make();
  } catch {
    throw new Error("This is too long for a QR code. Copy or share the text instead.");
  }
  const size = qr.getModuleCount();
  const modules = [];
  for (let y = 0; y < size; y += 1) {
    const row = [];
    for (let x = 0; x < size; x += 1) row.push(qr.isDark(y, x));
    modules.push(row);
  }
  return { size, modules };
}

function escapeAttr(value) {
  return String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Crisp inline SVG with a quiet zone (margin) so phone cameras can scan it
// straight off the screen. Dark modules are one path; no image file, no
// external request. `label` is the accessible name for screen readers.
export function qrSvg(text, { errorCorrectionLevel = "M", margin = 4, label = "QR code" } = {}) {
  const { size, modules } = qrMatrix(text, { errorCorrectionLevel });
  const total = size + margin * 2;
  let path = "";
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (modules[y][x]) path += `M${x + margin} ${y + margin}h1v1h-1z`;
    }
  }
  return `<svg class="vp-qr-svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${escapeAttr(label)}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${path}" fill="#000000"/></svg>`;
}
