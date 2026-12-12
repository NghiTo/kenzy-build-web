import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_PLAYER_LIMITS, WEREWOLF_ROLES } from "@/constants";
import { WEREWOLF_GAME_STORAGE_KEY, WEREWOLF_SETUP_STORAGE_KEY } from "@/constants";
import {
  canStartNextNight,
  changeRoleCount,
  clearGame,
  canAddRole,
  checkDeck,
  factionLimit,
  maxWolves,
  clampPlayerCount,
  loadGameSetup,
  loadGameState,
  namedTarget,
  villageSlot,
  nightProgress,
  parsePlayerCount,
  saveGameSetup,
  saveGameState,
  startDayOne,
  startNextNight,
  villagerTargets,
  wolvesKill,
  summarizeDeck,
  survivorIndexes,
  survivors,
  hasVoted,
  todaysEliminations,
  voteOut,
  winner,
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

describe("villageSlot", () => {
  it("numbers Witch slots first, then villagers from 1", () => {
    expect(villageSlot(0, 1)).toEqual({ witch: true, number: 1 });
    expect(villageSlot(1, 1)).toEqual({ witch: false, number: 1 });
    expect(villageSlot(3, 1)).toEqual({ witch: false, number: 3 });
    expect(villageSlot(0, 0)).toEqual({ witch: false, number: 1 });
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
  const wolf = WEREWOLF_ROLES.find((role) => role.id === "werewolf")!;
  const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
  const witch = WEREWOLF_ROLES.find((role) => role.id === "witch")!;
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

  it("stops a role at its own limit (one Witch)", () => {
    expect(canAddRole(8, deck(1, 2), witch)).toBe(true);
    expect(canAddRole(8, { ...deck(1, 2), witch: 1 }, witch)).toBe(false);
  });

  it("stops every role once the deck is full", () => {
    expect(canAddRole(6, deck(1, 5), villager)).toBe(false);
    expect(canAddRole(8, deck(1, 7), wolf)).toBe(false);
  });
});

describe("startDayOne", () => {
  const game = startDayOne(["Anna"], [" Ben ", "Chi"], 1);

  it("puts the wolves first, trims names and eliminates the target", () => {
    expect(game).toEqual({
      day: 1,
      phase: "day",
      players: [
        { name: "Anna", faction: "wolf", alive: true },
        { name: "Ben", faction: "village", alive: true },
        { name: "Chi", faction: "village", alive: false },
      ],
      eliminations: [{ player: 2, cause: "wolves", day: 1 }],
    });
  });

  it("lists the survivors and last night's victims", () => {
    expect(survivors(game).map((player) => player.name)).toEqual(["Anna", "Ben"]);
    expect(survivorIndexes(game)).toEqual([0, 1]);
    expect(todaysEliminations(game)).toEqual([
      { player: { name: "Chi", faction: "village", alive: false }, cause: "wolves", day: 1 },
    ]);
  });
});

describe("saveGameState / loadGameState", () => {
  afterEach(() => sessionStorage.clear());

  it("round-trips the game through sessionStorage", () => {
    const game = startDayOne(["Anna"], ["Ben"], 0);
    saveGameState(game);

    expect(loadGameState()).toEqual(game);
  });

  it("returns null when nothing or something malformed is stored", () => {
    expect(loadGameState()).toBeNull();

    sessionStorage.setItem(WEREWOLF_GAME_STORAGE_KEY, "not json");
    expect(loadGameState()).toBeNull();

    const badFaction = { day: 1, phase: "day", players: [{ name: "Anna", faction: "seer", alive: true }], eliminations: [] };
    sessionStorage.setItem(WEREWOLF_GAME_STORAGE_KEY, JSON.stringify(badFaction));
    expect(loadGameState()).toBeNull();

    const badVictim = {
      day: 1,
      phase: "day",
      players: [{ name: "Anna", faction: "wolf", alive: true }],
      eliminations: [{ player: 3, cause: "wolves", day: 1 }],
    };
    sessionStorage.setItem(WEREWOLF_GAME_STORAGE_KEY, JSON.stringify(badVictim));
    expect(loadGameState()).toBeNull();

    const noPhase = { day: 1, players: [{ name: "Anna", faction: "wolf", alive: true }], eliminations: [] };
    sessionStorage.setItem(WEREWOLF_GAME_STORAGE_KEY, JSON.stringify(noPhase));
    expect(loadGameState()).toBeNull();
  });
});

describe("voteOut", () => {
  const game = startDayOne(["Anna"], ["Ben", "Chi"], 1);

  it("hangs a survivor and records it as today's vote", () => {
    const next = voteOut(game, 0);

    expect(next.players[0].alive).toBe(false);
    expect(survivorIndexes(next)).toEqual([1]);
    expect(hasVoted(game)).toBe(false);
    expect(hasVoted(next)).toBe(true);
    expect(todaysEliminations(next).map(({ player, cause }) => [player.name, cause])).toEqual([
      ["Chi", "wolves"],
      ["Anna", "vote"],
    ]);
  });

  it("ignores players already out and a second vote on the same day", () => {
    expect(voteOut(game, 2)).toBe(game);
    expect(voteOut(game, 9)).toBe(game);

    const voted = voteOut(game, 0);
    expect(voteOut(voted, 1)).toBe(voted);
  });
});

describe("winner", () => {
  const game = startDayOne(["Anna"], ["Ben", "Chi", "Dan"], 0);

  it("is nobody while the wolves are outnumbered", () => {
    // 1 wolf vs 2 villagers.
    expect(winner(game)).toBeNull();
  });

  it("is the village once every wolf is out", () => {
    expect(winner(voteOut(game, 0))).toBe("village");
  });

  it("is the wolves once they match the villagers left", () => {
    // 1 wolf vs 1 villager.
    expect(winner(voteOut(game, 2))).toBe("wolf");
  });
});

describe("clearGame", () => {
  it("forgets the deck and the game in progress", () => {
    saveGameSetup({ players: 12, roles: DECK });
    saveGameState(startDayOne(["Anna"], ["Ben"], 0));

    clearGame();

    expect(loadGameSetup()).toBeNull();
    expect(loadGameState()).toBeNull();
  });
});

describe("next nights", () => {
  // Day 1: Anna and Eve (wolves); Chi died on night 1. Ben, Dan, Fay, Gus still alive.
  const dayOne = startDayOne(["Anna", "Eve"], ["Ben", "Chi", "Dan", "Fay", "Gus"], 1);

  it("start only after today's vote, and only while nobody has won", () => {
    expect(canStartNextNight(dayOne)).toBe(false);
    expect(startNextNight(dayOne)).toBe(dayOne);

    const voted = voteOut(dayOne, 6);
    expect(canStartNextNight(voted)).toBe(true);
    expect(startNextNight(voted)).toEqual({ ...voted, day: 2, phase: "night" });

    // 2 wolves vs 1 villager: the wolves have won.
    const over = { ...voted, players: voted.players.map((player, index) => ({ ...player, alive: index < 2 || index === 2 })) };
    expect(canStartNextNight(over)).toBe(false);
  });

  it("let the wolves kill a living villager, which starts the next day", () => {
    const night = startNextNight(voteOut(dayOne, 6));
    expect(villagerTargets(night)).toEqual([2, 4, 5]);

    const day = wolvesKill(night, 4);
    expect(day.phase).toBe("day");
    expect(day.day).toBe(2);
    expect(day.players[4].alive).toBe(false);
    expect(todaysEliminations(day)).toEqual([{ player: { ...night.players[4], alive: false }, cause: "wolves", day: 2 }]);
    expect(hasVoted(day)).toBe(false);
  });

  it("ignore wolves, the dead, and kills outside the night", () => {
    const night = startNextNight(voteOut(dayOne, 6));

    expect(wolvesKill(night, 0)).toBe(night);
    expect(wolvesKill(night, 3)).toBe(night);
    expect(wolvesKill(dayOne, 2)).toBe(dayOne);
  });
});
