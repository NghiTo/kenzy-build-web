import {
  WEREWOLF_PLAYER_LIMITS,
  WEREWOLF_PLAYERS_PER_WOLF,
  WEREWOLF_ROLES,
  WEREWOLF_SETUP_STORAGE_KEY,
} from "@/constants";
import type { DeckCheck, DeckSummary, Faction, RoleDefinition, GameSetup, NightProgress, NightStatus, RoleCounts, RoleId } from "@/types/werewolf";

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

// Most wolves allowed for a player count (at least 1).
export function maxWolves(players: number): number {
  return Math.max(1, Math.floor(players / WEREWOLF_PLAYERS_PER_WOLF));
}

// Most cards a faction may hold: wolves follow maxWolves; every other faction
// leaves at least 1 seat for a wolf (6 players → at most 5 villagers).
export function factionLimit(players: number, faction: Faction): number {
  return faction === "wolf" ? maxWolves(players) : players - 1;
}

// Whether one more card of this role still fits: the deck is not full yet
// and the role's faction is below its limit.
export function canAddRole(players: number, counts: RoleCounts, role: RoleDefinition): boolean {
  const { total, byFaction } = summarizeDeck(counts);
  return total < players && byFaction[role.faction] < factionLimit(players, role.faction);
}

// Whether the deck can start: it must match the player count and keep the wolves in balance.
export function checkDeck(players: number, summary: DeckSummary): DeckCheck {
  const missing = players - summary.total;
  if (missing > 0) return { status: "needMore", count: missing };
  if (missing < 0) return { status: "tooMany", count: -missing };
  const extraWolves = summary.byFaction.wolf - maxWolves(players);
  if (extraWolves > 0) return { status: "tooManyWolves", count: extraWolves };
  if (summary.byFaction.wolf === 0) return { status: "noWolves" };
  return { status: "ready" };
}

// Hands the chosen deck to the night screen (kept for this browser tab session).
export function saveGameSetup(setup: GameSetup) {
  try {
    sessionStorage.setItem(WEREWOLF_SETUP_STORAGE_KEY, JSON.stringify(setup));
  } catch {
    // Storage can be unavailable (e.g. private mode); the night screen then sends the host back to setup.
  }
}

// Reads the deck saved by the setup screen, or null if there is none (or it is malformed).
export function loadGameSetup(): GameSetup | null {
  try {
    const raw = sessionStorage.getItem(WEREWOLF_SETUP_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isGameSetup(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function isGameSetup(value: unknown): value is GameSetup {
  if (typeof value !== "object" || value === null) return false;
  const { players, roles } = value as Partial<GameSetup>;
  return (
    typeof players === "number" &&
    typeof roles === "object" &&
    roles !== null &&
    WEREWOLF_ROLES.every((role) => Number.isInteger(roles[role.id]) && roles[role.id] >= 0)
  );
}

const isNamed = (name: string | undefined) => Boolean(name?.trim());

// The wolves' target only counts while that villager still has a name.
export function namedTarget(villagerNames: readonly string[], target: number | null): number | null {
  return target !== null && isNamed(villagerNames[target]) ? target : null;
}

// How far the host is through naming every player and picking the wolves' target.
export function nightProgress(
  wolfNames: readonly string[],
  villagerNames: readonly string[],
  target: number | null,
): NightProgress {
  const names = [...wolfNames, ...villagerNames];
  const filled = names.filter(isNamed).length;
  const missing = names.length - filled;
  let status: NightStatus = "ready";
  if (missing > 0) status = "missingNames";
  else if (namedTarget(villagerNames, target) === null) status = "missingTarget";
  return { filled, total: names.length, missing, status };
}
