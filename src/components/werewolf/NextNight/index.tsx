"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import ExitGameButton from "@/components/werewolf/ExitGameButton";
import KillTargetCard from "@/components/werewolf/KillTargetCard";
import NightSummary from "@/components/werewolf/NightSummary";
import WitchTurnCard from "@/components/werewolf/WitchTurnCard";
import PageHeader from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import BottomDock, { DockStatus } from "@/components/ui/BottomDock";
import { SelectField, SelectOption } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { ROUTES, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import {
  endNight,
  livingWitch,
  poisonTargets,
  saveGameState,
  survivorIndexes,
  villagerTargets,
} from "@/lib/werewolf";
import type { GameState } from "@/types/werewolf";
import { Section } from "./styles";

type NextNightProps = {
  game: GameState;
};

const { target: TARGET_TEXT, laterStatus: STATUS_TEXT } = WEREWOLF_NIGHT_TEXT;

// "Name (Role)", so the host can tell players apart in the dropdowns.
function playerOption(game: GameState, index: number) {
  const { name, faction } = game.players[index];
  const { witchLabel, factionLabels, playerWithRole } = WEREWOLF_GAME_TEXT;
  return playerWithRole(name, index === game.witch?.player ? witchLabel : factionLabels[faction]);
}

// Nights after the first: everyone already has a name, so the host only picks
// the wolves' victim and the Witch's potions.
export default function NextNight({ game }: NextNightProps) {
  const router = useRouter();
  const targetHeadingId = useId();
  const witchHeadingId = useId();
  const [target, setTarget] = useState<number | null>(null);
  const [healPicked, setHealPicked] = useState(false);
  const [poison, setPoison] = useState<number | null>(null);

  const alive = survivorIndexes(game);
  const targets = villagerTargets(game);
  const witch = livingWitch(game);
  const ready = target !== null;
  const heal = healPicked && ready;

  const finishNight = () => {
    if (target === null) return;
    saveGameState(endNight(game, target, { heal, poison }));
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
        <NightSummary
          summary={WEREWOLF_NIGHT_TEXT.laterSummary(alive.length, alive.length - targets.length, targets.length)}
        />
        <Section aria-labelledby={targetHeadingId}>
          <Text as="h2" $size="lg" id={targetHeadingId}>
            {TARGET_TEXT.title}
          </Text>
          <KillTargetCard title={TARGET_TEXT.laterTitle} hint={TARGET_TEXT.laterHint}>
            {(field) => (
              <SelectField
                {...field}
                value={target === null ? "" : String(target)}
                onChange={(event) => setTarget(event.target.value === "" ? null : Number(event.target.value))}
              >
                <SelectOption value="">{TARGET_TEXT.placeholder}</SelectOption>
                {targets.map((index) => (
                  <SelectOption key={index} value={String(index)}>
                    {playerOption(game, index)}
                  </SelectOption>
                ))}
              </SelectField>
            )}
          </KillTargetCard>
        </Section>
        {witch && (
          <Section aria-labelledby={witchHeadingId}>
            <Text as="h2" $size="lg" id={witchHeadingId}>
              {WEREWOLF_NIGHT_TEXT.witch.turnHeading}
            </Text>
            <WitchTurnCard
              hasVictim={ready}
              healUsed={witch.healUsed}
              heal={heal}
              onHealChange={setHealPicked}
              poisonUsed={witch.poisonUsed}
              poisonOptions={poisonTargets(game).map((index) => ({ value: index, label: playerOption(game, index) }))}
              poison={poison}
              onPoisonChange={setPoison}
            />
          </Section>
        )}
      </Screen>

      <BottomDock>
        <DockStatus>
          <Text as="span" role="status">
            {target === null ? STATUS_TEXT.noTarget : STATUS_TEXT.target(game.players[target].name)}
          </Text>
          <Badge
            $background={ready ? "tertiaryContainer" : "secondaryContainer"}
            $color={ready ? "onTertiaryContainer" : "onSecondaryContainer"}
          >
            {ready ? STATUS_TEXT.ready : STATUS_TEXT.pending}
          </Badge>
        </DockStatus>
        <PrimaryButton type="button" disabled={!ready} onClick={finishNight}>
          <Icon name="sun" />
          {ready ? WEREWOLF_NIGHT_TEXT.finish(game.day) : WEREWOLF_NIGHT_TEXT.laterNeedTarget}
        </PrimaryButton>
      </BottomDock>
    </>
  );
}
