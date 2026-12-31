// Generic copy/share helpers with honest fallbacks. Used beside the QR
// codes and by the practice receipt buttons. Nothing is sent anywhere by
// copy; share only hands the text to the app the user picks.

export async function copyText(text, { clipboard, fallbackCopy, what = "Text" } = {}) {
  if (!text) return { ok: false, status: "empty", message: `Create the ${what} first, then copy it.` };
  try {
    if (clipboard?.writeText) await clipboard.writeText(text);
    else if (fallbackCopy) await fallbackCopy(text);
    else throw new Error("copy unavailable");
    return { ok: true, status: "copied", message: `${what} copied. You can now paste it where you want to send it.` };
  } catch {
    return { ok: false, status: "copy-failed", message: `Copy did not work on this browser. Long-press the ${what} above to copy it by hand.` };
  }
}

export async function shareText(text, { navigatorLike, copyTextFn, title = "VeilPay", what = "Text" } = {}) {
  if (!text) return { ok: false, status: "empty", message: `Create the ${what} first, then share it.` };
  const shareData = { title, text };
  const canShare = navigatorLike?.share && (!navigatorLike.canShare || navigatorLike.canShare(shareData));
  if (canShare) {
    try {
      await navigatorLike.share(shareData);
      return { ok: true, status: "shared", message: `${what} shared. Only the person or app you chose received it.` };
    } catch (e) {
      if (e?.name === "AbortError") {
        return { ok: false, status: "cancelled", message: "Sharing was cancelled. Nothing was sent. You can tap Share again or copy it instead." };
      }
      // Fall through to the copy fallback below.
    }
  }
  const copied = copyTextFn ? await copyTextFn(text) : { ok: false };
  if (copied.ok) {
    return { ok: true, status: "copied-fallback", message: `Sharing is not available on this browser, so the ${what} was copied instead. Paste it where you want to send it.` };
  }
  return { ok: false, status: "share-failed", message: `Sharing and copying did not work on this browser. Long-press the ${what} above to copy it by hand.` };
}
