import {
  WEREWOLF_GAME_STORAGE_KEY,
  WEREWOLF_PLAYER_LIMITS,
  WEREWOLF_PLAYERS_PER_WOLF,
  WEREWOLF_ROLES,
  WEREWOLF_SETUP_STORAGE_KEY,
} from "@/constants";
import type {
  DeckCheck,
  DeckSummary,
  Elimination,
  EliminationRecord,
  Faction,
  GamePlayer,
  GameWinner,
  GameSetup,
  GameState,
  NameMatch,
  NightProgress,
  NightStatus,
  RoleCounts,
  RoleDefinition,
  RoleId,
  WitchState,
  WitchTurn,
} from "@/types/werewolf";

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

// Whether one more card of this role still fits: the deck is not full yet,
// the role's faction is below its limit, and so is the role itself (e.g. one Witch).
export function canAddRole(players: number, counts: RoleCounts, role: RoleDefinition): boolean {
  const { total, byFaction } = summarizeDeck(counts);
  return (
    total < players &&
    byFaction[role.faction] < factionLimit(players, role.faction) &&
    counts[role.id] < (role.max ?? Infinity)
  );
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

// Witches take the first village slots; each kind is numbered from 1 (Witch #1, Villager #1, ...).
export function villageSlot(index: number, witches: number): { witch: boolean; number: number } {
  return index < witches ? { witch: true, number: index + 1 } : { witch: false, number: index - witches + 1 };
}

// Names match whatever their capitals, spacing or way of encoding accents ("Vy" typed on iOS or Android).
const nameKey = (name: string) => name.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("vi");

// Finds the player a typed name stands for. Only a single match counts as found.
export function matchName(names: readonly string[], typed: string): NameMatch {
  if (!isNamed(typed)) return { status: "blank" };
  const key = nameKey(typed);
  const matches = names.flatMap((name, index) => (nameKey(name) === key ? [index] : []));
  if (matches.length === 0) return { status: "unknown" };
  return matches.length > 1 ? { status: "duplicate" } : { status: "found", index: matches[0] };
}

// How far the host is through the first night: every player named, a wolf victim who is
// one of the villagers, and (only if typed) a player for the Witch to poison.
export function nightProgress(names: readonly string[], target: NameMatch, poison: NameMatch): NightProgress {
  const filled = names.filter(isNamed).length;
  const missing = names.length - filled;
  let status: NightStatus = "ready";
  if (missing > 0) status = "missingNames";
  else if (target.status === "blank") status = "missingTarget";
  else if (target.status !== "found") status = "badTarget";
  else if (poison.status === "unknown" || poison.status === "duplicate") status = "badPoison";
  return { filled, total: names.length, missing, status };
}

const NO_POTIONS: WitchTurn = { heal: false, poison: null };

// Who dies in a night: the wolves' victim unless the Witch heals them, then anyone she poisons.
function nightDeaths(victim: number, { heal, poison }: WitchTurn, day: number): Elimination[] {
  const deaths: Elimination[] = heal ? [] : [{ player: victim, cause: "wolves", day }];
  // Poison on someone the wolves already killed changes nothing.
  if (poison !== null && (heal || poison !== victim)) deaths.push({ player: poison, cause: "poison", day });
  return deaths;
}

// Ends the first night: every named player joins the game and the night's victims are eliminated.
// `target` is an index into `villagerNames`, where the Witch (if any) comes first.
export function startDayOne(
  wolfNames: readonly string[],
  villagerNames: readonly string[],
  target: number,
  turn: WitchTurn = NO_POTIONS,
  hasWitch = false,
): GameState {
  const eliminations = nightDeaths(wolfNames.length + target, turn, 1);
  const players = [...wolfNames, ...villagerNames].map(
    (name, index): GamePlayer => ({
      name: name.trim(),
      faction: index < wolfNames.length ? "wolf" : "village",
      alive: !eliminations.some((entry) => entry.player === index),
    }),
  );
  const witch = hasWitch
    ? { player: wolfNames.length, healUsed: turn.heal, poisonUsed: turn.poison !== null }
    : null;
  return { day: 1, phase: "day", players, eliminations, witch };
}

// Hands the game in progress to the next screen (kept for this browser tab session).
export function saveGameState(game: GameState) {
  try {
    sessionStorage.setItem(WEREWOLF_GAME_STORAGE_KEY, JSON.stringify(game));
  } catch {
    // Storage can be unavailable (e.g. private mode); the day screen then sends the host back to setup.
  }
}

// Reads the game saved by the previous screen, or null if there is none (or it is malformed).
export function loadGameState(): GameState | null {
  try {
    const raw = sessionStorage.getItem(WEREWOLF_GAME_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isGameState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function isGamePlayer(value: unknown): value is GamePlayer {
  if (typeof value !== "object" || value === null) return false;
  const { name, faction, alive } = value as Partial<GamePlayer>;
  return typeof name === "string" && (faction === "wolf" || faction === "village") && typeof alive === "boolean";
}

function isElimination(value: unknown, playerCount: number): value is Elimination {
  if (typeof value !== "object" || value === null) return false;
  const { player, cause, day } = value as Partial<Elimination>;
  return (
    typeof player === "number" &&
    Number.isInteger(player) &&
    player >= 0 &&
    player < playerCount &&
    (cause === "wolves" || cause === "poison" || cause === "vote") &&
    Number.isInteger(day)
  );
}

function isWitchState(value: unknown, playerCount: number): value is WitchState {
  if (typeof value !== "object" || value === null) return false;
  const { player, healUsed, poisonUsed } = value as Partial<WitchState>;
  return (
    typeof player === "number" &&
    Number.isInteger(player) &&
    player >= 0 &&
    player < playerCount &&
    typeof healUsed === "boolean" &&
    typeof poisonUsed === "boolean"
  );
}

function isGameState(value: unknown): value is GameState {
  if (typeof value !== "object" || value === null) return false;
  const { day, phase, players, eliminations, witch } = value as Partial<GameState>;
  return (
    Number.isInteger(day) &&
    (phase === "night" || phase === "day") &&
    Array.isArray(players) &&
    players.every(isGamePlayer) &&
    Array.isArray(eliminations) &&
    eliminations.every((entry) => isElimination(entry, players.length)) &&
    (witch === null || isWitchState(witch, players.length))
  );
}

// Who is still in the game, in roster order (wolves first).
export function survivors(game: GameState): GamePlayer[] {
  return game.players.filter((player) => player.alive);
}

// Indexes of the players still in the game, for pickers that need to point back at one.
export function survivorIndexes(game: GameState): number[] {
  return game.players.flatMap((player, index) => (player.alive ? [index] : []));
}

// Everyone eliminated in the current cycle (last night, then today's vote).
export function todaysEliminations(game: GameState): EliminationRecord[] {
  return game.eliminations
    .filter((entry) => entry.day === game.day)
    .map(({ player, cause, day }) => ({ player: game.players[player], cause, day }));
}

// The village may hang one player per day.
export function hasVoted(game: GameState): boolean {
  return game.eliminations.some((entry) => entry.day === game.day && entry.cause === "vote");
}

// Hangs the player the village voted for. Ignores players already out, and a second vote on the same day.
export function voteOut(game: GameState, player: number): GameState {
  if (hasVoted(game) || !game.players[player]?.alive) return game;
  return {
    ...game,
    players: game.players.map((entry, index) => (index === player ? { ...entry, alive: false } : entry)),
    eliminations: [...game.eliminations, { player, cause: "vote", day: game.day }],
  };
}

// Who has won, or null while the game goes on. The village wins once every wolf is out;
// the wolves win once they are at least as many as the villagers still alive.
export function winner(game: GameState): GameWinner | null {
  const alive = survivors(game);
  const wolves = alive.filter((player) => player.faction === "wolf").length;
  if (wolves === 0) return "village";
  if (wolves >= alive.length - wolves) return "wolf";
  return null;
}

// Forgets the deck and the game in progress, so the next game starts from a blank setup.
export function clearGame() {
  try {
    sessionStorage.removeItem(WEREWOLF_SETUP_STORAGE_KEY);
    sessionStorage.removeItem(WEREWOLF_GAME_STORAGE_KEY);
  } catch {
    // Storage can be unavailable (e.g. private mode); there is then nothing to clear.
  }
}

// Indexes of the villagers still alive: who the wolves can pick at night.
export function villagerTargets(game: GameState): number[] {
  return survivorIndexes(game).filter((index) => game.players[index].faction === "village");
}

// After today's vote, if nobody has won yet, the next night begins.
export function canStartNextNight(game: GameState): boolean {
  return game.phase === "day" && hasVoted(game) && winner(game) === null;
}

export function startNextNight(game: GameState): GameState {
  return canStartNextNight(game) ? { ...game, day: game.day + 1, phase: "night" } : game;
}

// The Witch while she is alive to take her turn, or null.
export function livingWitch(game: GameState): WitchState | null {
  return game.witch && game.players[game.witch.player].alive ? game.witch : null;
}

// Indexes of the players the Witch can poison: everyone alive but herself.
export function poisonTargets(game: GameState): number[] {
  return survivorIndexes(game).filter((index) => index !== game.witch?.player);
}

// Ends a night after the first: the wolves' victim and anyone the Witch poisons are eliminated and
// the day begins. Ignores a victim who is not a living villager, and potions she cannot use.
export function endNight(game: GameState, victim: number, turn: WitchTurn = NO_POTIONS): GameState {
  if (game.phase !== "night" || !villagerTargets(game).includes(victim)) return game;
  const witch = livingWitch(game);
  const heal = turn.heal && witch !== null && !witch.healUsed;
  const canPoison = witch !== null && !witch.poisonUsed;
  const poison =
    canPoison && turn.poison !== null && poisonTargets(game).includes(turn.poison) ? turn.poison : null;
  const deaths = nightDeaths(victim, { heal, poison }, game.day);
  return {
    ...game,
    phase: "day",
    players: game.players.map((entry, index) =>
      deaths.some(({ player }) => player === index) ? { ...entry, alive: false } : entry,
    ),
    eliminations: [...game.eliminations, ...deaths],
    witch: witch
      ? { ...witch, healUsed: witch.healUsed || heal, poisonUsed: witch.poisonUsed || poison !== null }
      : game.witch,
  };
}
