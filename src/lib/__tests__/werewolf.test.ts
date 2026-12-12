import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_PLAYER_LIMITS, WEREWOLF_ROLES } from "@/constants";
import { WEREWOLF_SETUP_STORAGE_KEY } from "@/constants";
import {
  changeRoleCount,
  canAddRole,
  checkDeck,
  factionLimit,
  maxWolves,
  clampPlayerCount,
  loadGameSetup,
  namedTarget,
  nightProgress,
  parsePlayerCount,
  saveGameSetup,
  summarizeDeck,
} from "../werewolf";

const DECK = { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 3, villager: 9 };

describe("clampPlayerCount", () => {
  it("keeps counts inside the supported range", () => {
    expect(clampPlayerCount(WEREWOLF_PLAYER_LIMITS.min - 3)).toBe(WEREWOLF_PLAYER_LIMITS.min);
    expect(clampPlayerCount(WEREWOLF_PLAYER_LIMITS.max + 3)).toBe(WEREWOLF_PLAYER_LIMITS.max);
    expect(clampPlayerCount(12.4)).toBe(12);
  });
});

describe("parsePlayerCount", () => {
  it("parses and clamps typed numbers", () => {
    expect(parsePlayerCount("9", 12)).toBe(9);
    expect(parsePlayerCount("99", 12)).toBe(WEREWOLF_PLAYER_LIMITS.max);
  });

  it("keeps the fallback for text that is not a number", () => {
    expect(parsePlayerCount("", 12)).toBe(12);
    expect(parsePlayerCount("abc", 10)).toBe(10);
  });
});

describe("changeRoleCount", () => {
  it("adds and removes cards", () => {
    expect(changeRoleCount(DECK, "villager", 1).villager).toBe(10);
    expect(changeRoleCount(DECK, "werewolf", -1).werewolf).toBe(2);
  });

  it("never goes below 0 or above the max player count", () => {
    expect(changeRoleCount(DECK, "seer", -1)).toBe(DECK);

    const full = { ...DECK, villager: WEREWOLF_PLAYER_LIMITS.max };
    expect(changeRoleCount(full, "villager", 1)).toBe(full);
  });
});

describe("summarizeDeck", () => {
  it("totals the deck and splits it by faction", () => {
    expect(summarizeDeck(DECK)).toEqual({
      total: 12,
      byFaction: { wolf: 3, village: 9, third: 0 },
    });
  });

  it("only counts roles that are enabled in setup", () => {
    const hidden = WEREWOLF_ROLES.some((role) => role.id === "seer") ? 0 : 1;
    expect(summarizeDeck({ ...DECK, seer: 1 }).total).toBe(12 + 1 - hidden);
  });

  it("starts empty for the default deck", () => {
    expect(summarizeDeck({ ...WEREWOLF_DEFAULT_SETUP.roles })).toEqual({
      total: 0,
      byFaction: { wolf: 0, village: 0, third: 0 },
    });
  });
});

describe("saveGameSetup / loadGameSetup", () => {
  afterEach(() => sessionStorage.clear());

  it("round-trips the deck through sessionStorage", () => {
    const setup = { players: 12, roles: DECK };
    saveGameSetup(setup);

    expect(loadGameSetup()).toEqual(setup);
  });

  it("returns null when nothing or something malformed is stored", () => {
    expect(loadGameSetup()).toBeNull();

    sessionStorage.setItem(WEREWOLF_SETUP_STORAGE_KEY, "not json");
    expect(loadGameSetup()).toBeNull();

    sessionStorage.setItem(WEREWOLF_SETUP_STORAGE_KEY, JSON.stringify({ players: 8, roles: { werewolf: -1 } }));
    expect(loadGameSetup()).toBeNull();
  });
});

describe("namedTarget", () => {
  it("keeps the target only while that villager has a name", () => {
    expect(namedTarget(["Anna", "  "], 0)).toBe(0);
    expect(namedTarget(["Anna", "  "], 1)).toBeNull();
    expect(namedTarget(["Anna"], null)).toBeNull();
  });
});

describe("nightProgress", () => {
  it("counts the missing names first", () => {
    expect(nightProgress(["Wolf", ""], ["Anna", " "], 0)).toEqual({
      filled: 2,
      total: 4,
      missing: 2,
      status: "missingNames",
    });
  });

  it("asks for a target once everyone is named", () => {
    expect(nightProgress(["Wolf"], ["Anna"], null).status).toBe("missingTarget");
  });

  it("is ready with every name and a named target", () => {
    expect(nightProgress(["Wolf"], ["Anna", "Ben"], 1)).toEqual({ filled: 3, total: 3, missing: 0, status: "ready" });
  });
});

describe("maxWolves", () => {
  it.each([
    [6, 1],
    [7, 1],
    [8, 2],
    [12, 3],
    [16, 4],
    [24, 6],
  ])("allows %i players up to %i wolves", (players, wolves) => {
    expect(maxWolves(players)).toBe(wolves);
  });
});

describe("checkDeck", () => {
  const deck = (wolf: number, village: number) => ({ total: wolf + village, byFaction: { wolf, village, third: 0 } });

  it("checks the size first", () => {
    expect(checkDeck(6, deck(1, 3))).toEqual({ status: "needMore", count: 2 });
    expect(checkDeck(6, deck(6, 2))).toEqual({ status: "tooMany", count: 2 });
  });

  it("caps the wolves for the player count", () => {
    expect(checkDeck(6, deck(6, 0))).toEqual({ status: "tooManyWolves", count: 5 });
    expect(checkDeck(8, deck(3, 5))).toEqual({ status: "tooManyWolves", count: 1 });
  });

  it("needs at least 1 wolf", () => {
    expect(checkDeck(6, deck(0, 6))).toEqual({ status: "noWolves" });
  });

  it("is ready for a balanced deck", () => {
    expect(checkDeck(6, deck(1, 5))).toEqual({ status: "ready" });
    expect(checkDeck(12, deck(3, 9))).toEqual({ status: "ready" });
  });
});

describe("factionLimit", () => {
  it("caps wolves by the wolf rule and leaves a seat for a wolf otherwise", () => {
    expect(factionLimit(6, "wolf")).toBe(1);
    expect(factionLimit(6, "village")).toBe(5);
    expect(factionLimit(12, "village")).toBe(11);
  });
});

describe("canAddRole", () => {
  const wolf = WEREWOLF_ROLES.find((role) => role.faction === "wolf")!;
  const villager = WEREWOLF_ROLES.find((role) => role.faction === "village")!;
  const deck = (wolves: number, villagers: number) => ({
    ...WEREWOLF_DEFAULT_SETUP.roles,
    [wolf.id]: wolves,
    [villager.id]: villagers,
  });

  it("allows roles while there is room", () => {
    expect(canAddRole(6, deck(0, 0), wolf)).toBe(true);
    expect(canAddRole(6, deck(0, 4), villager)).toBe(true);
  });

  it("stops a faction at its limit", () => {
    expect(canAddRole(6, deck(1, 0), wolf)).toBe(false);
    expect(canAddRole(6, deck(0, 5), villager)).toBe(false);
    expect(canAddRole(6, deck(0, 5), wolf)).toBe(true);
  });

  it("stops every role once the deck is full", () => {
    expect(canAddRole(6, deck(1, 5), villager)).toBe(false);
    expect(canAddRole(8, deck(1, 7), wolf)).toBe(false);
  });
});
