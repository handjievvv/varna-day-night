import { expect, test } from "bun:test";

import { formatAverage, formatPrice } from "./price";

test("a price is in euro, written the way each language writes it", () => {
  expect(formatPrice(12, "en")).toBe("€12");
  expect(formatPrice(12, "bg")).toBe("12 €");
  expect(formatPrice(7.5, "en")).toBe("€7.50");
  expect(formatPrice(7.5, "bg")).toBe("7,50 €");
});

test("a price of zero is free entry, not a number", () => {
  expect(formatPrice(0, "en")).toBeNull();
  expect(formatPrice(0, "bg")).toBeNull();
});

test("a restaurant or bar shows an average price per person, marked as approximate", () => {
  expect(formatAverage(22, "en")).toBe("~€22");
  expect(formatAverage(22, "bg")).toBe("~22 €");
});
