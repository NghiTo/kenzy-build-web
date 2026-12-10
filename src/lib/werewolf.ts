import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_ROLES } from "@/constants";
import type { DeckSummary, RoleCounts, RoleId } from "@/types/werewolf";

// Keeps a player count inside the supported range.
export function clampPlayerCount(value: number): number {
  const { min, max } = WEREWOLF_PLAYER_LIMITS;
  return Math.min(max, Math.max(min, Math.round(value)));
}

// Reads a typed player count; keeps `fallback` if the text is not a number.
export function parsePlayerCount(input: string, fallback: number): number {
  const value = Number.parseInt(input, 10);
  return Number.isNaN(value) ? fallback : clampPlayerCount(value);
}

// Adds `delta` cards of one role, never below 0 or above the max player count.
// Returns the same object when nothing changes.
export function changeRoleCount(counts: RoleCounts, id: RoleId, delta: number): RoleCounts {
  const next = Math.min(WEREWOLF_PLAYER_LIMITS.max, Math.max(0, counts[id] + delta));
  return next === counts[id] ? counts : { ...counts, [id]: next };
}

export function summarizeDeck(counts: RoleCounts): DeckSummary {
  const byFaction = { wolf: 0, village: 0, third: 0 };
  let total = 0;
  for (const role of WEREWOLF_ROLES) {
    byFaction[role.faction] += counts[role.id];
    total += counts[role.id];
  }
  return { total, byFaction };
}
