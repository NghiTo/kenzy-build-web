"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExitGameButton from "@/components/werewolf/ExitGameButton";
import KillTargetCard from "@/components/werewolf/KillTargetCard";
import NameSection from "@/components/werewolf/NameSection";
import NightSummary from "@/components/werewolf/NightSummary";
import PageHeader from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import BottomDock, { DockStatus } from "@/components/ui/BottomDock";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { ROUTES, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { namedTarget, nightProgress, saveGameState, startDayOne, summarizeDeck, villageSlot } from "@/lib/werewolf";
import type { GameSetup, NightProgress } from "@/types/werewolf";

type FirstNightProps = {
  setup: GameSetup;
};

const emptyNames = (count: number) => Array.from({ length: count }, () => "");

const replaceAt = (names: readonly string[], index: number, value: string) =>
  names.map((name, i) => (i === index ? value : name));

function statusBadge({ status, missing }: NightProgress) {
  if (status === "ready") return WEREWOLF_NIGHT_TEXT.status.ready;
  if (status === "missingNames") return WEREWOLF_NIGHT_TEXT.status.missing(missing);
  return WEREWOLF_NIGHT_TEXT.status.missingTarget;
}

// Wolf target choices: every village slot, selectable once it has a name.
function targetOption(name: string, index: number, witches: number) {
  const { witch, number } = villageSlot(index, witches);
  const text = WEREWOLF_NIGHT_TEXT.target;
  const trimmed = name.trim();
  if (!trimmed) {
    return { value: index, label: witch ? text.unnamedWitchOption(number) : text.unnamedOption(number), disabled: true };
  }
  return { value: index, label: witch ? text.namedWitchOption(number, trimmed) : text.namedOption(number, trimmed) };
}

function finishLabel({ status, missing }: NightProgress) {
  if (status === "ready") return WEREWOLF_NIGHT_TEXT.finish(1);
  if (status === "missingNames") return WEREWOLF_NIGHT_TEXT.needNames(missing);
  return WEREWOLF_NIGHT_TEXT.needTarget;
}

// Night 1, wolves' turn: name every player and record who the wolves kill.
export default function FirstNight({ setup }: FirstNightProps) {
  const router = useRouter();
  const { byFaction } = summarizeDeck(setup.roles);
  const witches = setup.roles.witch;
  const [wolfNames, setWolfNames] = useState(() => emptyNames(byFaction.wolf));
  const [villagerNames, setVillagerNames] = useState(() => emptyNames(byFaction.village));
  const [target, setTarget] = useState<number | null>(null);

  const progress = nightProgress(wolfNames, villagerNames, target);
  const victim = namedTarget(villagerNames, target);
  const ready = progress.status === "ready";

  const finishNight = () => {
    if (victim === null) return;
    saveGameState(startDayOne(wolfNames, villagerNames, victim));
    router.push(ROUTES.werewolfDay);
  };

  return (
    <>
      <Screen $docked>
        <PageHeader
          eyebrow={WEREWOLF_NIGHT_TEXT.eyebrow}
          heading={WEREWOLF_NIGHT_TEXT.heading}
          leading={<ExitGameButton />}
        />
        <NightSummary players={setup.players} wolves={byFaction.wolf} villagers={byFaction.village} />
        <NameSection
          faction="wolf"
          names={wolfNames}
          onChange={(index, value) => setWolfNames((names) => replaceAt(names, index, value))}
        />
        <NameSection
          faction="village"
          names={villagerNames}
          witches={witches}
          onChange={(index, value) => setVillagerNames((names) => replaceAt(names, index, value))}
        />
        <KillTargetCard
          options={villagerNames.map((name, index) => targetOption(name, index, witches))}
          hint={WEREWOLF_NIGHT_TEXT.target.hint}
          target={victim}
          onChange={setTarget}
        />
      </Screen>

      <BottomDock>
        <DockStatus>
          <Text as="span" role="status">
            {WEREWOLF_NIGHT_TEXT.progress(progress.filled, progress.total)}
          </Text>
          <Badge
            $background={ready ? "tertiaryContainer" : "secondaryContainer"}
            $color={ready ? "onTertiaryContainer" : "onSecondaryContainer"}
          >
            {statusBadge(progress)}
          </Badge>
        </DockStatus>
        <PrimaryButton type="button" disabled={!ready} onClick={finishNight}>
          <Icon name="sun" />
          {finishLabel(progress)}
        </PrimaryButton>
      </BottomDock>
    </>
  );
}
