import type { Metadata } from "next";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import VaultGuard from "@/components/VaultGuard";
import { WEREWOLF_SETUP_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: WEREWOLF_SETUP_TEXT.pageTitle,
};

// Placeholder until the Werewolf setup screen is designed.
export default function WerewolfSetupPage() {
  return (
    <VaultGuard>
      <Screen>
        <Text as="h1" $size="lg">
          {WEREWOLF_SETUP_TEXT.heading}
        </Text>
        <Text $tone="onSurfaceVariant">{WEREWOLF_SETUP_TEXT.description}</Text>
      </Screen>
    </VaultGuard>
  );
}
