import { type Language, type Localized, localeOf, strings } from "./i18n";
import type { Place } from "./map";
import { formatPrice } from "./price";
import type { Season } from "./season";
import type { Tone } from "./theme";
import { groupVenues, type Venue } from "./venues";

export type VarnaEvent = {
  id: string;
  tone: Tone;
  /** Where it is on the map of Varna; events in one building share a place. */
  place: Place;
  /** The seasons this event is on in. */
  seasons: Season[];
  title: Localized;
  kind: Localized;
  venue: Localized;
  address: Localized;
  /** Days from today to the next time it is on. */
  dayOffset: number;
  /** Days from today it is on again after that, soonest first. */
  alsoOn: number[];
  /** 24-hour start time, "HH:MM". */
  time: string;
  /** Ticket price in euro; 0 is free entry. */
  price: number;
  about: Localized;
  photo: number;
};

// Sample programme: the venues are real places in Varna, the events, times and prices are examples.
export const events: VarnaEvent[] = [
  {
    id: "roman-baths-tour",
    place: { latitude: 43.2002577, longitude: 27.9181635 },
    tone: "day",
    seasons: ["spring", "summer", "autumn"],
    title: {
      en: "Roman Baths guided walk",
      bg: "Разходка с екскурзовод в Римските терми",
    },
    kind: {
      en: "Guided tour",
      bg: "Обиколка",
    },
    venue: {
      en: "Roman Thermae",
      bg: "Римски терми",
    },
    address: {
      en: "ul. San Stefano, Old Town",
      bg: "ул. „Сан Стефано“, Стария град",
    },
    dayOffset: 0,
    alsoOn: [2, 4],
    time: "10:00",
    price: 6,
    about: {
      en: "An hour among the brick arches of one of the largest Roman bath complexes in Europe, with a guide who brings second-century Odessos to life.",
      bg: "Един час сред тухлените арки на един от най-големите римски термални комплекси в Европа, с екскурзовод, който съживява Одесос от II век.",
    },
    photo: require("../assets/events/thermae.jpg"),
  },
  {
    id: "gold-of-varna",
    place: { latitude: 43.2075598, longitude: 27.9152164 },
    tone: "day",
    seasons: ["winter", "spring", "summer", "autumn"],
    title: {
      en: "The Gold of Varna",
      bg: "Златото на Варна",
    },
    kind: {
      en: "Exhibition",
      bg: "Изложба",
    },
    venue: {
      en: "Archaeological Museum",
      bg: "Археологически музей",
    },
    address: {
      en: "bul. Maria Luiza 41",
      bg: "бул. „Мария Луиза“ 41",
    },
    dayOffset: 0,
    alsoOn: [1, 2, 3],
    time: "11:00",
    price: 5,
    about: {
      en: "The oldest worked gold in the world, found in the Varna Necropolis, shown alongside Thracian and Roman treasures from the region.",
      bg: "Най-старото обработено злато в света, открито във Варненския некропол, заедно с тракийски и римски съкровища от региона.",
    },
    photo: require("../assets/events/gold.jpg"),
  },
  {
    id: "dolphin-show",
    place: { latitude: 43.2126971, longitude: 27.9434314 },
    tone: "day",
    seasons: ["winter", "spring", "summer", "autumn"],
    title: {
      en: "Dolphin show",
      bg: "Шоу с делфини",
    },
    kind: {
      en: "Family",
      bg: "За семейства",
    },
    venue: {
      en: "Dolphinarium Varna",
      bg: "Делфинариум Варна",
    },
    address: {
      en: "Sea Garden",
      bg: "Морската градина",
    },
    dayOffset: 0,
    alsoOn: [1, 2, 3],
    time: "12:00",
    price: 15,
    about: {
      en: "Forty minutes of leaps, songs and games with the dolphins, in the pool at the northern end of the Sea Garden.",
      bg: "Четиридесет минути скокове, песни и игри с делфините в басейна в северния край на Морската градина.",
    },
    photo: require("../assets/events/dolphins.jpg"),
  },
  {
    id: "sea-garden-walk",
    place: { latitude: 43.2034799, longitude: 27.9225423 },
    tone: "day",
    seasons: ["spring", "summer", "autumn"],
    title: {
      en: "Sea Garden and lighthouse walk",
      bg: "Разходка в Морската градина до фара",
    },
    kind: {
      en: "Walk",
      bg: "Разходка",
    },
    venue: {
      en: "Sea Garden main entrance",
      bg: "Главен вход на Морската градина",
    },
    address: {
      en: "bul. Slivnitsa",
      bg: "бул. „Сливница“",
    },
    dayOffset: 1,
    alsoOn: [3, 5],
    time: "10:30",
    price: 0,
    about: {
      en: "A gentle walk along the seafront park, from the sundial at the entrance to the view over the harbour and its lighthouse.",
      bg: "Спокойна разходка из крайморския парк – от слънчевия часовник на входа до гледката към пристанището и фара.",
    },
    photo: require("../assets/events/seagarden.jpg"),
  },
  {
    id: "puppet-matinee",
    place: { latitude: 43.2036551, longitude: 27.913956 },
    tone: "day",
    seasons: ["autumn", "winter", "spring"],
    title: {
      en: "The Fox and the Rooster",
      bg: "Лисицата и петелът",
    },
    kind: {
      en: "Puppet theatre",
      bg: "Куклен театър",
    },
    venue: {
      en: "State Puppet Theatre",
      bg: "Държавен куклен театър",
    },
    address: {
      en: "ul. Dragoman 4",
      bg: "ул. „Драгоман“ 4",
    },
    dayOffset: 2,
    alsoOn: [3, 9],
    time: "11:00",
    price: 4,
    about: {
      en: "A bright, funny matinee for children aged three and up, played with hand-carved marionettes.",
      bg: "Весело и цветно утринно представление за деца над три години, изиграно с ръчно изработени марионетки.",
    },
    photo: require("../assets/events/puppets.jpg"),
  },
  {
    id: "christmas-market",
    place: { latitude: 43.2052411, longitude: 27.9099665 },
    tone: "day",
    seasons: ["winter"],
    title: {
      en: "Christmas market",
      bg: "Коледен базар",
    },
    kind: {
      en: "Market",
      bg: "Базар",
    },
    venue: {
      en: "Cathedral square",
      bg: "Площада пред Катедралата",
    },
    address: {
      en: "pl. Sv. Sv. Kiril i Metodiy",
      bg: "пл. „Св. св. Кирил и Методий“",
    },
    dayOffset: 1,
    alsoOn: [2, 3, 4],
    time: "11:00",
    price: 0,
    about: {
      en: "Wooden stalls with mulled wine, honey, handmade gifts and roasted chestnuts in front of the Cathedral.",
      bg: "Дървени къщички с греяно вино, мед, ръчно изработени подаръци и печени кестени пред Катедралата.",
    },
    photo: require("../assets/events/market.jpg"),
  },
  {
    id: "bay-sailing",
    place: { latitude: 43.1965814, longitude: 27.9183581 },
    tone: "day",
    seasons: ["summer"],
    title: {
      en: "Sailing in Varna Bay",
      bg: "С платноходка във Варненския залив",
    },
    kind: {
      en: "On the water",
      bg: "На вода",
    },
    venue: {
      en: "Sea Station",
      bg: "Морска гара",
    },
    address: {
      en: "Port of Varna",
      bg: "Пристанище Варна",
    },
    dayOffset: 1,
    alsoOn: [2, 4],
    time: "11:00",
    price: 35,
    about: {
      en: "Two hours under sail along the coast, with a swim stop off the beach.",
      bg: "Два часа под платна покрай брега, със спирка за плуване край плажа.",
    },
    photo: require("../assets/events/sailing.jpg"),
  },
  {
    id: "la-traviata",
    place: { latitude: 43.2035052, longitude: 27.912229 },
    tone: "night",
    seasons: ["autumn", "winter", "spring"],
    title: {
      en: "La Traviata",
      bg: "Травиата",
    },
    kind: {
      en: "Opera",
      bg: "Опера",
    },
    venue: {
      en: "State Opera Varna",
      bg: "Държавна опера Варна",
    },
    address: {
      en: "pl. Nezavisimost 1",
      bg: "пл. „Независимост“ 1",
    },
    dayOffset: 0,
    alsoOn: [4],
    time: "19:00",
    price: 20,
    about: {
      en: "Verdi's opera in three acts, sung in Italian with the orchestra and chorus of the State Opera.",
      bg: "Операта на Верди в три действия, на италиански език, с оркестъра и хора на Държавната опера.",
    },
    photo: require("../assets/events/opera.jpg"),
  },
  {
    id: "jazz-after-dark",
    place: { latitude: 43.2069795, longitude: 27.9194528 },
    tone: "night",
    seasons: ["winter", "spring", "summer", "autumn"],
    title: {
      en: "Jazz after dark",
      bg: "Джаз по тъмно",
    },
    kind: {
      en: "Concert",
      bg: "Концерт",
    },
    venue: {
      en: "City Art Gallery",
      bg: "Градска художествена галерия",
    },
    address: {
      en: "ul. Lyuben Karavelov 1",
      bg: "ул. „Любен Каравелов“ 1",
    },
    dayOffset: 0,
    alsoOn: [2, 7],
    time: "21:00",
    price: 10,
    about: {
      en: "A saxophone and double bass duo plays standards and Balkan-tinged originals in a candle-lit room.",
      bg: "Дует саксофон и контрабас свири джаз стандарти и авторска музика с балкански привкус в зала, осветена от свещи.",
    },
    photo: require("../assets/events/jazz.jpg"),
  },
  {
    id: "the-seagull",
    place: { latitude: 43.2035052, longitude: 27.912229 },
    tone: "night",
    seasons: ["autumn", "winter", "spring"],
    title: {
      en: "The Seagull",
      bg: "Чайка",
    },
    kind: {
      en: "Theatre",
      bg: "Театър",
    },
    venue: {
      en: "Stoyan Bachvarov Drama Theatre",
      bg: "Драматичен театър „Стоян Бъчваров“",
    },
    address: {
      en: "pl. Nezavisimost 1",
      bg: "пл. „Независимост“ 1",
    },
    dayOffset: 1,
    alsoOn: [3, 6],
    time: "19:00",
    price: 12,
    about: {
      en: "Chekhov's play about love and art by the water, on the main stage of Varna's drama theatre.",
      bg: "Пиесата на Чехов за любовта и изкуството край водата, на голямата сцена на варненския драматичен театър.",
    },
    photo: require("../assets/events/drama.jpg"),
  },
  {
    id: "symphony-evening",
    place: { latitude: 43.2044449, longitude: 27.9223053 },
    tone: "night",
    seasons: ["autumn", "winter", "spring"],
    title: {
      en: "Symphony evening",
      bg: "Симфонична вечер",
    },
    kind: {
      en: "Concert",
      bg: "Концерт",
    },
    venue: {
      en: "Festival and Congress Centre",
      bg: "Фестивален и конгресен център",
    },
    address: {
      en: "bul. Slivnitsa 2",
      bg: "бул. „Сливница“ 2",
    },
    dayOffset: 1,
    alsoOn: [8],
    time: "19:30",
    price: 15,
    about: {
      en: "Dvořák and Tchaikovsky with the full orchestra, a few steps from the entrance to the Sea Garden.",
      bg: "Дворжак и Чайковски с целия оркестър, на няколко крачки от входа на Морската градина.",
    },
    photo: require("../assets/events/symphony.jpg"),
  },
  {
    id: "the-nutcracker",
    place: { latitude: 43.2035052, longitude: 27.912229 },
    tone: "night",
    seasons: ["winter"],
    title: {
      en: "The Nutcracker",
      bg: "Лешникотрошачката",
    },
    kind: {
      en: "Ballet",
      bg: "Балет",
    },
    venue: {
      en: "State Opera Varna",
      bg: "Държавна опера Варна",
    },
    address: {
      en: "pl. Nezavisimost 1",
      bg: "пл. „Независимост“ 1",
    },
    dayOffset: 2,
    alsoOn: [3, 5],
    time: "19:00",
    price: 18,
    about: {
      en: "Tchaikovsky's winter ballet for the whole family, with the opera's orchestra.",
      bg: "Зимният балет на Чайковски за цялото семейство, с оркестъра на операта.",
    },
    photo: require("../assets/events/nutcracker.jpg"),
  },
  {
    id: "carmen-summer-theatre",
    place: { latitude: 43.2067958, longitude: 27.9268488 },
    tone: "night",
    seasons: ["summer"],
    title: {
      en: "Carmen under the stars",
      bg: "Кармен под звездите",
    },
    kind: {
      en: "Open-air opera",
      bg: "Опера на открито",
    },
    venue: {
      en: "Summer Theatre",
      bg: "Летен театър",
    },
    address: {
      en: "Sea Garden",
      bg: "Морската градина",
    },
    dayOffset: 0,
    alsoOn: [3],
    time: "21:00",
    price: 25,
    about: {
      en: "Bizet's opera on the open-air stage among the trees of the Sea Garden.",
      bg: "Операта на Бизе на откритата сцена сред дърветата на Морската градина.",
    },
    photo: require("../assets/events/summertheatre.jpg"),
  },
  {
    id: "beach-concert",
    place: { latitude: 43.2033849, longitude: 27.9252485 },
    tone: "night",
    seasons: ["summer"],
    title: {
      en: "Sunset concert on the beach",
      bg: "Концерт по залез на плажа",
    },
    kind: {
      en: "Concert",
      bg: "Концерт",
    },
    venue: {
      en: "Central Beach",
      bg: "Централен плаж",
    },
    address: {
      en: "Kraybrezhna aleya",
      bg: "Крайбрежна алея",
    },
    dayOffset: 1,
    alsoOn: [3, 5],
    time: "20:30",
    price: 0,
    about: {
      en: "Guitar and violin by the water as the light goes; bring something to sit on.",
      bg: "Китара и цигулка край водата, докато се стъмва; носете си нещо за сядане.",
    },
    photo: require("../assets/events/beachconcert.jpg"),
  },
  {
    id: "club-night",
    place: { latitude: 43.1985617, longitude: 27.9219012 },
    tone: "night",
    seasons: ["summer"],
    title: {
      en: "Seaside club night",
      bg: "Клубна нощ край морето",
    },
    kind: {
      en: "Nightlife",
      bg: "Нощен живот",
    },
    venue: {
      en: "South Beach",
      bg: "Южен плаж",
    },
    address: {
      en: "Kraybrezhna aleya",
      bg: "Крайбрежна алея",
    },
    dayOffset: 2,
    alsoOn: [3, 9],
    time: "23:00",
    price: 10,
    about: {
      en: "House and disco until the early hours, with the terrace open to the sea.",
      bg: "Хаус и диско до ранни зори, с тераса, отворена към морето.",
    },
    photo: require("../assets/events/club.jpg"),
  },
];

