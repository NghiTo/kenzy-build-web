import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { ROUTES, WEREWOLF_DAY_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { loadGameState, startDayOne, startNextNight, voteOut, wolvesKill } from "@/lib/werewolf";
import NextNight from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

// Night 2: Anna and Eve (wolves), Ben, Dan, Fay alive; Chi died on night 1, Gus was voted out.
const NIGHT_TWO = startNextNight(voteOut(startDayOne(["Anna", "Eve"], ["Ben", "Chi", "Dan", "Fay", "Gus"], 1), 6));
const { target: TARGET } = WEREWOLF_NIGHT_TEXT;
const targetSelect = () => screen.getByRole("combobox", { name: TARGET.title });

describe("NextNight", () => {
  afterEach(() => {
    sessionStorage.clear();
    push.mockClear();
  });

  it("shows the night number and the table make-up, without names or player lists", () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.laterEyebrow(2))).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.laterHeading(2) })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.summary(5, 2, 3))).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: WEREWOLF_DAY_TEXT.survivorsTitle })).not.toBeInTheDocument();
  });

  it("offers only the living villagers as targets", () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);

    expect(within(targetSelect()).getAllByRole("option").map((option) => option.textContent)).toEqual([
      TARGET.placeholder,
      "Ben",
      "Dan",
      "Fay",
    ]);
    expect(targetSelect()).toHaveAccessibleDescription(TARGET.laterHint);
  });

  it("needs a target, then saves the kill and starts the next day", async () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);
    expect(screen.getByRole("button", { name: WEREWOLF_NIGHT_TEXT.needTarget })).toBeDisabled();

    await userEvent.selectOptions(targetSelect(), "Dan");
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_NIGHT_TEXT.finish(2) }));

    expect(loadGameState()).toEqual(wolvesKill(NIGHT_TWO, 4));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfDay);
  });
});
