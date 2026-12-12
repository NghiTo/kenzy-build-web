"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExitGameButton from "@/components/werewolf/ExitGameButton";
import KillTargetCard from "@/components/werewolf/KillTargetCard";
import NightSummary from "@/components/werewolf/NightSummary";
import PageHeader from "@/components/PageHeader";
import BottomDock from "@/components/ui/BottomDock";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { ROUTES, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { saveGameState, survivorIndexes, villagerTargets, wolvesKill } from "@/lib/werewolf";
import type { GameState } from "@/types/werewolf";

type NextNightProps = {
  game: GameState;
};

// Nights after the first: everyone already has a name, so the host only records the wolves' pick.
export default function NextNight({ game }: NextNightProps) {
  const router = useRouter();
  const [target, setTarget] = useState<number | null>(null);
  const alive = survivorIndexes(game);
  const targets = villagerTargets(game);
  const wolves = alive.length - targets.length;

  const finishNight = () => {
    if (target === null) return;
    saveGameState(wolvesKill(game, target));
    router.push(ROUTES.werewolfDay);
  };

  return (
    <>
      <Screen $docked>
        <PageHeader
          eyebrow={WEREWOLF_NIGHT_TEXT.laterEyebrow(game.day)}
          heading={WEREWOLF_NIGHT_TEXT.laterHeading(game.day)}
          leading={<ExitGameButton />}
        />
        <NightSummary players={alive.length} wolves={wolves} villagers={targets.length} />
        <KillTargetCard
          options={targets.map((index) => ({ value: index, label: game.players[index].name }))}
          hint={WEREWOLF_NIGHT_TEXT.target.laterHint}
          target={target}
          onChange={setTarget}
        />
      </Screen>

      <BottomDock>
        <PrimaryButton type="button" disabled={target === null} onClick={finishNight}>
          <Icon name="sun" />
          {target === null ? WEREWOLF_NIGHT_TEXT.needTarget : WEREWOLF_NIGHT_TEXT.finish(game.day)}
        </PrimaryButton>
      </BottomDock>
    </>
  );
}
