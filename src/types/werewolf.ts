import type { IconName } from "@/components/ui/Icon/paths";

export type Faction = "wolf" | "village" | "third";

export type FactionFilter = "all" | Faction;

export type RoleId = "werewolf" | "cursedWolf" | "seer" | "bodyguard" | "witch" | "hunter" | "villager" | "fool";

export type RoleDefinition = {
  id: RoleId;
  faction: Faction;
  icon: IconName;
  name: string;
  description: string;
  // Most cards of this role in one deck (e.g. a single Witch). No limit when left out.
  max?: number;
};

// How many cards of each role are in the deck.
export type RoleCounts = Record<RoleId, number>;

// The deck chosen on the setup screen, handed to the night screen.
export type GameSetup = {
  players: number;
  roles: RoleCounts;
};

// Factions that get named player slots on the first night.
export type NightFaction = "wolf" | "village";

export type NightStatus = "missingNames" | "missingTarget" | "ready";

export type NightProgress = {
  filled: number;
  total: number;
  missing: number;
  status: NightStatus;
};

// Why the deck cannot start yet, or "ready".
export type DeckCheck =
  | { status: "needMore"; count: number }
  | { status: "tooMany"; count: number }
  | { status: "tooManyWolves"; count: number }
  | { status: "noWolves" }
  | { status: "ready" };

export type DeckSummary = {
  total: number;
  byFaction: Record<Faction, number>;
};

export type GamePlayer = {
  name: string;
  faction: NightFaction;
  alive: boolean;
};

// The side that has won the game.
export type GameWinner = NightFaction;

// How a player left the game: killed by the wolves at night, or hanged by the village vote.
export type EliminationCause = "wolves" | "vote";

export type Elimination = {
  // Index into GameState.players.
  player: number;
  cause: EliminationCause;
  // Night N comes before Day N, so both count as cycle N.
  day: number;
};

// Which half of the cycle the game is in. Night N comes before Day N.
export type GamePhase = "night" | "day";

// The game in progress, handed between the night and day screens.
export type GameState = {
  day: number;
  phase: GamePhase;
  // Wolves first, then villagers, in the order they were named.
  players: GamePlayer[];
  // In the order they happened.
  eliminations: Elimination[];
};

// An elimination with the player it is about.
export type EliminationRecord = {
  player: GamePlayer;
  cause: EliminationCause;
  day: number;
};
