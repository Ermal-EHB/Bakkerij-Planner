import { countOpenOrders, countOrdersForDate, ORDER_STATUSES, sortOrdersByPickupDate, validateOrder } from "./order-rules.js";
import { loadOrders, saveOrders } from "./storage.js";
import "./style.css";

let orders = loadOrders();
const today = new Date();
const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
const body = document.querySelector("#orders-body");
const dialog = document.querySelector("#order-dialog");
const form = document.querySelector("#order-form");
const errorBox = document.querySelector("#form-error");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const toast = document.querySelector("#toast");
let toastTimer;

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("nl-BE", { weekday: "long", day: "numeric", month: "long" }).format(today);
document.querySelector(".welcome-row .eyebrow").textContent = `${new Intl.DateTimeFormat("nl-BE", { weekday: "long" }).format(today).toUpperCase()} · BAKKERIJ IN ÉÉN OOGOPSLAG`;
document.querySelector("#date-input").value = todayIso;

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("nl-BE", { day: "numeric", month: "short", year: "numeric" }).format(new Date(year, month - 1, day));
}

function makeStatusSelect(order) {
  const select = document.createElement("select");
  select.className = `status-select status-${order.status.toLowerCase().replaceAll(" ", "-")}`;
  select.setAttribute("aria-label", `Status voor ${order.customer}`);
  for (const status of ORDER_STATUSES) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = status === order.status;
    select.append(option);
  }
  select.addEventListener("change", () => {
    orders = orders.map((item) => item.id === order.id ? { ...item, status: select.value } : item);
    persistAndRender();
    showToast("Bestelstatus bijgewerkt");
  });
  return select;
}

function makeActionButton(label, symbol, handler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "row-action";
  button.setAttribute("aria-label", label);
  button.title = label;
  button.textContent = symbol;
  button.addEventListener("click", handler);
  return button;
}

function renderOrders() {
  const query = searchInput.value.trim().toLocaleLowerCase("nl-BE");
  const selectedStatus = statusFilter.value;
  const filtered = sortOrdersByPickupDate(orders).filter((order) => {
    const matchesText = `${order.customer} ${order.product}`.toLocaleLowerCase("nl-BE").includes(query);
    return matchesText && (selectedStatus === "all" || order.status === selectedStatus);
  });
  body.replaceChildren();
  for (const order of filtered) {
    const row = document.createElement("tr");
    const customerCell = document.createElement("td");
    const customer = document.createElement("div");
    customer.className = "customer-name";
    customer.textContent = order.customer;
    const customerHint = document.createElement("small");
    customerHint.textContent = "Bestelling";
    customerCell.append(customer, customerHint);
    const productCell = document.createElement("td");
    productCell.textContent = order.product;
    const dateCell = document.createElement("td");
    const dateLabel = document.createElement("span");
    dateLabel.className = "date-label";
    dateLabel.textContent = formatDate(order.date);
    dateCell.append(dateLabel);
    const quantityCell = document.createElement("td");
    const quantity = document.createElement("span");
    quantity.className = "quantity-pill";
    quantity.textContent = `${order.quantity} st.`;
    quantityCell.append(quantity);
    const statusCell = document.createElement("td");
    statusCell.append(makeStatusSelect(order));
    const actionCell = document.createElement("td");
    actionCell.className = "actions-cell";
    actionCell.append(makeActionButton(`Bewerk bestelling van ${order.customer}`, "···", () => openEditDialog(order)));
    const deleteButton = makeActionButton(`Verwijder bestelling van ${order.customer}`, "×", () => removeOrder(order.id));
    deleteButton.classList.add("delete-action");
    actionCell.append(deleteButton);
    row.append(customerCell, productCell, dateCell, quantityCell, statusCell, actionCell);
    body.append(row);
  }
  document.querySelector("#empty-state").hidden = filtered.length !== 0;
  document.querySelector("#result-count").textContent = `${filtered.length} ${filtered.length === 1 ? "bestelling" : "bestellingen"}`;
  updateStats();
}

function updateStats() {
  document.querySelector("#stat-today").textContent = countOrdersForDate(orders, todayIso);
  document.querySelector("#stat-pending").textContent = countOpenOrders(orders);
  document.querySelector("#stat-ready").textContent = orders.filter((order) => order.status === "Klaar").length;
  document.querySelector("#weekly-orders").textContent = orders.length;
  document.querySelector("#nav-count").textContent = orders.length;
}

function persistAndRender() {
  saveOrders(orders);
  renderOrders();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function openNewDialog() {
  form.reset();
  document.querySelector("#order-id").value = "";
  document.querySelector("#date-input").value = todayIso;
  document.querySelector("#dialog-title").textContent = "Nieuwe bestelling";
  errorBox.hidden = true;
  dialog.showModal();
  document.querySelector("#customer-input").focus();
}

function openEditDialog(order) {
  document.querySelector("#order-id").value = order.id;
  document.querySelector("#customer-input").value = order.customer;
  document.querySelector("#product-input").value = order.product;
  document.querySelector("#quantity-input").value = order.quantity;
  document.querySelector("#date-input").value = order.date;
  document.querySelector("#status-input").value = order.status;
  document.querySelector("#dialog-title").textContent = "Bestelling aanpassen";
  errorBox.hidden = true;
  dialog.showModal();
}

function removeOrder(id) {
  const order = orders.find((item) => item.id === id);
  if (!order || !window.confirm(`Bestelling van ${order.customer} verwijderen?`)) return;
  orders = orders.filter((item) => item.id !== id);
  persistAndRender();
  showToast("Bestelling verwijderd");
}

document.querySelector("#new-order-button").addEventListener("click", openNewDialog);
document.querySelector("#view-all-button").addEventListener("click", () => {
  searchInput.value = "";
  statusFilter.value = "all";
  renderOrders();
  document.querySelector("#bestellingen").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
document.querySelector("#cancel-dialog").addEventListener("click", () => dialog.close());
searchInput.addEventListener("input", renderOrders);
statusFilter.addEventListener("change", renderOrders);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = Object.fromEntries(new FormData(form));
  input.quantity = Number(input.quantity);
  const result = validateOrder(input);
  if (!result.valid) {
    errorBox.textContent = Object.values(result.errors)[0];
    errorBox.hidden = false;
    return;
  }
  const id = document.querySelector("#order-id").value;
  if (id) {
    orders = orders.map((order) => order.id === id ? { ...order, ...result.value } : order);
    showToast("Bestelling aangepast");
  } else {
    orders.push({ id: crypto.randomUUID(), ...result.value });
    showToast("Bestelling toegevoegd");
  }
  persistAndRender();
  dialog.close();
});

renderOrders();

