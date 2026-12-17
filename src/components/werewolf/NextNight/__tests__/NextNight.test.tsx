import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { ROUTES, WEREWOLF_DAY_TEXT, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { loadGameState, startDayOne, startNextNight, voteOut, endNight } from "@/lib/werewolf";
import NextNight from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

// Night 2: Anna and Eve (wolves), Ben, Dan, Fay alive; Chi died on night 1, Gus was voted out.
const NIGHT_TWO = startNextNight(voteOut(startDayOne(["Anna", "Eve"], ["Ben", "Chi", "Dan", "Fay", "Gus"], 1), 6));
// The same night with a Witch: Wendy (2) is alive, Ben (3) died on night 1, Gus (7) was voted out.
const WITCH_NIGHT = startNextNight(
  voteOut(startDayOne(["Anna", "Eve"], ["Wendy", "Ben", "Chi", "Dan", "Fay", "Gus"], 1, undefined, true), 7),
);
const { target: TARGET, witch: WITCH, laterStatus: STATUS } = WEREWOLF_NIGHT_TEXT;
const targetSelect = () => screen.getByRole("combobox", { name: TARGET.laterTitle });

const { factionLabels, witchLabel, playerWithRole } = WEREWOLF_GAME_TEXT;
const wolf = (name: string) => playerWithRole(name, factionLabels.wolf);
const villager = (name: string) => playerWithRole(name, factionLabels.village);

describe("NextNight", () => {
  afterEach(() => {
    sessionStorage.clear();
    push.mockClear();
  });

  it("shows the night number and the table make-up, without names or player lists", () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.laterEyebrow(2))).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.laterHeading(2) })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.laterSummary(5, 2, 3))).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: WEREWOLF_DAY_TEXT.survivorsTitle })).not.toBeInTheDocument();
  });

  it("offers only the living villagers as targets", () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);

    expect(within(targetSelect()).getAllByRole("option").map((option) => option.textContent)).toEqual([
      TARGET.placeholder,
      villager("Ben"),
      villager("Dan"),
      villager("Fay"),
    ]);
    expect(targetSelect()).toHaveAccessibleDescription(TARGET.laterHint);
  });

  it("needs a target, then saves the kill and starts the next day", async () => {
    renderWithTheme(<NextNight game={NIGHT_TWO} />);
    expect(screen.getByRole("button", { name: WEREWOLF_NIGHT_TEXT.laterNeedTarget })).toBeDisabled();

    expect(screen.getByRole("status")).toHaveTextContent(STATUS.noTarget);
    expect(screen.getByText(STATUS.pending)).toBeInTheDocument();

    await userEvent.selectOptions(targetSelect(), villager("Dan"));
    expect(screen.getByRole("status")).toHaveTextContent(STATUS.target("Dan"));
    expect(screen.getByText(STATUS.ready)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_NIGHT_TEXT.finish(2) }));

    expect(loadGameState()).toEqual(endNight(NIGHT_TWO, 4));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfDay);
  });

  it("has no Witch turn without a living Witch", () => {
    const dead = endNight(WITCH_NIGHT, 2);
    const { unmount } = renderWithTheme(<NextNight game={{ ...dead, phase: "night", day: 3 }} />);
    expect(screen.queryByRole("region", { name: WITCH.turnHeading })).not.toBeInTheDocument();
    unmount();

    renderWithTheme(<NextNight game={NIGHT_TWO} />);
    expect(screen.queryByRole("region", { name: WITCH.turnHeading })).not.toBeInTheDocument();
  });

  it("lets the Witch heal the victim and poison anyone alive but herself", async () => {
    renderWithTheme(<NextNight game={WITCH_NIGHT} />);
    const turn = within(screen.getByRole("region", { name: WITCH.turnHeading }));
    const heal = turn.getByRole("checkbox", { name: WITCH.potions.healLabel });
    const poison = turn.getByRole("combobox", { name: WITCH.potions.poisonTitle });
    expect(heal).toBeDisabled();
    expect(within(targetSelect()).getByRole("option", { name: playerWithRole("Wendy", witchLabel) })).toBeInTheDocument();
    expect(within(poison).getAllByRole("option").map((option) => option.textContent)).toEqual([
      WITCH.potions.noPoison,
      wolf("Anna"),
      wolf("Eve"),
      villager("Chi"),
      villager("Dan"),
      villager("Fay"),
    ]);

    await userEvent.selectOptions(targetSelect(), villager("Dan"));
    await userEvent.click(heal);
    await userEvent.selectOptions(poison, wolf("Anna"));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_NIGHT_TEXT.finish(2) }));

    expect(loadGameState()).toEqual(endNight(WITCH_NIGHT, 5, { heal: true, poison: 0 }));
  });

  it("locks the potions spent on earlier nights", () => {
    const spent = { ...WITCH_NIGHT, witch: { player: 2, healUsed: true, poisonUsed: true } };
    renderWithTheme(<NextNight game={spent} />);

    expect(screen.getByRole("checkbox", { name: WITCH.potions.healUsed })).toBeDisabled();
    expect(screen.getByRole("combobox", { name: WITCH.potions.poisonTitle })).toBeDisabled();
  });
});
