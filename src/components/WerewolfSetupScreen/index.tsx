"use client";

import { useLayoutEffect, useState } from "react";
import BalanceDock from "@/components/BalanceDock";
import PlayerCountCard from "@/components/PlayerCountCard";
import RoleList from "@/components/RoleList";
import WerewolfSetupHeader from "@/components/WerewolfSetupHeader";
import { WEREWOLF_DEFAULT_SETUP } from "@/constants";
import { changeRoleCount, summarizeDeck } from "@/lib/werewolf";
import type { RoleCounts, RoleId } from "@/types/werewolf";
import { Page } from "./styles";

const defaultRoles = (): RoleCounts => ({ ...WEREWOLF_DEFAULT_SETUP.roles });

export default function WerewolfSetupScreen() {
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

  return (
    <>
      <Page key={resetKey}>
        <WerewolfSetupHeader />
        <PlayerCountCard count={players} onChange={setPlayers} />
        <RoleList counts={counts} onChange={handleRoleChange} />
      </Page>
      <BalanceDock players={players} summary={summarizeDeck(counts)} />
    </>
  );
}
