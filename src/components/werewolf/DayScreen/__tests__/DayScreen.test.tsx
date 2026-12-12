import { Activity } from "react";
import { renderWithTheme, screen } from "@/test/render";
import { ROUTES, WEREWOLF_DAY_TEXT } from "@/constants";
import { saveGameState, startDayOne, startNextNight, voteOut } from "@/lib/werewolf";
import DayScreen from "..";

const replace = jest.fn();
// Like Next.js, return the same router object on every render.
const router = { replace, push: jest.fn() };

jest.mock("next/navigation", () => ({
  useRouter: () => router,
}));

const survivorsHeading = () => screen.getByRole("region", { name: WEREWOLF_DAY_TEXT.survivorsTitle });

describe("DayScreen", () => {
  afterEach(() => {
    sessionStorage.clear();
    replace.mockClear();
  });

  it("renders the morning for the saved game", () => {
    saveGameState(startDayOne(["Anna"], ["Ben", "Chi"], 0));
    renderWithTheme(<DayScreen />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_DAY_TEXT.heading })).toBeInTheDocument();
    expect(survivorsHeading()).toHaveTextContent(WEREWOLF_DAY_TEXT.survivorsCount(2));
    expect(replace).not.toHaveBeenCalled();
  });

  it("sends the host back to setup when no game was saved", () => {
    renderWithTheme(<DayScreen />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });

  it("sends a game that is in its night to the night screen", () => {
    saveGameState(startNextNight(voteOut(startDayOne(["Anna"], ["Ben", "Chi", "Dan", "Eve"], 0), 2)));
    renderWithTheme(<DayScreen />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith(ROUTES.werewolfNight);
  });

  it("reads the latest game when the page is shown again", () => {
    saveGameState(startDayOne(["Anna"], ["Ben", "Chi"], 0));
    const { rerender } = renderWithTheme(
      <Activity mode="visible">
        <DayScreen />
      </Activity>,
    );

    rerender(
      <Activity mode="hidden">
        <DayScreen />
      </Activity>,
    );
    saveGameState(startDayOne(["Anna"], ["Ben", "Chi", "Dan"], 0));
    rerender(
      <Activity mode="visible">
        <DayScreen />
      </Activity>,
    );

    expect(survivorsHeading()).toHaveTextContent(WEREWOLF_DAY_TEXT.survivorsCount(3));
  });
});
