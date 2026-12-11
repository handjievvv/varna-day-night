import { expect, test } from "bun:test";

import { calendarSeason, seasonFor } from "./season";

const december = new Date(2026, 11, 11);
const april = new Date(2026, 3, 11);
const october = new Date(2026, 9, 11);

test("a cold day is winter whatever the month", () => {
  expect(seasonFor(3.1, december)).toBe("winter");
  expect(seasonFor(7, april)).toBe("winter");
});

test("a hot day is summer whatever the month", () => {
  expect(seasonFor(20, october)).toBe("summer");
  expect(seasonFor(27, april)).toBe("summer");
});

test("a mild day is spring early in the year and autumn late in it", () => {
  expect(seasonFor(14, april)).toBe("spring");
  expect(seasonFor(14, october)).toBe("autumn");
  expect(seasonFor(12, december)).toBe("autumn");
});

test("without weather the calendar decides", () => {
  expect(calendarSeason(december)).toBe("winter");
  expect(calendarSeason(april)).toBe("spring");
  expect(calendarSeason(new Date(2026, 6, 1))).toBe("summer");
  expect(calendarSeason(october)).toBe("autumn");
});
