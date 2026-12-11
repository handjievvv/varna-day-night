import { Pressable, Text, View } from "react-native";

import { type Localized, strings, useLanguage } from "@/lib/i18n";
import type { Season } from "@/lib/season";
import { chooseSeason } from "@/lib/seasonChoice";
import { innerRadius, radius, type ThemeColors } from "@/lib/theme";

const options: { value: Season; label: Localized }[] = [
  { value: "winter", label: strings.winter },
  { value: "spring", label: strings.spring },
  { value: "summer", label: strings.summer },
  { value: "autumn", label: strings.autumn },
];

/** The four seasons as options; picking one shows that season's events. Colours come from the page it sits on. */
export function SeasonPicker({ value, colors }: { value: Season; colors: ThemeColors }) {
  const language = useLanguage();
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={strings.season[language]}
      style={{ flexDirection: "row", padding: 2, borderRadius: radius.control, backgroundColor: colors.muted }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            aria-selected={selected}
            onPress={() => chooseSeason(option.value)}
            className="active:opacity-80"
            style={{
              flex: 1,
              minHeight: 44,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: innerRadius(radius.control, 2),
              backgroundColor: selected ? colors.primary : "transparent",
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                fontSize: 15,
                lineHeight: 20,
                fontWeight: selected ? "600" : "400",
                color: selected ? colors.primaryForeground : colors.foreground,
              }}
            >
              {option.label[language]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
