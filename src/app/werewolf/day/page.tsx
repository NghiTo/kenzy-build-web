import type { Metadata } from "next";
import VaultGuard from "@/components/VaultGuard";
import DayScreen from "@/components/werewolf/DayScreen";
import { WEREWOLF_DAY_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: WEREWOLF_DAY_TEXT.pageTitle,
};

export default function WerewolfDayPage() {
  return (
    <VaultGuard>
      <DayScreen />
    </VaultGuard>
  );
}
