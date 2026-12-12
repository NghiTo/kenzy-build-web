"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ConfirmDialog";
import KillTargetCard from "@/components/KillTargetCard";
import NameSection from "@/components/NameSection";
import NightSummary from "@/components/NightSummary";
import PageHeader from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import BottomDock, { DockStatus } from "@/components/ui/BottomDock";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { ROUTES, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { namedTarget, nightProgress, summarizeDeck } from "@/lib/werewolf";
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

function finishLabel({ status, missing }: NightProgress) {
  if (status === "ready") return WEREWOLF_NIGHT_TEXT.finish;
  if (status === "missingNames") return WEREWOLF_NIGHT_TEXT.needNames(missing);
  return WEREWOLF_NIGHT_TEXT.needTarget;
}

// Night 1, wolves' turn: name every player and record who the wolves kill.
export default function FirstNight({ setup }: FirstNightProps) {
  const router = useRouter();
  const { byFaction } = summarizeDeck(setup.roles);
  const [wolfNames, setWolfNames] = useState(() => emptyNames(byFaction.wolf));
  const [villagerNames, setVillagerNames] = useState(() => emptyNames(byFaction.village));
  const [target, setTarget] = useState<number | null>(null);
  const [exitOpen, setExitOpen] = useState(false);

  const progress = nightProgress(wolfNames, villagerNames, target);
  const ready = progress.status === "ready";

  return (
    <>
      <Screen $docked>
        <PageHeader
          eyebrow={WEREWOLF_NIGHT_TEXT.eyebrow}
          heading={WEREWOLF_NIGHT_TEXT.heading}
          leading={
            <IconButton
              type="button"
              $variant="surface"
              $size="lg"
              aria-label={WEREWOLF_NIGHT_TEXT.exitLabel}
              onClick={() => setExitOpen(true)}
            >
              <Icon name="arrowBack" />
            </IconButton>
          }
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
          onChange={(index, value) => setVillagerNames((names) => replaceAt(names, index, value))}
        />
        <KillTargetCard villagerNames={villagerNames} target={namedTarget(villagerNames, target)} onChange={setTarget} />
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
        {/* Day 1 is not built yet, so finishing the night does nothing for now. */}
        <PrimaryButton type="button" disabled={!ready}>
          <Icon name="sun" />
          {finishLabel(progress)}
        </PrimaryButton>
      </BottomDock>

      <ConfirmDialog
        open={exitOpen}
        icon="logout"
        title={WEREWOLF_NIGHT_TEXT.exitDialog.title}
        body={WEREWOLF_NIGHT_TEXT.exitDialog.body}
        cancelLabel={WEREWOLF_NIGHT_TEXT.exitDialog.cancel}
        confirmLabel={WEREWOLF_NIGHT_TEXT.exitDialog.confirm}
        onCancel={() => setExitOpen(false)}
        onConfirm={() => router.push(ROUTES.werewolfSetup)}
      />
    </>
  );
}
