import type { Faction } from "@/types/werewolf";
import type { ColorToken } from "./theme";

// Colors that mark each Werewolf faction (role tiles, deck summary chips).
export const FACTION_COLORS = {
  wolf: { background: "errorContainer", color: "onErrorContainer" },
  village: { background: "tertiaryContainer", color: "onTertiaryContainer" },
  third: { background: "secondaryContainer", color: "onSecondaryContainer" },
} as const satisfies Record<Faction, { background: ColorToken; color: ColorToken }>;
