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

export type DeckSummary = {
  total: number;
  byFaction: Record<Faction, number>;
};
