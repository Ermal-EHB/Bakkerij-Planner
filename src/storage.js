const STORAGE_KEY = "deeg-dag-orders-v1";

function dayOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export const sampleOrders = [
  { id: "sample-1", customer: "Noor Peeters", product: "Zuurdesembrood", quantity: 2, date: dayOffset(0), status: "In voorbereiding" },
  { id: "sample-2", customer: "Sam Vermeulen", product: "Kaneelrollen", quantity: 6, date: dayOffset(0), status: "Klaar" },
  { id: "sample-3", customer: "Lina Jacobs", product: "Citroentaart", quantity: 1, date: dayOffset(1), status: "Nieuw" },
  { id: "sample-4", customer: "Milan De Smet", product: "Meergranenbrood", quantity: 3, date: dayOffset(1), status: "In voorbereiding" },
  { id: "sample-5", customer: "Aya Maes", product: "Mini koffiekoeken", quantity: 12, date: dayOffset(2), status: "Nieuw" },
];

export function loadOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return structuredClone(sampleOrders);
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : structuredClone(sampleOrders);
  } catch {
    return structuredClone(sampleOrders);
  }
}

export function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

