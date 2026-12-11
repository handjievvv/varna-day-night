import type { AndroidSymbol, SFSymbol } from "expo-symbols";

import { type Localized, strings } from "./i18n";

export type AppTab = {
  name: string;
  title: Localized;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

// The app's four pages, in order. Both tab layouts map over this list.
export const tabs: AppTab[] = [
  { name: "index", title: strings.varna, sf: { default: "house", selected: "house.fill" }, md: "home", web: "home" },
  { name: "day", title: strings.day, sf: { default: "sun.max", selected: "sun.max.fill" }, md: "light_mode", web: "light_mode" },
  { name: "night", title: strings.night, sf: { default: "moon.stars", selected: "moon.stars.fill" }, md: "dark_mode", web: "dark_mode" },
  { name: "map", title: strings.map, sf: { default: "map", selected: "map.fill" }, md: "map", web: "map" },
];
