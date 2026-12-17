import type { IconName } from "@/components/ui/Icon/paths";
import type { EliminationCause, GameWinner } from "@/types/werewolf";

export const WEREWOLF_DAY_TEXT = {
  pageTitle: "Morning — Werewolf",
  eyebrow: (day: number) => `Werewolf · Day ${day}`,
  gameOverEyebrow: "Werewolf · Game Over",
  heading: "Morning Phase",
  victimLabel: "Eliminated players",
  victimHeading: (count: number) => (count === 0 ? "No one eliminated" : `${count} eliminated`),
  eliminatedBadge: "Eliminated",
  causes: {
    wolves: { icon: "moon", label: "Night kill" },
    poison: { icon: "potion", label: "Poisoned" },
    vote: { icon: "howToVote", label: "Voted out" },
  } satisfies Record<EliminationCause, { icon: IconName; label: string }>,
  survivorsTitle: "Surviving Players",
  survivorsCount: (count: number) => `${count} alive`,
  survivorsToggle: "Show or hide the surviving players",
  startVoting: "Vote",
  startNight: (night: number) => `Start Night ${night}`,
  win: {
    badge: "Winning Team",
    newGame: "New game",
    sides: {
      village: {
        title: "Villagers Win!",
        body: "All Werewolves have been eliminated from the game.",
      },
      wolf: {
        title: "Werewolves Win!",
        body: "Werewolves now equal or outnumber the surviving Villagers.",
      },
    } satisfies Record<GameWinner, { title: string; body: string }>,
  },
  vote: {
    title: "Village Vote",
    body: "Select 1 surviving player to eliminate today.",
    selectLabel: "Select a surviving player to eliminate",
    placeholder: "-- Select a surviving player --",
    cancel: "Cancel",
    confirm: "Confirm",
  },
} as const;
