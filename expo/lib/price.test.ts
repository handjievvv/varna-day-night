import { expect, test } from "bun:test";

import { formatPrice } from "./price";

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
