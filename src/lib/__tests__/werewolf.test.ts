import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_PLAYER_LIMITS, WEREWOLF_ROLES } from "@/constants";
import { changeRoleCount, clampPlayerCount, parsePlayerCount, summarizeDeck } from "../werewolf";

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
