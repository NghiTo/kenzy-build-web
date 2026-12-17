import { Activity } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { ROUTES, WEREWOLF_DEFAULT_SETUP, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { saveGameSetup, saveGameState, startDayOne, startNextNight, voteOut } from "@/lib/werewolf";
import NightScreen from "..";

const replace = jest.fn();
// Like Next.js, return the same router object on every render.
const router = { replace, push: jest.fn() };

jest.mock("next/navigation", () => ({
  useRouter: () => router,
}));

const SETUP = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, villager: 2 } };
const wolfSlot = WEREWOLF_NIGHT_TEXT.factions.wolf.slot(1);

describe("NightScreen", () => {
  afterEach(() => sessionStorage.clear());

  it("renders the night for the saved deck", () => {
    saveGameSetup(SETUP);
    renderWithTheme(<NightScreen />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.heading })).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(4); // 3 players + the wolves' victim
    expect(replace).not.toHaveBeenCalled();
  });

  it("plays a later night when the game is waiting for one", () => {
    saveGameSetup(SETUP);
    saveGameState(startNextNight(voteOut(startDayOne(["Anna"], ["Ben", "Chi", "Dan", "Eve"], 0), 2)));
    renderWithTheme(<NightScreen />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.laterHeading(2) })).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("sends the host back to setup when no deck was saved", () => {
    renderWithTheme(<NightScreen />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });

  it("starts a fresh night after the page is hidden (navigating away)", async () => {
    saveGameSetup(SETUP);
    const { rerender } = renderWithTheme(
      <Activity mode="visible">
        <NightScreen />
      </Activity>,
    );
    await userEvent.type(screen.getByRole("textbox", { name: wolfSlot }), WEREWOLF_NIGHT_TEXT.heading);

    rerender(
      <Activity mode="hidden">
        <NightScreen />
      </Activity>,
    );
    rerender(
      <Activity mode="visible">
        <NightScreen />
      </Activity>,
    );

    expect(screen.getByRole("textbox", { name: wolfSlot })).toHaveValue("");
  });
});
