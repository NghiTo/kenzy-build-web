import type { Metadata } from "next";
import GamesScreen from "@/components/GamesScreen";
import VaultGuard from "@/components/VaultGuard";
import { GAMES_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: GAMES_TEXT.pageTitle,
};

export default function GamesPage() {
  return (
    <VaultGuard>
      <GamesScreen />
    </VaultGuard>
  );
}
