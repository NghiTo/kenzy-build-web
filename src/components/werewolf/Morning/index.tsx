"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExitGameButton from "@/components/werewolf/ExitGameButton";
import PageHeader from "@/components/PageHeader";
import PlayerRow from "@/components/werewolf/PlayerRow";
import VictimCard from "@/components/werewolf/VictimCard";
import VoteDialog from "@/components/werewolf/VoteDialog";
import WinnerDialog from "@/components/werewolf/WinnerDialog";
import BottomDock from "@/components/ui/BottomDock";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Screen } from "@/components/ui/Screen";
import { ROUTES, WEREWOLF_DAY_TEXT } from "@/constants";
import {
  canStartNextNight,
  clearGame,
  hasVoted,
  saveGameState,
  startNextNight,
  survivorIndexes,
  todaysEliminations,
  voteOut,
  winner,
} from "@/lib/werewolf";
import type { GameState } from "@/types/werewolf";

type MorningProps = {
  game: GameState;
};

// Start of a day: who died in the night, who is still playing, and the village vote.
export default function Morning({ game: initialGame }: MorningProps) {
  const router = useRouter();
  const [game, setGame] = useState(initialGame);
  const [voteOpen, setVoteOpen] = useState(false);
  const alive = survivorIndexes(game);
  const voted = hasVoted(game);
  const won = winner(game);

  const goToNextNight = () => {
    saveGameState(startNextNight(game));
    router.push(ROUTES.werewolfNight);
  };

  const startNewGame = () => {
    clearGame();
    router.push(ROUTES.werewolfSetup);
  };

  const handleVote = (player: number) => {
    const next = voteOut(game, player);
    // Saved so a reload keeps the hanged player out.
    saveGameState(next);
    setGame(next);
    setVoteOpen(false);
  };

  return (
    <>
      <Screen $docked>
        <PageHeader
          eyebrow={won ? WEREWOLF_DAY_TEXT.gameOverEyebrow : WEREWOLF_DAY_TEXT.eyebrow(game.day)}
          heading={WEREWOLF_DAY_TEXT.heading}
          leading={<ExitGameButton />}
        />
        <VictimCard eliminations={todaysEliminations(game)} />
        <CollapsibleSection
          title={WEREWOLF_DAY_TEXT.survivorsTitle}
          meta={WEREWOLF_DAY_TEXT.survivorsCount(alive.length)}
          metaTone="tertiary"
          inlineMeta
          toggleLabel={WEREWOLF_DAY_TEXT.survivorsToggle}
        >
          {alive.map((index) => (
            <PlayerRow key={index} player={game.players[index]} />
          ))}
        </CollapsibleSection>
      </Screen>

      <BottomDock>
        {voted ? (
          // Once the village has voted, the day is over: on to the next night (unless someone won).
          <PrimaryButton type="button" disabled={!canStartNextNight(game)} onClick={goToNextNight}>
            <Icon name="moon" />
            {WEREWOLF_DAY_TEXT.startNight(game.day + 1)}
          </PrimaryButton>
        ) : (
          <PrimaryButton type="button" onClick={() => setVoteOpen(true)}>
            <Icon name="howToVote" />
            {WEREWOLF_DAY_TEXT.startVoting}
          </PrimaryButton>
        )}
      </BottomDock>

      <VoteDialog
        open={voteOpen}
        candidates={alive.map((index) => ({ index, name: game.players[index].name }))}
        onCancel={() => setVoteOpen(false)}
        onConfirm={handleVote}
      />

      {won && <WinnerDialog winner={won} onNewGame={startNewGame} />}
    </>
  );
}
