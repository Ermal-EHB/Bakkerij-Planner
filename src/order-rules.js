export const ORDER_STATUSES = ["Nieuw", "In voorbereiding", "Klaar", "Afgehaald"];

export function validateOrder(input) {
  const errors = {};
  const customer = String(input.customer ?? "").trim();
  const product = String(input.product ?? "").trim();
  const quantity = Number(input.quantity);
  const date = String(input.date ?? "").trim();

  if (!customer) errors.customer = "Vul de klantnaam in.";
  else if (customer.length > 60) errors.customer = "De klantnaam mag maximaal 60 tekens bevatten.";
  if (!product) errors.product = "Vul in wat er besteld is.";
  else if (product.length > 100) errors.product = "De bestelling mag maximaal 100 tekens bevatten.";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) errors.quantity = "Het aantal moet een geheel getal van 1 tot en met 99 zijn.";
  const dateParts = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const dateObject = dateParts ? new Date(Date.UTC(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3]))) : null;
  if (!dateObject || dateObject.getUTCFullYear() !== Number(dateParts?.[1]) || dateObject.getUTCMonth() !== Number(dateParts?.[2]) - 1 || dateObject.getUTCDate() !== Number(dateParts?.[3])) errors.date = "Kies een geldige afhaaldatum.";
  if (!ORDER_STATUSES.includes(input.status)) errors.status = "Kies een geldige status.";
  return { valid: Object.keys(errors).length === 0, errors, value: { customer, product, quantity, date, status: input.status } };
}

export function sortOrdersByPickupDate(orders) {
  return [...orders].sort((a, b) => a.date.localeCompare(b.date) || a.customer.localeCompare(b.customer, "nl"));
}

export function countOrdersForDate(orders, date) {
  return orders.filter((order) => order.date === date).length;
}

export function countOpenOrders(orders) {
  return orders.filter((order) => order.status === "Nieuw" || order.status === "In voorbereiding").length;
}