/** A page's events for the season it is in Varna, soonest first. */
export function eventsFor(tone: Tone, season: Season): VarnaEvent[] {
  return events
    .filter((event) => event.tone === tone && event.seasons.includes(season))
    .sort((a, b) => a.dayOffset - b.dayOffset || a.time.localeCompare(b.time));
}

/** The places on the programme with their events; with a season, only what is on in that season. */
export function venues(season?: Season): Venue<VarnaEvent>[] {
  return groupVenues(events, season);
}

export function findEvent(id: string): VarnaEvent | undefined {
  return events.find((event) => event.id === id);
}

/** When an event starts, counted from `now`; `dayOffset` picks a later day of its schedule. */
export function startOf(event: VarnaEvent, now: Date, dayOffset: number = event.dayOffset): Date {
  const [hours, minutes] = event.time.split(":").map(Number);
  const start = new Date(now);
  start.setDate(start.getDate() + dayOffset);
  start.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  return start;
}

/** "Today · 10:00", "Tomorrow · 19:00" or "Sun 13 Dec · 23:00", in the given language. */
export function whenLabel(event: VarnaEvent, now: Date, language: Language, dayOffset: number = event.dayOffset): string {
  const day =
    dayOffset === 0
      ? strings.today[language]
      : dayOffset === 1
        ? strings.tomorrow[language]
        : startOf(event, now, dayOffset).toLocaleDateString(localeOf(language), { weekday: "short", day: "numeric", month: "short" });
  return `${day} · ${event.time}`;
}

/** Every day an event is on, as days from today, soonest first. */
export function scheduleOf(event: VarnaEvent): number[] {
  return [event.dayOffset, ...event.alsoOn];
}

/** "€12", "12 €" or "Free", in the given language. */
export function priceLabel(event: VarnaEvent, language: Language): string {
  return formatPrice(event.price, language) ?? strings.free[language];
}

/** The first event of a tone this season that has not started yet, or the first one when all have. */
export function nextEvent(tone: Tone, season: Season, now: Date): VarnaEvent {
  const list = eventsFor(tone, season);
  return list.find((event) => startOf(event, now) > now) ?? list[0]!;
}
