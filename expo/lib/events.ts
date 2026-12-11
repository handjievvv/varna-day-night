import type { Tone } from "./theme";

export type VarnaEvent = {
  id: string;
  tone: Tone;
  title: string;
  kind: string;
  venue: string;
  address: string;
  /** Days from today. */
  dayOffset: number;
  /** 24-hour start time, "HH:MM". */
  time: string;
  about: string;
  photo: number;
};

// Sample programme: the venues are real places in Varna, the events and times are examples.
export const events: VarnaEvent[] = [
  {
    id: "roman-baths-tour",
    tone: "day",
    title: "Roman Baths guided walk",
    kind: "Guided tour",
    venue: "Roman Thermae",
    address: "ul. San Stefano, Old Town",
    dayOffset: 0,
    time: "10:00",
    about:
      "An hour among the brick arches of one of the largest Roman bath complexes in Europe, with a guide who brings second-century Odessos to life.",
    photo: require("../assets/events/thermae.jpg"),
  },
  {
    id: "gold-of-varna",
    tone: "day",
    title: "The Gold of Varna",
    kind: "Exhibition",
    venue: "Archaeological Museum",
    address: "bul. Maria Luiza 41",
    dayOffset: 0,
    time: "11:00",
    about:
      "The oldest worked gold in the world, found in the Varna Necropolis, shown alongside Thracian and Roman treasures from the region.",
    photo: require("../assets/events/gold.jpg"),
  },
  {
    id: "dolphin-show",
    tone: "day",
    title: "Dolphin show",
    kind: "Family",
    venue: "Dolphinarium Varna",
    address: "Sea Garden",
    dayOffset: 0,
    time: "12:00",
    about:
      "Forty minutes of leaps, songs and games with the dolphins, in the pool at the northern end of the Sea Garden.",
    photo: require("../assets/events/dolphins.jpg"),
  },
  {
    id: "sea-garden-walk",
    tone: "day",
    title: "Sea Garden and lighthouse walk",
    kind: "Walk",
    venue: "Sea Garden main entrance",
    address: "bul. Slivnitsa",
    dayOffset: 1,
    time: "10:30",
    about:
      "A gentle walk along the seafront park, from the sundial at the entrance to the view over the harbour and its lighthouse.",
    photo: require("../assets/events/seagarden.jpg"),
  },
  {
    id: "puppet-matinee",
    tone: "day",
    title: "The Fox and the Rooster",
    kind: "Puppet theatre",
    venue: "State Puppet Theatre",
    address: "ul. Dragoman 4",
    dayOffset: 2,
    time: "11:00",
    about: "A bright, funny matinee for children aged three and up, played with hand-carved marionettes.",
    photo: require("../assets/events/puppets.jpg"),
  },
  {
    id: "la-traviata",
    tone: "night",
    title: "La Traviata",
    kind: "Opera",
    venue: "State Opera Varna",
    address: "pl. Nezavisimost 1",
    dayOffset: 0,
    time: "19:00",
    about: "Verdi's opera in three acts, sung in Italian with the orchestra and chorus of the State Opera.",
    photo: require("../assets/events/opera.jpg"),
  },
  {
    id: "jazz-after-dark",
    tone: "night",
    title: "Jazz after dark",
    kind: "Concert",
    venue: "City Art Gallery",
    address: "ul. Lyuben Karavelov 1",
    dayOffset: 0,
    time: "21:00",
    about: "A saxophone and double bass duo plays standards and Balkan-tinged originals in a candle-lit room.",
    photo: require("../assets/events/jazz.jpg"),
  },
  {
    id: "the-seagull",
    tone: "night",
    title: "The Seagull",
    kind: "Theatre",
    venue: "Stoyan Bachvarov Drama Theatre",
    address: "pl. Nezavisimost 1",
    dayOffset: 1,
    time: "19:00",
    about: "Chekhov's play about love and art by the water, on the main stage of Varna's drama theatre.",
    photo: require("../assets/events/drama.jpg"),
  },
  {
    id: "symphony-evening",
    tone: "night",
    title: "Symphony evening",
    kind: "Concert",
    venue: "Festival and Congress Centre",
    address: "bul. Slivnitsa 2",
    dayOffset: 1,
    time: "19:30",
    about: "Dvořák and Tchaikovsky with the full orchestra, a few steps from the entrance to the Sea Garden.",
    photo: require("../assets/events/symphony.jpg"),
  },
  {
    id: "club-night",
    tone: "night",
    title: "Seaside club night",
    kind: "Nightlife",
    venue: "South Beach",
    address: "Kraybrezhna aleya",
    dayOffset: 2,
    time: "23:00",
    about: "House and disco until the early hours, with the terrace open to the sea.",
    photo: require("../assets/events/club.jpg"),
  },
];

export function eventsFor(tone: Tone): VarnaEvent[] {
  return events.filter((event) => event.tone === tone);
}

export function findEvent(id: string): VarnaEvent | undefined {
  return events.find((event) => event.id === id);
}

/** When an event starts, counted from `now`. */
export function startOf(event: VarnaEvent, now: Date): Date {
  const [hours, minutes] = event.time.split(":").map(Number);
  const start = new Date(now);
  start.setDate(start.getDate() + event.dayOffset);
  start.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  return start;
}

/** "Today · 10:00", "Tomorrow · 19:00" or "Sun 13 Dec · 23:00". */
export function whenLabel(event: VarnaEvent, now: Date): string {
  const day =
    event.dayOffset === 0
      ? "Today"
      : event.dayOffset === 1
        ? "Tomorrow"
        : startOf(event, now).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  return `${day} · ${event.time}`;
}

/** The first event of a tone that has not started yet, or the first one when all have. */
export function nextEvent(tone: Tone, now: Date): VarnaEvent {
  const list = eventsFor(tone);
  return list.find((event) => startOf(event, now) > now) ?? list[0]!;
}
