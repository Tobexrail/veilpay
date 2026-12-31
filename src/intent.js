export function validateIntent({ to, amount, note }) {
  const errors = [];
  if (!to || to.trim().length < 20) errors.push("Receiving address (Pay Address) looks too short");
  if (!(Number(amount) > 0)) errors.push("Amount must be above zero");
  if ((note || "").length > 140) errors.push("Note is too long (140 max)");
  return errors;
}
