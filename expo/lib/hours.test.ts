import { expect, test } from "bun:test";

import { hoursOn, hoursText } from "./hours";

const hours = { weekdays: ["11:00", "23:00"] as [string, string], weekend: ["10:00", "02:00"] as [string, string] };

test("Monday to Friday show the weekday opening hours", () => {
  expect(hoursText(hoursOn(hours, new Date(2026, 11, 14)))).toBe("11:00–23:00"); // a Monday
  expect(hoursText(hoursOn(hours, new Date(2026, 11, 18)))).toBe("11:00–23:00"); // a Friday
});

test("Saturday and Sunday show the weekend opening hours", () => {
  expect(hoursText(hoursOn(hours, new Date(2026, 11, 12)))).toBe("10:00–02:00"); // a Saturday
  expect(hoursText(hoursOn(hours, new Date(2026, 11, 13)))).toBe("10:00–02:00"); // a Sunday
});
