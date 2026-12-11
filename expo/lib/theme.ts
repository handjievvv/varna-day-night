import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Varna Day & Night: the app turns from daylight to night as you move from the Day page to the Night page.
// `light` is the day palette (sea-air white, harbour blue), `dark` the night palette (indigo sky, lantern orange).
// Display type is a serif, like an opera programme; photos zoom open into their event.
// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f7fafd",
    foreground: "#10214a",
    card: "#ffffff",
    cardForeground: "#10214a",
    primary: "#1d4e9e",
    primaryForeground: "#ffffff",
    secondary: "#e7ebf1",
    secondaryForeground: "#10214a",
    muted: "#e7ebf1",
    mutedForeground: "#55607a",
    destructive: "#c4221f",
    destructiveForeground: "#ffffff",
    border: "#dde3eb",
    input: "#e7ebf1",
  },
  dark: {
    background: "#0d0f2b",
    foreground: "#f4f1ff",
    card: "#191c42",
    cardForeground: "#f4f1ff",
    primary: "#ffb35c",
    primaryForeground: "#1a1030",
    secondary: "#23264f",
    secondaryForeground: "#f4f1ff",
    muted: "#23264f",
    mutedForeground: "#a9abcb",
    destructive: "#ff6b5e",
    destructiveForeground: "#1a1030",
    border: "#2c2f58",
    input: "#23264f",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

// The serif used for titles and display type.
export const displayFamily = Platform.select({ ios: "Georgia", android: "serif", default: "Georgia, 'Times New Roman', serif" });

// A page's fixed palette: the Day page is always light and the Night page always dark, whatever the phone is set to.
export type Tone = "day" | "night";
export function tonePalette(tone: Tone): ThemeColors {
  return tone === "day" ? palette.light : palette.dark;
}
