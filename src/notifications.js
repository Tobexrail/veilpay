// In-page notification centre for VeilPay practice events.
// Practice-honest: these tell the user what just happened
// in this browser session. They are not real-money alerts yet.
export const NOTIFICATION_STORAGE_KEY = "veilpay-notifications-v1";
export const MAX_NOTIFICATIONS = 50;

let counter = 0;

export function createNotification({ type = "info", title, message, at = new Date().toISOString() } = {}) {
  if (!title || !message) throw new Error("Notification needs a title and message");
  counter += 1;
  return {
    id: `${Date.parse(at) || Date.now()}-${counter}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    title: String(title),
    message: String(message),
    at,
    read: false,
  };
}

export function addNotification(list, notification) {
  return [notification, ...(Array.isArray(list) ? list : [])].slice(0, MAX_NOTIFICATIONS);
}

export function unreadCount(list) {
  return (Array.isArray(list) ? list : []).filter((n) => n && !n.read).length;
}

export function markNotificationRead(list, id) {
  return (Array.isArray(list) ? list : []).map((n) => (n && n.id === id ? { ...n, read: true } : n));
}

export function markAllRead(list) {
  return (Array.isArray(list) ? list : []).map((n) => ({ ...n, read: true }));
}

export function clearNotifications() {
  return [];
}

export function serializeNotifications(list) {
  return JSON.stringify(Array.isArray(list) ? list.slice(0, MAX_NOTIFICATIONS) : []);
}

export function parseNotifications(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((n) => n && typeof n.title === "string" && typeof n.message === "string")
      .map((n) => ({
        id: String(n.id || `${n.at || ""}-${n.title}`),
        type: String(n.type || "info"),
        title: n.title,
        message: n.message,
        at: String(n.at || ""),
        read: Boolean(n.read),
        ...(n.sample ? { sample: true } : {}),
      }))
      .slice(0, MAX_NOTIFICATIONS);
  } catch {
    return [];
  }
}

export function receiverPaymentNotification(amount, token) {
  return createNotification({
    type: "receiver-payment",
    title: "Payment received (practice)",
    message: `Receiver: ${amount} ${token} has arrived in your private balance in this practice demo. No real money moved. Confirm you received it, then withdraw when ready.`,
  });
}

export function receiverConfirmedNotification(amount, token) {
  return createNotification({
    type: "receiver-confirmed",
    title: "You confirmed receipt (practice)",
    message: `Receiver: you confirmed receiving ${amount} ${token} in this practice demo. You can now withdraw to an external wallet / custodial wallet, or create your confirmation practice receipt.`,
  });
}

export function senderSentNotification(amount, token, receiverShort) {
  return createNotification({
    type: "sender-sent",
    title: "Payment sent (practice)",
    message: `Sender: you sent ${amount} ${token} privately to receiver ${receiverShort} in this practice demo. No real money moved. Tell the receiver, and share your sender practice receipt if you wish.`,
  });
}

export function withdrawNotification(amount, token, destinationShort, remaining = 0) {
  return createNotification({
    type: "withdraw",
    title: "Withdrawal done (practice)",
    message: `Receiver: you withdrew ${amount} ${token} to external wallet / custodial wallet ${destinationShort} in this practice demo. No real money moved.${remaining > 0 ? ` ${remaining} ${token} stays in your private balance.` : ""}`,
  });
}

export function addressClosedNotification() {
  return createNotification({
    type: "address-closed",
    title: "One-time address closed forever",
    message: "Receiver: this one-time receiving address is closed forever and will not be used again. Make a fresh one for the next payment.",
  });
}

export const SAMPLE_NOTIFICATION_DISMISSED_KEY = "veilpay-sample-notification-dismissed-v1";
export const SAMPLE_NOTIFICATIONS_SEEDED_KEY = "veilpay-sample-notifications-seeded-v2";

// Three clearly labelled sample notifications so Tobex/users can test the
// red unread badge counter: badge shows 3, reading one drops it to 2, then
// 1, and Mark all as read / Clear all removes it. Samples count as unread
// until read or cleared, exactly like real practice alerts.
export function sampleNotifications() {
  const base = Date.now();
  const samples = [
    {
      id: "sample-notification-1",
      title: "Sample 1 of 3 — Payment received (test only)",
      message: "SAMPLE · TEST ONLY. Example: Receiver: 50 USDT has arrived in your private balance in this practice demo. No real money moved. Tap this notification or its Mark as read button and watch the red badge number drop.",
    },
    {
      id: "sample-notification-2",
      title: "Sample 2 of 3 — Payment sent (test only)",
      message: "SAMPLE · TEST ONLY. Example: Sender: you sent 50 USDT privately to the receiver in this practice demo. No real money moved. Tap this notification or its Mark as read button and watch the red badge number drop again.",
    },
    {
      id: "sample-notification-3",
      title: "Sample 3 of 3 — Withdrawal done (test only)",
      message: "SAMPLE · TEST ONLY. Example: Receiver: you withdrew 50 USDT to an external wallet / custodial wallet in this practice demo. No real money moved. Read this one too, or use Mark all as read, and the red badge disappears.",
    },
  ];
  return samples.map((sample, i) => ({
    ...sample,
    type: "sample",
    at: new Date(base - i * 1000).toISOString(),
    read: false,
    sample: true,
  }));
}

export function sampleNotification() {
  return sampleNotifications()[0];
}
