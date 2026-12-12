import { Activity } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { ROUTES, WEREWOLF_DEFAULT_SETUP, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import { loadGameSetup, maxWolves } from "@/lib/werewolf";
import SetupScreen from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const { players } = WEREWOLF_DEFAULT_SETUP;
const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
const werewolf = WEREWOLF_ROLES.find((role) => role.id === "werewolf")!;
const addVillager = () =>
  userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(villager.name) }));
const addWolf = () =>
  userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(werewolf.name) }));

// A balanced deck for the default player count: as many wolves as allowed, villagers for the rest.
const wolves = maxWolves(players);
async function pickBalancedDeck() {
  for (let i = 0; i < wolves; i += 1) await addWolf();
  for (let i = wolves; i < players; i += 1) await addVillager();
}

describe("SetupScreen", () => {
  it("starts with the default player count and no roles picked", () => {
    renderWithTheme(<SetupScreen />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_SETUP_TEXT.heading })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_SETUP_TEXT.playerCount(players))).toBeInTheDocument();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(players) })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(0, players));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.needMore(players) })).toBeDisabled();
  });

  it("keeps the dock in sync with the player count and the roles", async () => {
    renderWithTheme(<SetupScreen />);

    await pickBalancedDeck();
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(players, players));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.startGame })).toBeEnabled();

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increasePlayers }));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.needMore(1) })).toBeDisabled();

    // The deck is short by 1, so one more villager fills it.
    await addVillager();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.startGame })).toBeEnabled();

    // A full deck blocks "+"; lowering the player count makes it too big.
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(villager.name) })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreasePlayers }));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.tooMany(1) })).toBeDisabled();
  });

  it("starts a fresh setup after the page is hidden (navigating away)", async () => {
    const { rerender } = renderWithTheme(
      <Activity mode="visible">
        <SetupScreen />
      </Activity>,
    );

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(12) }));
    await addVillager();
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.wolf }));

    rerender(
      <Activity mode="hidden">
        <SetupScreen />
      </Activity>,
    );
    rerender(
      <Activity mode="visible">
        <SetupScreen />
      </Activity>,
    );

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.playerCount(players))).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(0, players));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.all })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("saves the deck and opens the first night when the game starts", async () => {
    renderWithTheme(<SetupScreen />);

    await pickBalancedDeck();
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.startGame }));

    expect(loadGameSetup()).toEqual({
      players,
      roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: wolves, villager: players - wolves },
    });
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfNight);
  });

  it("keeps wolves within the limit for the player count", async () => {
    renderWithTheme(<SetupScreen />);
    await pickBalancedDeck();

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(werewolf.name) })).toBeDisabled();

    // More players raises the limit: 8 players allow 2 wolves.
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(8) }));
    expect(screen.getByText(WEREWOLF_SETUP_TEXT.wolfLimit(2))).toBeInTheDocument();
    await addWolf();
    await addVillager();

    // Back to 6 players: the limit drops to 1, so the second wolf must go.
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(6) }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(villager.name) }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(villager.name) }));
    expect(screen.getByText(WEREWOLF_SETUP_TEXT.wolfLimit(1))).toBeInTheDocument();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.tooManyWolves(1) })).toBeDisabled();
  });
});
