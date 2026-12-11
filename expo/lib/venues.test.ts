import { expect, test } from "bun:test";

import { groupVenues } from "./venues";

const opera = { latitude: 43.2036, longitude: 27.9118 };
const beach = { latitude: 43.2049, longitude: 27.9247 };
const programme = [
  { id: "traviata", place: opera, tone: "night" as const, seasons: ["winter" as const, "spring" as const], time: "19:00" },
  { id: "puppets", place: opera, tone: "day" as const, seasons: ["summer" as const], time: "11:00" },
  { id: "sunset", place: beach, tone: "night" as const, seasons: ["summer" as const], time: "20:00" },
];

test("a season's map shows only the places with events in that season", () => {
  const winter = groupVenues(programme, "winter");
  expect(winter.map((venue) => venue.events.map((event) => event.id))).toEqual([["traviata"]]);
  expect(winter[0]!.tones).toEqual(["night"]);

  const summer = groupVenues(programme, "summer");
  expect(summer.map((venue) => venue.events.map((event) => event.id))).toEqual([["puppets"], ["sunset"]]);
});

test("a season with nothing on has no places", () => {
  expect(groupVenues(programme, "autumn")).toEqual([]);
});

test("without a season every place is there, events in one building sharing a pin", () => {
  const all = groupVenues(programme);
  expect(all).toHaveLength(2);
  expect(all[0]!.events.map((event) => event.id)).toEqual(["puppets", "traviata"]);
  expect(all[0]!.tones).toEqual(["day", "night"]);
});
