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
