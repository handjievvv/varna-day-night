import { Image } from "expo-image";
import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FlatList, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SeasonPicker } from "@/components/SeasonPicker";
import { SeasonLine } from "@/components/SeasonLine";
import { SeasonSky } from "@/components/SeasonSky";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { useNow } from "@/components/native";
import { DisplayText } from "@/components/ui/DisplayText";
import { ZoomLink } from "@/components/ui/ZoomLink";
import { eventsFor, priceLabel, type VarnaEvent, whenLabel } from "@/lib/events";
import { localeOf, type Localized, strings, useLanguage } from "@/lib/i18n";
import { readable } from "@/lib/layout";
import { useSeason } from "@/lib/seasonChoice";
import { displayFamily, radius, seasonLook, space, type Tone, tonePalette } from "@/lib/theme";

const titles: Record<Tone, Localized> = { day: strings.byDay, night: strings.afterDark };

/** One page of events in its own light: the Day page is always light, the Night page always dark. */
export function EventList({ tone }: { tone: Tone }) {
  const c = tonePalette(tone);
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const focused = useIsFocused();
  const now = useNow("minute");
  const language = useLanguage();
  const season = useSeason(now);
  const look = seasonLook(season, c);
  const today = now.toLocaleDateString(localeOf(language), { weekday: "long", day: "numeric", month: "long" });

  const renderItem = ({ item }: { item: VarnaEvent }) => (
    <ZoomLink
      href={{ pathname: "/event/[id]", params: { id: item.id } }}
      accessibilityLabel={`${item.title[language]}, ${whenLabel(item, now, language)}, ${item.venue[language]}, ${priceLabel(item, language)}`}
      style={{ marginBottom: space.group }}
    >
      <View>
        <Image
          source={item.photo}
          contentFit="cover"
          transition={200}
          style={{ width: "100%", aspectRatio: 4 / 3, borderRadius: radius.card, backgroundColor: c.muted }}
        />
        <View
          style={{
            position: "absolute",
            right: space.item,
            bottom: space.item,
            minHeight: 32,
            justifyContent: "center",
            paddingHorizontal: space.item,
            borderRadius: 16,
            backgroundColor: look.fill,
          }}
        >
          <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: "700", color: look.on }}>{priceLabel(item, language)}</Text>
        </View>
      </View>
      <View style={{ marginTop: space.item, gap: space.inline }}>
        <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: "600", color: c.primary }}>
          {whenLabel(item, now, language)} · {item.kind[language]}
        </Text>
        <Text style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily, color: c.foreground }}>
          {item.title[language]}
        </Text>
        <Text style={{ fontSize: 15, lineHeight: 20, color: c.mutedForeground }}>
          {item.venue[language]}
        </Text>
      </View>
    </ZoomLink>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      {focused ? <StatusBar style={tone === "day" ? "dark" : "light"} /> : null}
      <SeasonSky season={season} colors={c} />
      <FlatList
        data={eventsFor(tone, season)}
        extraData={`${language}-${season}`}
        style={{ backgroundColor: "transparent" }}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          ...readable,
          paddingHorizontal: space.margin,
          paddingTop: (Platform.OS === "ios" ? 0 : insets.top) + space.inset,
          paddingBottom: clearance,
        }}
        ListHeaderComponent={
          <View style={{ marginBottom: space.group }}>
            <Text style={{ fontSize: 15, lineHeight: 20, color: c.mutedForeground }}>{today} · {strings.varna[language]}</Text>
            <DisplayText size={52} weight="700" family={displayFamily} letterSpacing={-1} style={{ color: c.foreground, lineHeight: 62 }}>
              {titles[tone][language]}
            </DisplayText>
            <SeasonLine now={now} color={c.primary} />
            <View style={{ marginTop: space.inset }}>
              <SeasonPicker value={season} colors={c} />
            </View>
          </View>
        }
      />
    </View>
  );
}
