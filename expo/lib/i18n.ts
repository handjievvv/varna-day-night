import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

export type Language = "en" | "bg";
/** A text in both of the app's languages. */
export type Localized = Record<Language, string>;

export const languages: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "bg", label: "Български" },
];

const STORAGE_KEY = "language";
const locales: Record<Language, string> = { en: "en-GB", bg: "bg-BG" };

let current: Language = "en";
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

AsyncStorage.getItem(STORAGE_KEY)
  .then((saved) => {
    if (saved === "en" || saved === "bg") current = saved;
  })
  .catch(() => undefined)
  .finally(() => {
    loaded = true;
    emit();
  });

export function setLanguage(language: Language) {
  if (language === current) return;
  current = language;
  emit();
  void AsyncStorage.setItem(STORAGE_KEY, language).catch(() => undefined);
}

/** The language the app is shown in; English until the person picks Bulgarian. */
export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

/** False for the few milliseconds it takes to read the saved language. */
export function useLanguageReady(): boolean {
  return useSyncExternalStore(subscribe, () => loaded, () => loaded);
}

export function localeOf(language: Language): string {
  return locales[language];
}

// Every text the app shows outside the events themselves.
export const strings = {
  tagline: { en: "Culture, theatre, opera, concerts and nightlife", bg: "Култура, театър, опера, концерти и нощен живот" },
  byDay: { en: "By day", bg: "През деня" },
  afterDark: { en: "After dark", bg: "След залез" },
  next: { en: "Next", bg: "Следва" },
  exampleProgramme: { en: "Example programme", bg: "Примерна програма" },
  language: { en: "Language", bg: "Език" },
  today: { en: "Today", bg: "Днес" },
  tomorrow: { en: "Tomorrow", bg: "Утре" },
  getDirections: { en: "Get directions", bg: "Упътване" },
  eventGone: { en: "This event is no longer in the programme.", bg: "Това събитие вече не е в програмата." },
  seeWhatsOn: { en: "See what's on", bg: "Виж програмата" },
  notFound: { en: "Screen not found", bg: "Страницата не е намерена" },
  goHome: { en: "Go to home screen", bg: "Към началото" },
  season: { en: "Season", bg: "Сезон" },
  winter: { en: "Winter", bg: "Зима" },
  spring: { en: "Spring", bg: "Пролет" },
  summer: { en: "Summer", bg: "Лято" },
  autumn: { en: "Autumn", bg: "Есен" },
  varna: { en: "Varna", bg: "Варна" },
  day: { en: "Day", bg: "Ден" },
  night: { en: "Night", bg: "Нощ" },
  map: { en: "Map", bg: "Карта" },
  mapOfVarna: { en: "Map of Varna", bg: "Карта на Варна" },
  mapHint: { en: "Pick a season, then tap a place to see what's on there, or where to eat and drink.", bg: "Изберете сезон и докоснете място, за да видите какво има там и къде да хапнете и пийнете." },
  allYear: { en: "All year", bg: "Целогодишно" },
  zoomIn: { en: "Zoom in", bg: "Приближи" },
  zoomOut: { en: "Zoom out", bg: "Отдалечи" },
  close: { en: "Close", bg: "Затвори" },
  price: { en: "Price", bg: "Цена" },
  free: { en: "Free", bg: "Безплатно" },
  schedule: { en: "Schedule", bg: "График" },
  openingHours: { en: "Opening hours", bg: "Работно време" },
  perPerson: { en: "Average per person", bg: "Средно на човек" },
  weekdays: { en: "Monday – Friday", bg: "Понеделник – петък" },
  weekend: { en: "Saturday – Sunday", bg: "Събота – неделя" },
  mapCredit: { en: "© OpenStreetMap contributors", bg: "© участници в OpenStreetMap" },
} satisfies Record<string, Localized>;
