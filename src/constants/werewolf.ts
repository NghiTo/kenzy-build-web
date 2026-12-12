import { plural } from "@/lib/plural";
import type { Faction, FactionFilter, RoleCounts, RoleDefinition, RoleId } from "@/types/werewolf";

// sessionStorage key for the deck passed from setup to the night screen.
export const WEREWOLF_SETUP_STORAGE_KEY = "werewolf_setup";

// The game in progress (players, who is alive), handed from night to day.
export const WEREWOLF_GAME_STORAGE_KEY = "werewolf_game";

export const WEREWOLF_PLAYER_LIMITS = { min: 6, max: 24 } as const;

// Balance rule: at most 1 wolf per this many players (6 players → 1 wolf, 8 → 2, 12 → 3),
// and every game needs at least 1 wolf.
export const WEREWOLF_PLAYERS_PER_WOLF = 4;

export const WEREWOLF_PLAYER_PRESETS = [6, 8, 10, 12] as const;

// Every designed role. Only the ones in WEREWOLF_ENABLED_ROLE_IDS are offered in setup.
const WEREWOLF_ROLE_CATALOG = [
  {
    id: "werewolf",
    faction: "wolf",
    icon: "pets",
    name: "Werewolf",
    description: "Eliminates 1 player each night",
  },
  {
    id: "cursedWolf",
    faction: "wolf",
    icon: "fire",
    name: "Cursed Wolf",
    description: "Turns 1 victim into a wolf",
  },
  {
    id: "seer",
    faction: "village",
    icon: "visibility",
    name: "Seer",
    description: "Checks 1 player’s faction each night",
  },
  {
    id: "bodyguard",
    faction: "village",
    icon: "shield",
    name: "Bodyguard",
    description: "Protects 1 player from wolves",
  },
  {
    id: "witch",
    faction: "village",
    icon: "potion",
    name: "Witch",
    description: "1 heal potion, 1 poison potion",
    max: 1,
  },
  {
    id: "hunter",
    faction: "village",
    icon: "target",
    name: "Hunter",
    description: "Takes 1 player down on death",
  },
  {
    id: "villager",
    faction: "village",
    icon: "person",
    name: "Villager",
    description: "Deduce and vote each day",
  },
  {
    id: "fool",
    faction: "third",
    icon: "jester",
    name: "Fool",
    description: "Wins if voted out",
  },
] as const satisfies readonly RoleDefinition[];

// For now setup only offers the basic roles. Add ids here to bring the others back.
export const WEREWOLF_ENABLED_ROLE_IDS: readonly RoleId[] = ["werewolf", "witch", "villager"];

export const WEREWOLF_ROLES: readonly RoleDefinition[] = WEREWOLF_ROLE_CATALOG.filter((role) =>
  WEREWOLF_ENABLED_ROLE_IDS.includes(role.id),
);

const FACTIONS: readonly Faction[] = ["wolf", "village", "third"];

// "All" plus every faction that has at least one enabled role.
export const WEREWOLF_FACTION_FILTERS: readonly FactionFilter[] = [
  "all",
  ...FACTIONS.filter((faction) => WEREWOLF_ROLES.some((role) => role.faction === faction)),
];

// A new game starts with 6 players and an empty deck: the moderator picks every role.
export const WEREWOLF_DEFAULT_SETUP = {
  players: 6,
  roles: {
    werewolf: 0,
    cursedWolf: 0,
    seer: 0,
    bodyguard: 0,
    witch: 0,
    hunter: 0,
    villager: 0,
    fool: 0,
  },
} as const satisfies { players: number; roles: RoleCounts };


export const WEREWOLF_SETUP_TEXT = {
  pageTitle: "Werewolf Setup — Game Vault",
  eyebrow: "Werewolf · Moderator",
  heading: "New game setup",
  backLabel: "Back to game list",
  playersStep: "Player count",
  rolesStep: "Choose roles",
  playerCount: (count: number) => plural(count, "player", "players"),
  presetsLabel: "Quick player count",
  customLabel: `Custom (${WEREWOLF_PLAYER_LIMITS.min}–${WEREWOLF_PLAYER_LIMITS.max})`,
  decreasePlayers: "Remove 1 player",
  increasePlayers: "Add 1 player",
  filtersLabel: "Filter by faction",
  filters: {
    all: "All",
    wolf: "Werewolves",
    village: "Villagers",
    third: "Third Party",
  } satisfies Record<FactionFilter, string>,
  decreaseRole: (name: string) => `Remove 1 ${name}`,
  increaseRole: (name: string) => `Add 1 ${name}`,
  selected: (selected: number, players: number) => `Selected ${selected} / ${players} roles`,
  summaryLabel: "Roles by faction",
  factionSummary: {
    wolf: (count: number) => plural(count, "Wolf", "Wolves"),
    village: (count: number) => plural(count, "Villager", "Villagers"),
    third: (count: number) => `${count} Third Party`,
  } satisfies Record<Faction, (count: number) => string>,
  startGame: "Start game",
  needMore: (count: number) => `Add ${plural(count, "more role", "more roles")}`,
  tooMany: (count: number) => `Remove ${plural(count, "role", "roles")}`,
  wolfLimit: (max: number) => `Max ${plural(max, "wolf", "wolves")}`,
  tooManyWolves: (count: number) => `Remove ${plural(count, "wolf", "wolves")}`,
  needWolf: "Add at least 1 wolf",
} as const;
