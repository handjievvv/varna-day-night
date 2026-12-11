import { type Language, type Localized, localeOf, strings } from "./i18n";
import type { Tone } from "./theme";

export type VarnaEvent = {
  id: string;
  tone: Tone;
  title: Localized;
  kind: Localized;
  venue: Localized;
  address: Localized;
  /** Days from today. */
  dayOffset: number;
  /** 24-hour start time, "HH:MM". */
  time: string;
  about: Localized;
  photo: number;
};

// Sample programme: the venues are real places in Varna, the events and times are examples.
export const events: VarnaEvent[] = [
  {
    id: "roman-baths-tour",
    tone: "day",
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
    time: "10:00",
    about: {
      en: "An hour among the brick arches of one of the largest Roman bath complexes in Europe, with a guide who brings second-century Odessos to life.",
      bg: "Един час сред тухлените арки на един от най-големите римски термални комплекси в Европа, с екскурзовод, който съживява Одесос от II век.",
    },
    photo: require("../assets/events/thermae.jpg"),
  },
  {
    id: "gold-of-varna",
    tone: "day",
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
    time: "11:00",
    about: {
      en: "The oldest worked gold in the world, found in the Varna Necropolis, shown alongside Thracian and Roman treasures from the region.",
      bg: "Най-старото обработено злато в света, открито във Варненския некропол, заедно с тракийски и римски съкровища от региона.",
    },
    photo: require("../assets/events/gold.jpg"),
  },
  {
    id: "dolphin-show",
    tone: "day",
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
    time: "12:00",
    about: {
      en: "Forty minutes of leaps, songs and games with the dolphins, in the pool at the northern end of the Sea Garden.",
      bg: "Четиридесет минути скокове, песни и игри с делфините в басейна в северния край на Морската градина.",
    },
    photo: require("../assets/events/dolphins.jpg"),
  },
  {
    id: "sea-garden-walk",
    tone: "day",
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
    time: "10:30",
    about: {
      en: "A gentle walk along the seafront park, from the sundial at the entrance to the view over the harbour and its lighthouse.",
      bg: "Спокойна разходка из крайморския парк – от слънчевия часовник на входа до гледката към пристанището и фара.",
    },
    photo: require("../assets/events/seagarden.jpg"),
  },
  {
    id: "puppet-matinee",
    tone: "day",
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
    time: "11:00",
    about: {
      en: "A bright, funny matinee for children aged three and up, played with hand-carved marionettes.",
      bg: "Весело и цветно утринно представление за деца над три години, изиграно с ръчно изработени марионетки.",
    },
    photo: require("../assets/events/puppets.jpg"),
  },
  {
    id: "la-traviata",
    tone: "night",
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
    time: "19:00",
    about: {
      en: "Verdi's opera in three acts, sung in Italian with the orchestra and chorus of the State Opera.",
      bg: "Операта на Верди в три действия, на италиански език, с оркестъра и хора на Държавната опера.",
    },
    photo: require("../assets/events/opera.jpg"),
  },
  {
    id: "jazz-after-dark",
    tone: "night",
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
    time: "21:00",
    about: {
      en: "A saxophone and double bass duo plays standards and Balkan-tinged originals in a candle-lit room.",
      bg: "Дует саксофон и контрабас свири джаз стандарти и авторска музика с балкански привкус в зала, осветена от свещи.",
    },
    photo: require("../assets/events/jazz.jpg"),
  },
  {
    id: "the-seagull",
    tone: "night",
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
    time: "19:00",
    about: {
      en: "Chekhov's play about love and art by the water, on the main stage of Varna's drama theatre.",
      bg: "Пиесата на Чехов за любовта и изкуството край водата, на голямата сцена на варненския драматичен театър.",
    },
    photo: require("../assets/events/drama.jpg"),
  },
  {
    id: "symphony-evening",
    tone: "night",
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
    time: "19:30",
    about: {
      en: "Dvořák and Tchaikovsky with the full orchestra, a few steps from the entrance to the Sea Garden.",
      bg: "Дворжак и Чайковски с целия оркестър, на няколко крачки от входа на Морската градина.",
    },
    photo: require("../assets/events/symphony.jpg"),
  },
  {
    id: "club-night",
    tone: "night",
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
    time: "23:00",
    about: {
      en: "House and disco until the early hours, with the terrace open to the sea.",
      bg: "Хаус и диско до ранни зори, с тераса, отворена към морето.",
    },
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

/** "Today · 10:00", "Tomorrow · 19:00" or "Sun 13 Dec · 23:00", in the given language. */
export function whenLabel(event: VarnaEvent, now: Date, language: Language): string {
  const day =
    event.dayOffset === 0
      ? strings.today[language]
      : event.dayOffset === 1
        ? strings.tomorrow[language]
        : startOf(event, now).toLocaleDateString(localeOf(language), { weekday: "short", day: "numeric", month: "short" });
  return `${day} · ${event.time}`;
}

/** The first event of a tone that has not started yet, or the first one when all have. */
export function nextEvent(tone: Tone, now: Date): VarnaEvent {
  const list = eventsFor(tone);
  return list.find((event) => startOf(event, now) > now) ?? list[0]!;
}
