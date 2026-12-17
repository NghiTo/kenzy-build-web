"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExitGameButton from "@/components/werewolf/ExitGameButton";
import KillTargetCard from "@/components/werewolf/KillTargetCard";
import NameSection from "@/components/werewolf/NameSection";
import NightSummary from "@/components/werewolf/NightSummary";
import WitchPotions from "@/components/werewolf/WitchPotions";
import PageHeader from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import BottomDock, { DockStatus } from "@/components/ui/BottomDock";
import { TextField } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { ROUTES, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { matchName, nightProgress, saveGameState, startDayOne, summarizeDeck } from "@/lib/werewolf";
import type { GameSetup, NameMatch, NightProgress } from "@/types/werewolf";

type FirstNightProps = {
  setup: GameSetup;
};

const emptyNames = (count: number) => Array.from({ length: count }, () => "");

const replaceAt = (names: readonly string[], index: number, value: string) =>
  names.map((name, i) => (i === index ? value : name));

function statusBadge({ status, missing }: NightProgress) {
  const text = WEREWOLF_NIGHT_TEXT.status;
  return status === "missingNames" ? text.missing(missing) : text[status];
}

function finishLabel({ status, missing }: NightProgress) {
  switch (status) {
    case "ready":
      return WEREWOLF_NIGHT_TEXT.finish(1);
    case "missingNames":
      return WEREWOLF_NIGHT_TEXT.needNames(missing);
    case "missingTarget":
      return WEREWOLF_NIGHT_TEXT.needTarget;
    case "badTarget":
      return WEREWOLF_NIGHT_TEXT.fixTarget;
    case "badPoison":
      return WEREWOLF_NIGHT_TEXT.fixPoison;
  }
}

// Why a typed name cannot be used, or null if it can (or is still blank).
function matchError(
  { status }: NameMatch,
  typed: string,
  text: { unknown: (name: string) => string; duplicate: (name: string) => string },
) {
  return status === "unknown" || status === "duplicate" ? text[status](typed.trim()) : null;
}

const { target: TARGET_TEXT } = WEREWOLF_NIGHT_TEXT;
const { potions: POTION_TEXT } = WEREWOLF_NIGHT_TEXT.witch;

// Night 1: name every player, record who the wolves kill and what the Witch does about it.
export default function FirstNight({ setup }: FirstNightProps) {
  const router = useRouter();
  const { byFaction } = summarizeDeck(setup.roles);
  const witches = setup.roles.witch;
  const [wolfNames, setWolfNames] = useState(() => emptyNames(byFaction.wolf));
  const [villagerNames, setVillagerNames] = useState(() => emptyNames(byFaction.village));
  const [targetName, setTargetName] = useState("");
  const [healPicked, setHealPicked] = useState(false);
  const [poisonName, setPoisonName] = useState("");

  // Everyone in game order: wolves, Witches, villagers.
  const everyone = [...wolfNames, ...villagerNames];
  const isWitch = (index: number) => index >= wolfNames.length && index < wolfNames.length + witches;
  // The wolves kill someone on the village side; the Witch can poison anyone but herself.
  const target = matchName(villagerNames, targetName);
  const poison = matchName(
    everyone.map((name, index) => (isWitch(index) ? "" : name)),
    poisonName,
  );
  const progress = nightProgress(everyone, target, poison);
  const ready = progress.status === "ready";
  // The victim is usually typed before the villagers, so a name is only wrong once everyone is named.
  const allNamed = progress.missing === 0;
  const heal = healPicked && target.status !== "blank";

  const finishNight = () => {
    if (!ready || target.status !== "found") return;
    const poisoned = poison.status === "found" ? poison.index : null;
    const turn = { heal, poison: poisoned };
    saveGameState(startDayOne(wolfNames, villagerNames, target.index, turn, witches > 0));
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
        <NightSummary
          summary={WEREWOLF_NIGHT_TEXT.summary(setup.players, byFaction.wolf, byFaction.village - witches, witches)}
        />
        <NameSection
          faction="wolf"
          names={wolfNames}
          onChange={(index, value) => setWolfNames((names) => replaceAt(names, index, value))}
          footer={
            <KillTargetCard
              title={TARGET_TEXT.title}
              hint={TARGET_TEXT.hint}
              error={allNamed ? matchError(target, targetName, TARGET_TEXT) : null}
            >
              {(field) => (
                <TextField
                  {...field}
                  type="text"
                  autoComplete="off"
                  placeholder={TARGET_TEXT.inputPlaceholder}
                  value={targetName}
                  onChange={(event) => setTargetName(event.target.value)}
                  // suppressHydrationWarning: browsers (e.g. Chrome on iOS) tag inputs with their own attributes.
                  suppressHydrationWarning
                />
              )}
            </KillTargetCard>
          }
        />
        <NameSection
          faction="village"
          names={villagerNames}
          witches={witches}
          witchActions={
            <WitchPotions
              hasVictim={target.status !== "blank"}
              heal={heal}
              onHealChange={setHealPicked}
              poison={poisonName}
              onPoisonChange={setPoisonName}
              poisonError={
                allNamed
                  ? matchError(poison, poisonName, {
                      unknown: POTION_TEXT.poisonUnknown,
                      duplicate: POTION_TEXT.poisonDuplicate,
                    })
                  : null
              }
            />
          }
          onChange={(index, value) => setVillagerNames((names) => replaceAt(names, index, value))}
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
