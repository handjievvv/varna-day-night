import { Link, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useMemo, useRef, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { SeasonPicker } from "@/components/SeasonPicker";
import { PinMark, VarnaMap, type VarnaMapHandle } from "@/components/VarnaMap";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { priceLabel, type VarnaEvent, venues, whenLabel } from "@/lib/events";
import { type Language, type Localized, strings, useLanguage } from "@/lib/i18n";
import { readable } from "@/lib/layout";
import { useNow } from "@/components/native";
import type { Season } from "@/lib/season";
import { useSeason } from "@/lib/seasonChoice";
import { symbolProps } from "@/lib/symbols";
import { displayFamily, hairline, space, type Tone, useThemeColors } from "@/lib/theme";

const seasonOrder: Season[] = ["winter", "spring", "summer", "autumn"];
const toneNames: Record<Tone, Localized> = { day: strings.day, night: strings.night };

/** "Winter, Spring" or "All year": the seasons an event is on in. */
function seasonsLabel(event: VarnaEvent, language: Language): string {
  if (event.seasons.length === seasonOrder.length) return strings.allYear[language];
  return seasonOrder
    .filter((season) => event.seasons.includes(season))
    .map((season) => strings[season][language])
    .join(", ");
}

/** The map of Varna with the places on the programme in the chosen season, day and night. */
export default function MapScreen() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const focused = useIsFocused();
  const language = useLanguage();
  const map = useRef<VarnaMapHandle>(null);
  const now = useNow("minute");
  const season = useSeason(now);
  // The opening view takes in every place of the year, so the map holds still when the season changes.
  const frame = useMemo(() => venues().map((venue) => venue.place), []);
  const places = useMemo(() => venues(season), [season]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const selected = places.find((place) => place.key === selectedKey);

  const pins = useMemo(
    () =>
      places.map((place) => ({
        key: place.key,
        place: place.place,
        tones: place.tones,
        label: [...new Set(place.events.map((event) => event.venue[language]))].join(", "),
      })),
    [places, language],
  );
  // Quick view's bar floats over the page; the phones' own bars are already inside the safe area below.
  const barRoom = Platform.OS === "web" ? Math.max(0, clearance - insets.bottom) : 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.muted }}>
      {focused ? <StatusBar style="dark" /> : null}
      <VarnaMap
        ref={map}
        pins={pins}
        frame={frame}
        selectedKey={selectedKey}
        onSelect={setSelectedKey}
        ground={colors.muted}
        padding={{ top: insets.top + space.pause + 64, right: space.pause, bottom: 300, left: space.pause }}
      />
      {/* Anchored to the top only, like the card below, so the map between them stays free. */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          pointerEvents: "box-none",
          paddingTop: insets.top + space.stack,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={{ ...readable, pointerEvents: "box-none", paddingHorizontal: space.inset }}>
          <View className="rounded-card bg-card" style={{ padding: space.inline }}>
            <SeasonPicker value={season} colors={colors} />
          </View>
        </View>
      </View>
      {/* Anchored to the bottom only, so the map above it stays free to drag and tap. */}
      <SafeAreaView style={{ position: "absolute", left: 0, right: 0, bottom: 0, pointerEvents: "box-none" }}>
        <View
          style={{
            ...readable,
            pointerEvents: "box-none",
            paddingHorizontal: space.inset,
            paddingBottom: barRoom + space.inset,
            gap: space.item,
          }}
        >
          <View style={{ pointerEvents: "box-none", flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
            <View className="rounded-full bg-card px-stack" style={{ paddingVertical: 2 }}>
              <Text className="text-muted-foreground" style={{ fontSize: 13, lineHeight: 18 }}>
                {strings.mapCredit[language]}
              </Text>
            </View>
            <View className="overflow-hidden rounded-card bg-card">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={strings.zoomIn[language]}
                onPress={() => map.current?.zoomBy(1)}
                className="min-h-[44px] min-w-[44px] items-center justify-center active:bg-secondary"
              >
                <SymbolView {...symbolProps("plus")} size={22} tintColor={colors.foreground} style={{ width: 22, height: 22 }} />
              </Pressable>
              <View style={{ height: hairline, backgroundColor: colors.border }} />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={strings.zoomOut[language]}
                onPress={() => map.current?.zoomBy(-1)}
                className="min-h-[44px] min-w-[44px] items-center justify-center active:bg-secondary"
              >
                <SymbolView {...symbolProps("minus")} size={22} tintColor={colors.foreground} style={{ width: 22, height: 22 }} />
              </Pressable>
            </View>
          </View>

          <View className="rounded-card bg-card p-inset">
            {selected ? (
              <>
                <View style={{ flexDirection: "row", alignItems: "flex-start", gap: space.stack }}>
                  <View style={{ flex: 1, gap: space.inline }}>
                    <Text className="text-foreground" style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily }}>
                      {[...new Set(selected.events.map((event) => event.venue[language]))].join(" · ")}
                    </Text>
                    <Text className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                      {selected.events[0]!.address[language]}
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={strings.close[language]}
                    onPress={() => setSelectedKey(null)}
                    className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:bg-secondary"
                    style={{ marginTop: -space.stack, marginRight: -space.stack }}
                  >
                    <SymbolView {...symbolProps("xmark")} size={20} tintColor={colors.mutedForeground} style={{ width: 20, height: 20 }} />
                  </Pressable>
                </View>
                <View style={{ marginTop: space.stack }}>
                  {selected.events.map((event, index) => (
                    <View key={event.id}>
                      {index > 0 ? <View style={{ height: hairline, backgroundColor: colors.border, marginLeft: 28 + space.item }} /> : null}
                      <Link href={{ pathname: "/event/[id]", params: { id: event.id } }} asChild>
                        <Pressable
                          accessibilityRole="link"
                          accessibilityLabel={`${event.title[language]}, ${toneNames[event.tone][language]}, ${event.kind[language]}, ${seasonsLabel(event, language)}, ${whenLabel(event, now, language)}, ${priceLabel(event, language)}`}
                          className="min-h-[52px] flex-row items-center gap-item py-stack active:opacity-80"
                        >
                          <PinMark tones={[event.tone]} size={28} />
                          <View style={{ flex: 1 }}>
                            <Text className="text-foreground" style={{ fontSize: 17, lineHeight: 22, fontWeight: "600" }}>
                              {event.title[language]}
                            </Text>
                            <Text className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                              {event.kind[language]} · {seasonsLabel(event, language)}
                            </Text>
                            <Text className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                              {whenLabel(event, now, language)} · {priceLabel(event, language)}
                            </Text>
                          </View>
                          <SymbolView
                            {...symbolProps("chevron.right")}
                            size={18}
                            tintColor={colors.mutedForeground}
                            style={{ width: 18, height: 18 }}
                          />
                        </Pressable>
                      </Link>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <>
                <Text className="text-foreground" style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily }}>
                  {strings.mapOfVarna[language]}
                </Text>
                <Text className="mt-inline text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                  {strings.mapHint[language]}
                </Text>
                <View className="mt-item flex-row gap-inset">
                  {(["day", "night"] as const).map((tone) => (
                    <View key={tone} className="flex-row items-center gap-stack">
                      <PinMark tones={[tone]} size={28} />
                      <Text className="text-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                        {toneNames[tone][language]}
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
