import type { NightFaction } from "@/types/werewolf";

// Text shared by every in-game Werewolf screen (night and day).
export const WEREWOLF_GAME_TEXT = {
  exitLabel: "Exit this game",
  exitDialog: {
    title: "Exit this game?",
    body: "Your current game progress will not be saved. Are you sure you want to exit and return to setup?",
    cancel: "Stay",
    confirm: "Exit game",
  },
  witchLabel: "Witch",
  // A player in a dropdown, with their role.
  playerWithRole: (name: string, role: string) => `${name} (${role})`,
  factionLabels: {
    wolf: "Werewolf",
    village: "Villager",
  } satisfies Record<NightFaction, string>,
} as const;
