"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BalanceDock from "@/components/werewolf/BalanceDock";
import PlayerCountCard from "@/components/werewolf/PlayerCountCard";
import RoleList from "@/components/werewolf/RoleList";
import SetupHeader from "@/components/werewolf/SetupHeader";
import { Screen } from "@/components/ui/Screen";
import { ROUTES, WEREWOLF_DEFAULT_SETUP } from "@/constants";
import { changeRoleCount, clearGame, saveGameSetup, summarizeDeck } from "@/lib/werewolf";
import type { RoleCounts, RoleId } from "@/types/werewolf";

const defaultRoles = (): RoleCounts => ({ ...WEREWOLF_DEFAULT_SETUP.roles });

export default function SetupScreen() {
  const router = useRouter();
  const [players, setPlayers] = useState<number>(WEREWOLF_DEFAULT_SETUP.players);
  const [counts, setCounts] = useState<RoleCounts>(defaultRoles);
  // Bumped on reset to remount the steps, which clears their own state (faction filter, typed count).
  const [resetKey, setResetKey] = useState(0);

  // With cacheComponents, Next.js hides this page instead of unmounting it when the
  // moderator leaves (back button, browser back), so start a fresh setup each visit.
  useLayoutEffect(
    () => () => {
      setPlayers(WEREWOLF_DEFAULT_SETUP.players);
      setCounts(defaultRoles());
      setResetKey((key) => key + 1);
    },
    [],
  );

  const handleRoleChange = (id: RoleId, delta: number) => {
    setCounts((current) => changeRoleCount(current, id, delta));
  };

  // Hand the deck to the night screen. Leaving hides this page, which resets it (see above).
  const handleStart = () => {
    // A new deck means a new game: drop anything left from an earlier one.
    clearGame();
    saveGameSetup({ players, roles: counts });
    router.push(ROUTES.werewolfNight);
  };

  return (
    <>
      <Screen key={resetKey} $docked>
        <SetupHeader />
        <PlayerCountCard count={players} onChange={setPlayers} />
        <RoleList players={players} counts={counts} onChange={handleRoleChange} />
      </Screen>
      <BalanceDock players={players} summary={summarizeDeck(counts)} onStart={handleStart} />
    </>
  );
}
