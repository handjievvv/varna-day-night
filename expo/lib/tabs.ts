import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export type AppTab = {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

// The app's three pages, in order. Both tab layouts map over this list.
export const tabs: AppTab[] = [
  { name: "index", title: "Varna", sf: { default: "house", selected: "house.fill" }, md: "home", web: "home" },
  { name: "day", title: "Day", sf: { default: "sun.max", selected: "sun.max.fill" }, md: "light_mode", web: "light_mode" },
  { name: "night", title: "Night", sf: { default: "moon.stars", selected: "moon.stars.fill" }, md: "dark_mode", web: "dark_mode" },
];
