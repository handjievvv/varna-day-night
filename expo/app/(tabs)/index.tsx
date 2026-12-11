import { Image } from "expo-image";
import { Link, type Href } from "expo-router";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { useNow } from "@/components/native";
import { nextEvent, whenLabel } from "@/lib/events";
import { readable } from "@/lib/layout";
import { displayFamily, radius, space, type Tone, useThemeColors } from "@/lib/theme";

const pages: { tone: Tone; href: Href; title: string }[] = [
  { tone: "day", href: "/day", title: "By day" },
  { tone: "night", href: "/night", title: "After dark" },
];

export default function HomeScreen() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const now = useNow("minute");

  return (
    <ScrollView
      className="flex-1 bg-background"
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
        Culture, theatre, opera, concerts and nightlife
      </Text>

      <View className="mt-pause flex-row gap-item">
        {pages.map((page) => {
          const event = nextEvent(page.tone, now);
          return (
            <Link key={page.tone} href={page.href} asChild>
              <Pressable
                className="flex-1 active:opacity-80"
                accessibilityRole="link"
                accessibilityLabel={`${page.title}. Next: ${event.title}, ${whenLabel(event, now)}`}
              >
                <Image
                  source={event.photo}
                  contentFit="cover"
                  transition={200}
                  style={{ width: "100%", aspectRatio: 1, borderRadius: radius.card, backgroundColor: colors.muted }}
                />
                <Text
                  className="mt-item text-foreground"
                  style={{ fontSize: 22, lineHeight: 28, fontWeight: "700", fontFamily: displayFamily }}
                >
                  {page.title}
                </Text>
                <Text className="mt-inline text-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                  {event.title}
                </Text>
                <Text className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 20 }}>
                  {whenLabel(event, now)}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </View>

      <Text className="mt-group text-center text-muted-foreground" style={{ fontSize: 13, lineHeight: 18 }}>
        Example programme
      </Text>
    </ScrollView>
  );
}
