import type { Faction, RoleDefinition } from "@/types/werewolf";
import type { ColorToken } from "./theme";

// Colors that mark each Werewolf faction (role tiles, deck summary chips).
export const FACTION_COLORS = {
  wolf: { background: "errorContainer", color: "onErrorContainer" },
  village: { background: "tertiaryContainer", color: "onTertiaryContainer" },
  third: { background: "secondaryContainer", color: "onSecondaryContainer" },
} as const satisfies Record<Faction, { background: ColorToken; color: ColorToken }>;

// Village roles with a power stand out from plain villagers.
export const SPECIAL_ROLE_COLORS = { background: "secondaryContainer", color: "onSecondaryContainer" } as const;

// Tile colors for a role in the setup list.
export function roleColors(role: RoleDefinition): { background: ColorToken; color: ColorToken } {
  return role.faction === "village" && role.id !== "villager" ? SPECIAL_ROLE_COLORS : FACTION_COLORS[role.faction];
}
