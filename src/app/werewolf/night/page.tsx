import type { Metadata } from "next";
import VaultGuard from "@/components/VaultGuard";
import WerewolfNightScreen from "@/components/WerewolfNightScreen";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: WEREWOLF_NIGHT_TEXT.pageTitle,
};

export default function WerewolfNightPage() {
  return (
    <VaultGuard>
      <WerewolfNightScreen />
    </VaultGuard>
  );
}
