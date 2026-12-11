import type { AndroidSymbol, SFSymbol } from "expo-symbols";
import { SymbolView } from "expo-symbols";
import { Text, View } from "react-native";

import { type Localized, useLanguage } from "@/lib/i18n";
import type { Season } from "@/lib/season";
import { symbolProps } from "@/lib/symbols";
import { space } from "@/lib/theme";
import { useVarnaSeason } from "@/lib/weather";

const seasons: Record<Season, { label: Localized; sf: SFSymbol; android: AndroidSymbol }> = {
  winter: { label: { en: "Winter in Varna", bg: "Зима във Варна" }, sf: "snowflake", android: "ac_unit" },
  spring: { label: { en: "Spring in Varna", bg: "Пролет във Варна" }, sf: "leaf", android: "local_florist" },
  summer: { label: { en: "Summer in Varna", bg: "Лято във Варна" }, sf: "sun.max", android: "light_mode" },
  autumn: { label: { en: "Autumn in Varna", bg: "Есен във Варна" }, sf: "leaf", android: "eco" },
};

/** The season the weather in Varna makes it today, with the temperature now. */
export function SeasonLine({ now, color, align = "left" }: { now: Date; color: string; align?: "left" | "center" }) {
  const language = useLanguage();
  const { season, temperature } = useVarnaSeason(now);
  const s = seasons[season];
  const text = temperature === undefined ? s.label[language] : `${s.label[language]} · ${temperature}°`;
  return (
    <View
      accessible
      accessibilityLabel={text}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: align === "center" ? "center" : "flex-start",
        gap: space.inline + 2,
      }}
    >
      <SymbolView {...symbolProps(s.sf, { android: s.android })} size={17} tintColor={color} />
      <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: "600", color }}>{text}</Text>
    </View>
  );
}
