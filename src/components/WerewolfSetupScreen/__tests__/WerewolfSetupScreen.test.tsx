import { Activity } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import WerewolfSetupScreen from "..";

const { players } = WEREWOLF_DEFAULT_SETUP;
const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
const addVillager = () =>
  userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(villager.name) }));

describe("WerewolfSetupScreen", () => {
  it("starts with the default player count and no roles picked", () => {
    renderWithTheme(<WerewolfSetupScreen />);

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
    renderWithTheme(<WerewolfSetupScreen />);

    for (let i = 0; i < players; i += 1) await addVillager();
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(players, players));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.confirm })).toBeEnabled();

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increasePlayers }));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.needMore(1) })).toBeDisabled();

    await addVillager();
    await addVillager();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.tooMany(1) })).toBeDisabled();
  });

  it("starts a fresh setup after the page is hidden (navigating away)", async () => {
    const { rerender } = renderWithTheme(
      <Activity mode="visible">
        <WerewolfSetupScreen />
      </Activity>,
    );

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(12) }));
    await addVillager();
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.wolf }));

    rerender(
      <Activity mode="hidden">
        <WerewolfSetupScreen />
      </Activity>,
    );
    rerender(
      <Activity mode="visible">
        <WerewolfSetupScreen />
      </Activity>,
    );

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.playerCount(players))).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(0, players));
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.all })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
