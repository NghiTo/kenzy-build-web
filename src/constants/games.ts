import type { GameCardData } from "@/types/games";
import { ROUTES } from "./routes";

export const GAMES_TEXT = {
  pageTitle: "Choose a Game — Game Vault",
  eyebrow: "Your Game Vault",
  heading: "Choose a game",
  lockLabel: "Lock and return to login",
  status: {
    ready: "Ready",
    comingSoon: "Coming soon",
  },
} as const;

export const GAMES: readonly GameCardData[] = [
  {
    id: "werewolf",
    status: "ready",
    icon: "moon",
    title: "Werewolf",
    subtitle: "Moderator only",
    description: "Enter the player count, balance roles across factions, and start moderating the first night.",
    meta: [
      { icon: "groups", label: "6–24 players" },
      { icon: "roles", label: "12+ roles" },
    ],
    action: { label: "Start setup", href: ROUTES.werewolfSetup },
  },
  {
    id: "imposter",
    status: "comingSoon",
    icon: "mystery",
    title: "Imposter",
    subtitle: "Find the imposter",
    description: "Secret word distribution and discussion timer will be added in the next update.",
  },
];
