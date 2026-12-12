import { Image } from "expo-image";
import { Link, type Href } from "expo-router";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SeasonPicker } from "@/components/SeasonPicker";
import { SeasonLine } from "@/components/SeasonLine";
import { SeasonSky } from "@/components/SeasonSky";
import { PinMark } from "@/components/VarnaMap";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { SegmentedControl, useNow } from "@/components/native";
import { nextEvent, whenLabel } from "@/lib/events";
import { languages, type Localized, setLanguage, strings, useLanguage } from "@/lib/i18n";
import { readable } from "@/lib/layout";
import { useSeason } from "@/lib/seasonChoice";
import { displayFamily, radius, space, type Tone, useThemeColors } from "@/lib/theme";

const pages: { tone: Tone; href: Href; title: Localized }[] = [
  { tone: "day", href: "/day", title: strings.byDay },
  { tone: "night", href: "/night", title: strings.afterDark },
];

export default function HomeScreen() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const now = useNow("minute");
  const language = useLanguage();
  const season = useSeason(now);

  return (
    <View className="flex-1 bg-background">
    <SeasonSky season={season} colors={colors} height={560} />
    <ScrollView
      className="flex-1"
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        ...readable,
        paddingHorizontal: space.margin,
        paddingTop: (Platform.OS === "ios" ? 0 : insets.top) + space.group,
        paddingBottom: clearance + space.inset,
      }}
    >
      <Image
        source={require("../../assets/logo.png")}
        contentFit="contain"
        accessibilityLabel="Varna Day and Night"
        style={{ width: 264, height: 264, alignSelf: "center" }}
      />
      <Text className="mt-item text-center text-muted-foreground" style={{ fontSize: 17, lineHeight: 22 }}>
        {strings.tagline[language]}
      </Text>
      <View className="mt-item">
        <SeasonLine now={now} color={colors.primary} align="center" />
      </View>
      <View className="mt-group">
        <SeasonPicker value={season} colors={colors} />
      </View>

      <View className="mt-group flex-row gap-item">
        {pages.map((page) => {
          const event = nextEvent(page.tone, season, now);
          return (
            <Link key={page.tone} href={page.href} asChild>
              <Pressable
                className="flex-1 active:opacity-80"
                accessibilityRole="link"
                accessibilityLabel={`${page.title[language]}. ${strings.next[language]}: ${event.title[language]}, ${whenLabel(event, now, language)}`}
              >
                <View>
                  <Image
                    source={event.photo}
                    contentFit="cover"
                    transition={200}
                    style={{ width: "100%", aspectRatio: 1, borderRadius: radius.card, backgroundColor: colors.muted }}
                  />
                  <View style={{ position: "absolute", left: space.stack, top: space.stack }}>
                    <PinMark tones={[page.tone]} size={32} />
                  </View>
                </View>
                <Text
                  className="mt-item text-foreground"
                  style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily }}
                >
                  {page.title[language]}
                </Text>
                <Text className="mt-inline text-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                  {event.title[language]}
                </Text>
                <Text className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                  {whenLabel(event, now, language)}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </View>

      <Text className="mt-group text-center text-muted-foreground" style={{ fontSize: 13, lineHeight: 18 }}>
        {strings.exampleProgramme[language]}
      </Text>

      <View className="mt-group" style={{ width: 240, alignSelf: "center" }} accessibilityLabel={strings.language[language]}>
        <SegmentedControl options={languages} value={language} onChange={setLanguage} />
      </View>
    </ScrollView>
    </View>
  );
}
