import { Image } from "expo-image";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useNow } from "@/components/native";
import { ZoomTarget } from "@/components/ui/ZoomLink";
import { findEvent, priceLabel, scheduleOf, whenLabel } from "@/lib/events";
import { hoursText } from "@/lib/hours";
import { strings, useLanguage } from "@/lib/i18n";
import { readable } from "@/lib/layout";
import { useSeason } from "@/lib/seasonChoice";
import { displayFamily, palette, radius, seasonLook, space, tonePalette } from "@/lib/theme";

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const now = useNow("minute");
  const language = useLanguage();
  const season = useSeason(now);
  const event = findEvent(id);

  if (!event) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-margin">
        <Stack.Screen options={{ headerShown: true, title: "" }} />
        <Text className="text-center text-foreground" style={{ fontSize: 17, lineHeight: 22 }}>
          {strings.eventGone[language]}
        </Text>
        <Link href="/" asChild>
          <Pressable className="mt-item min-h-[44px] items-center justify-center px-inset active:opacity-80">
            <Text className="text-primary" style={{ fontSize: 17, fontWeight: "600" }}>
              {strings.seeWhatsOn[language]}
            </Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const c = tonePalette(event.tone);
  const look = seasonLook(season, c);
  // A restaurant or bar is found by its spot on the map, an event by the name of its venue.
  const destination = event.hours ? `${event.place.latitude},${event.place.longitude}` : `${event.venue.en}, Varna, Bulgaria`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
  const rows = event.hours
    ? [
        { key: "weekdays", left: strings.weekdays[language], right: hoursText(event.hours.weekdays) },
        { key: "weekend", left: strings.weekend[language], right: hoursText(event.hours.weekend) },
      ]
    : scheduleOf(event).map((dayOffset) => ({
        key: String(dayOffset),
        left: whenLabel(event, now, language, dayOffset),
        right: priceLabel(event, language),
      }));

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <StatusBar style="light" />
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + space.group }}
      >
        <ZoomTarget style={{ width: "100%", aspectRatio: 1, maxHeight: 520, backgroundColor: c.muted }}>
          <Image source={event.photo} contentFit="cover" style={{ flex: 1 }} accessibilityLabel={event.title[language]} />
        </ZoomTarget>
        <Stack.Screen
          options={{ headerTintColor: palette.dark.foreground, contentStyle: { backgroundColor: c.background } }}
        />
        <View style={{ ...readable, paddingHorizontal: space.margin, paddingTop: space.margin }}>
          <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: "600", color: look.fill }}>
            {whenLabel(event, now, language)} · {event.kind[language]}
          </Text>
          <Text
            style={{
              marginTop: space.inline,
              fontSize: 34,
              lineHeight: 41,
              fontWeight: "700",
              fontFamily: displayFamily,
              color: c.foreground,
            }}
          >
            {event.title[language]}
          </Text>
          <Text style={{ marginTop: space.item, fontSize: 17, lineHeight: 22, color: c.foreground }}>{event.venue[language]}</Text>
          <Text style={{ fontSize: 15, lineHeight: 20, color: c.mutedForeground }}>{event.address[language]}</Text>
          <View
            accessible
            style={{
              marginTop: space.inset,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 52,
              paddingHorizontal: space.inset,
              borderRadius: radius.control,
              backgroundColor: look.sky[0],
            }}
          >
            <Text style={{ flex: 1, fontSize: 17, lineHeight: 22, color: c.foreground }}>
              {(event.hours ? strings.perPerson : strings.price)[language]}
            </Text>
            <Text style={{ fontSize: 20, lineHeight: 25, fontWeight: "700", color: c.foreground }}>{priceLabel(event, language)}</Text>
          </View>
          <Text style={{ marginTop: space.group, fontSize: 17, lineHeight: 24, color: c.foreground }}>{event.about[language]}</Text>
          <Text
            accessibilityRole="header"
            style={{ marginTop: space.group, fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily, color: c.foreground }}
          >
            {(event.hours ? strings.openingHours : strings.schedule)[language]}
          </Text>
          <View style={{ marginTop: space.stack }}>
            {rows.map((row, index) => (
              <View
                key={row.key}
                accessible
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  minHeight: 44,
                  borderTopWidth: index === 0 ? 0 : 1,
                  borderTopColor: c.muted,
                }}
              >
                <Text style={{ flex: 1, fontSize: 17, lineHeight: 22, color: c.foreground }}>
                  {row.left}
                </Text>
                <Text style={{ fontSize: 17, lineHeight: 22, color: c.mutedForeground }}>{row.right}</Text>
              </View>
            ))}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => void Linking.openURL(directions)}
            className="active:opacity-80"
            style={{
              marginTop: space.group,
              minHeight: 52,
              borderRadius: radius.control,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: c.primary,
            }}
          >
            <Text style={{ fontSize: 17, fontWeight: "600", color: c.primaryForeground }}>{strings.getDirections[language]}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
