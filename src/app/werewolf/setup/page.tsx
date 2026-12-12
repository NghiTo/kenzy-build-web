import type { Metadata } from "next";
import VaultGuard from "@/components/VaultGuard";
import SetupScreen from "@/components/werewolf/SetupScreen";
import { WEREWOLF_SETUP_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: WEREWOLF_SETUP_TEXT.pageTitle,
};

export default function WerewolfSetupPage() {
  return (
    <VaultGuard>
      <SetupScreen />
    </VaultGuard>
  );
}
