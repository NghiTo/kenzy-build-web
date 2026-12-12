import { Activity } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { ROUTES, WEREWOLF_DEFAULT_SETUP, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { saveGameSetup } from "@/lib/werewolf";
import WerewolfNightScreen from "..";

const replace = jest.fn();
// Like Next.js, return the same router object on every render.
const router = { replace, push: jest.fn() };

jest.mock("next/navigation", () => ({
  useRouter: () => router,
}));

const SETUP = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, villager: 2 } };
const wolfSlot = WEREWOLF_NIGHT_TEXT.factions.wolf.slot(1);

describe("WerewolfNightScreen", () => {
  afterEach(() => sessionStorage.clear());

  it("renders the night for the saved deck", () => {
    saveGameSetup(SETUP);
    renderWithTheme(<WerewolfNightScreen />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.heading })).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(3);
    expect(replace).not.toHaveBeenCalled();
  });

  it("sends the host back to setup when no deck was saved", () => {
    renderWithTheme(<WerewolfNightScreen />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });

  it("starts a fresh night after the page is hidden (navigating away)", async () => {
    saveGameSetup(SETUP);
    const { rerender } = renderWithTheme(
      <Activity mode="visible">
        <WerewolfNightScreen />
      </Activity>,
    );
    await userEvent.type(screen.getByRole("textbox", { name: wolfSlot }), WEREWOLF_NIGHT_TEXT.heading);

    rerender(
      <Activity mode="hidden">
        <WerewolfNightScreen />
      </Activity>,
    );
    rerender(
      <Activity mode="visible">
        <WerewolfNightScreen />
      </Activity>,
    );

    expect(screen.getByRole("textbox", { name: wolfSlot })).toHaveValue("");
  });
});
