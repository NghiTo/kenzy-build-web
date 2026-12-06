import type { Metadata } from "next";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { GAMES_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: GAMES_TEXT.pageTitle,
};

// Placeholder until the game list is designed.
export default function GamesPage() {
  return (
    <Screen>
      <Text as="h1" $size="lg">
        {GAMES_TEXT.heading}
      </Text>
      <Text $tone="onSurfaceVariant">{GAMES_TEXT.description}</Text>
    </Screen>
  );
}
