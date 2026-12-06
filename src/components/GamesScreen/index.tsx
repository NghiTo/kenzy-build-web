"use client";

import { useRouter } from "next/navigation";
import GameCard from "@/components/GameCard";
import GamesHeader from "@/components/GamesHeader";
import { Screen } from "@/components/ui/Screen";
import { GAMES, ROUTES } from "@/constants";
import { lockVault } from "@/lib/vault";
import { Main } from "./styles";

export default function GamesScreen() {
  const router = useRouter();

  const handleLock = () => {
    lockVault();
    router.replace(ROUTES.login);
  };

  return (
    <Screen>
      <GamesHeader onLock={handleLock} />
      <Main>
        {GAMES.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </Main>
    </Screen>
  );
}
