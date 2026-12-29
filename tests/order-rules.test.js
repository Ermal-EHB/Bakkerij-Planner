import test from "node:test";
import assert from "node:assert/strict";
import { countOpenOrders, countOrdersForDate, sortOrdersByPickupDate, validateOrder } from "../src/order-rules.js";

const validOrder = { customer: "Noor Peeters", product: "Zuurdesembrood", quantity: 2, date: "2027-01-02", status: "Nieuw" };

test("accepts a complete valid order and trims names", () => {
  const result = validateOrder({ ...validOrder, customer: "  Noor Peeters  " });
  assert.equal(result.valid, true);
  assert.equal(result.value.customer, "Noor Peeters");
});

test("rejects blank customer and product", () => {
  const result = validateOrder({ ...validOrder, customer: "  ", product: "" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.customer);
  assert.ok(result.errors.product);
});

test("quantity boundaries accept 1 and 99, reject 0 and 100", () => {
  for (const quantity of [1, 99]) assert.equal(validateOrder({ ...validOrder, quantity }).valid, true);
  for (const quantity of [0, 100, 1.5]) assert.ok(validateOrder({ ...validOrder, quantity }).errors.quantity);
});

test("rejects invalid date and unknown status", () => {
  const result = validateOrder({ ...validOrder, date: "2027-02-31", status: "Maybe" });
  assert.ok(result.errors.date);
  assert.ok(result.errors.status);
});

test("sorts by pickup date then customer without mutating input", () => {
  const input = [{ ...validOrder, customer: "Zed", date: "2027-01-03" }, { ...validOrder, customer: "Aya" }];
  const result = sortOrdersByPickupDate(input);
  assert.deepEqual(result.map((order) => order.customer), ["Aya", "Zed"]);
  assert.equal(input[0].customer, "Zed");
});

test("counts today's pickups and orders still to prepare", () => {
  const orders = [{ ...validOrder, status: "Klaar" }, { ...validOrder, date: "2027-01-03", status: "Afgehaald" }, { ...validOrder, date: "2027-01-04", status: "Nieuw" }];
  assert.equal(countOrdersForDate(orders, "2027-01-02"), 1);
  assert.equal(countOpenOrders(orders), 1);
});

