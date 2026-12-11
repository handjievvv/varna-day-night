import { Link, Stack } from "expo-router";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { strings, useLanguage } from "@/lib/i18n";

export default function NotFoundScreen() {
  const language = useLanguage();
  return (
    <>
      <Stack.Screen options={{ title: "" }} />
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text variant="title" className="mb-4">
          {strings.notFound[language]}
        </Text>
        <Link href="/" asChild>
          <Pressable className="min-h-[44px] min-w-[44px] items-center justify-center px-4">
            <Text className="text-primary underline">{strings.goHome[language]}</Text>
          </Pressable>
        </Link>
      </View>
    </>
  );
}
