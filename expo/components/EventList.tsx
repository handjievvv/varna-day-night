import { Image } from "expo-image";
import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FlatList, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { useNow } from "@/components/native";
import { DisplayText } from "@/components/ui/DisplayText";
import { ZoomLink } from "@/components/ui/ZoomLink";
import { eventsFor, type VarnaEvent, whenLabel } from "@/lib/events";
import { readable } from "@/lib/layout";
import { displayFamily, radius, space, type Tone, tonePalette } from "@/lib/theme";

const titles: Record<Tone, string> = { day: "By day", night: "After dark" };

/** One page of events in its own light: the Day page is always light, the Night page always dark. */
export function EventList({ tone }: { tone: Tone }) {
  const c = tonePalette(tone);
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const focused = useIsFocused();
  const now = useNow("minute");
  const today = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  const renderItem = ({ item }: { item: VarnaEvent }) => (
    <ZoomLink
      href={{ pathname: "/event/[id]", params: { id: item.id } }}
      accessibilityLabel={`${item.title}, ${whenLabel(item, now)}, ${item.venue}`}
      style={{ marginBottom: space.group }}
    >
      <Image
        source={item.photo}
        contentFit="cover"
        transition={200}
        style={{ width: "100%", aspectRatio: 4 / 3, borderRadius: radius.card, backgroundColor: c.muted }}
      />
      <View style={{ marginTop: space.item, gap: space.inline }}>
        <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: "600", color: c.primary }}>
          {whenLabel(item, now)} · {item.kind}
        </Text>
        <Text style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily, color: c.foreground }}>
          {item.title}
        </Text>
        <Text style={{ fontSize: 15, lineHeight: 20, color: c.mutedForeground }}>{item.venue}</Text>
      </View>
    </ZoomLink>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      {focused ? <StatusBar style={tone === "day" ? "dark" : "light"} /> : null}
      <FlatList
        data={eventsFor(tone)}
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
            <Text style={{ fontSize: 15, lineHeight: 20, color: c.mutedForeground }}>{today} · Varna</Text>
            <DisplayText size={52} weight="700" family={displayFamily} letterSpacing={-1} style={{ color: c.foreground, lineHeight: 62 }}>
              {titles[tone]}
            </DisplayText>
          </View>
        }
      />
    </View>
  );
}
