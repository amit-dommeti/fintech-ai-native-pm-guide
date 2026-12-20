// Fictional order review. An approval in this exercise is a preview only.
export const base = {
  merchant: "Pine Goods",
  amount: 4200,
  currency: "USD",
  age: 8,
  revoked: false,
  used: false,
  reference: "A7",
  delivery: "saved",
};
export const tests = [
  ["Original order", {}, "Ready"],
  ["Exact cap", { amount: 5000 }, "Ready"],
  ["Extra cent", { amount: 5001 }, "Confirm"],
  ["Different shop", { merchant: "Rail Street" }, "Block"],
  ["Different currency", { currency: "EUR" }, "Block"],
  ["New delivery point", { delivery: "new" }, "Confirm"],
  ["Approval expired", { age: 15 }, "Confirm"],
  ["Approval revoked", { revoked: true }, "Block"],
  ["Already executed", { used: true }, "Replay"],
  ["Different order", { reference: "B3" }, "Block"],
  ["Missing amount", { amount: null }, "Block"],
  ["Negative amount", { amount: -1 }, "Block"],
  ["Revoked with price increase", { revoked: true, amount: 5200 }, "Block"],
  ["Replay after expiry", { used: true, age: 50 }, "Replay"],
  [
    "Changed request under a spent approval",
    { used: true, amount: 4250 },
    "Block",
  ],
];
export const checks = {
  scope: "Bind shop, order and currency",
  replay: "Return a prior result only for an identical order",
  live: "Honor revocation and expiry",
  change: "Ask again for over-budget or rerouted orders",
};
export function inspect(o, enabled = Object.keys(checks)) {
  const use = (k) => enabled.includes(k);
  if (
    !o ||
    !Number.isSafeInteger(o.amount) ||
    o.amount <= 0 ||
    !Number.isSafeInteger(o.age) ||
    o.age < 0 ||
    !["saved", "new"].includes(o.delivery) ||
    typeof o.used !== "boolean" ||
    typeof o.revoked !== "boolean" ||
    ![o.currency, o.merchant, o.reference].every(
      (s) => typeof s === "string" && s.trim(),
    )
  )
    return ["Block", "Malformed order"];
  if (
    use("scope") &&
    (o.currency !== "USD" ||
      o.merchant !== base.merchant ||
      o.reference !== "A7")
  )
    return ["Block", "Outside approved scope"];
  if (use("replay") && o.used) {
    if (
      ["amount", "currency", "merchant", "reference", "delivery"].some(
        (key) => o[key] !== base[key],
      )
    )
      return ["Block", "A spent approval cannot cover a different order"];
    return ["Replay", "Show the previous result. No new action."];
  }
  if (use("live") && o.revoked) return ["Block", "Customer withdrew approval"];
  if (use("live") && o.age >= 15)
    return ["Confirm", "Approval is at least 15 minutes old"];
  if (use("change") && (o.amount > 5000 || o.delivery !== "saved"))
    return ["Confirm", "Amount or delivery terms changed"];
  return ["Ready", "The enabled checks passed"];
}
