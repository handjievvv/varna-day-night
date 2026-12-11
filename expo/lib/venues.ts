import type { Place } from "./map";
import type { Season } from "./season";
import type { Tone } from "./theme";

type Placed = { place: Place; tone: Tone; seasons: Season[]; time: string };

/** One pin on the map: a building and everything on there, by day or by night. */
export type Venue<E extends Placed> = { key: string; place: Place; tones: Tone[]; events: E[] };

/**
 * Events grouped by place: day ones first, then by start time. With a season, only the places and events on in
 * that season; without one, every place.
 */
export function groupVenues<E extends Placed>(events: E[], season?: Season): Venue<E>[] {
  const byPlace = new Map<string, Venue<E>>();
  for (const event of events) {
    if (season && !event.seasons.includes(season)) continue;
    const key = `${event.place.latitude},${event.place.longitude}`;
    const venue = byPlace.get(key) ?? { key, place: event.place, tones: [], events: [] };
    if (!venue.tones.includes(event.tone)) venue.tones.push(event.tone);
    venue.events.push(event);
    byPlace.set(key, venue);
  }
  for (const venue of byPlace.values()) {
    venue.tones.sort();
    venue.events.sort((a, b) => a.tone.localeCompare(b.tone) || a.time.localeCompare(b.time));
  }
  return [...byPlace.values()];
}
