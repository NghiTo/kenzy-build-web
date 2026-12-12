import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { ROUTES, WEREWOLF_DAY_TEXT, WEREWOLF_DEFAULT_SETUP, WEREWOLF_GAME_TEXT } from "@/constants";
import { loadGameSetup, loadGameState, saveGameSetup, startDayOne, startNextNight, voteOut } from "@/lib/werewolf";
import Morning from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const GAME = startDayOne(["Anna"], ["Ben", "Chi", "Dan"], 1);
// Two wolves and plenty of villagers, so one vote does not end the game.
const LONG_GAME = startDayOne(["Anna", "Eve"], ["Ben", "Chi", "Dan", "Fay", "Gus"], 1);
const { vote: VOTE } = WEREWOLF_DAY_TEXT;

const victimCard = (count: number) => screen.getByRole("article", { name: WEREWOLF_DAY_TEXT.victimHeading(count) });
const survivorList = () => screen.getByRole("region", { name: WEREWOLF_DAY_TEXT.survivorsTitle });
const voteButton = (name: string) => screen.getByRole("button", { name });

describe("Morning", () => {
  afterEach(() => {
    sessionStorage.clear();
    push.mockClear();
  });

  it("shows the day, last night's victim and the survivors", () => {
    renderWithTheme(<Morning game={GAME} />);

    expect(screen.getByText(WEREWOLF_DAY_TEXT.eyebrow(1))).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_DAY_TEXT.heading })).toBeInTheDocument();

    expect(within(victimCard(1)).getAllByRole("listitem")).toHaveLength(1);
    expect(within(victimCard(1)).getByText("Chi")).toBeInTheDocument();

    expect(within(survivorList()).getByText(WEREWOLF_DAY_TEXT.survivorsCount(3))).toBeInTheDocument();
    expect(within(survivorList()).getAllByRole("listitem").map((row) => row.textContent)).toEqual([
      `Anna${WEREWOLF_GAME_TEXT.factionLabels.wolf}`,
      `Ben${WEREWOLF_GAME_TEXT.factionLabels.village}`,
      `Dan${WEREWOLF_GAME_TEXT.factionLabels.village}`,
    ]);

    expect(voteButton(WEREWOLF_DAY_TEXT.startVoting)).toBeEnabled();
  });

  it("hangs the voted player: moves them to the eliminated list and saves the game", async () => {
    renderWithTheme(<Morning game={LONG_GAME} />);

    await userEvent.click(voteButton(WEREWOLF_DAY_TEXT.startVoting));
    const dialog = screen.getByRole("dialog", { name: VOTE.title });
    // Only survivors can be picked.
    expect(within(dialog).queryByRole("option", { name: "Chi" })).not.toBeInTheDocument();
    await userEvent.selectOptions(within(dialog).getByRole("combobox", { name: VOTE.selectLabel }), "Anna");
    await userEvent.click(within(dialog).getByRole("button", { name: VOTE.confirm }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(within(victimCard(2)).getAllByRole("listitem")[1]).toHaveTextContent(`Anna${WEREWOLF_DAY_TEXT.causes.vote.label}`);
    expect(within(survivorList()).getByText(WEREWOLF_DAY_TEXT.survivorsCount(5))).toBeInTheDocument();
    expect(within(survivorList()).queryByText("Anna")).not.toBeInTheDocument();
    expect(loadGameState()).toEqual(voteOut(LONG_GAME, 0));
    expect(screen.getByText(WEREWOLF_DAY_TEXT.eyebrow(1))).toBeInTheDocument();

    // Nobody has won, so the day ends with the next night.
    expect(screen.queryByRole("button", { name: WEREWOLF_DAY_TEXT.startVoting })).not.toBeInTheDocument();
    await userEvent.click(voteButton(WEREWOLF_DAY_TEXT.startNight(2)));
    expect(loadGameState()).toEqual(startNextNight(voteOut(LONG_GAME, 0)));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfNight);
  });

  it("announces the village win once the last wolf is out, then starts a new game", async () => {
    saveGameSetup(WEREWOLF_DEFAULT_SETUP);
    renderWithTheme(<Morning game={GAME} />);

    await userEvent.click(voteButton(WEREWOLF_DAY_TEXT.startVoting));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: VOTE.selectLabel }), "Anna");
    await userEvent.click(screen.getByRole("button", { name: VOTE.confirm }));

    expect(screen.getByRole("dialog", { name: WEREWOLF_DAY_TEXT.win.sides.village.title })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_DAY_TEXT.gameOverEyebrow)).toBeInTheDocument();
    // A finished game has no next night.
    expect(voteButton(WEREWOLF_DAY_TEXT.startNight(2))).toBeDisabled();

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_DAY_TEXT.win.newGame }));
    expect(loadGameState()).toBeNull();
    expect(loadGameSetup()).toBeNull();
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });

  it("announces the wolves' win once they match the villagers left", async () => {
    renderWithTheme(<Morning game={GAME} />);

    await userEvent.click(voteButton(WEREWOLF_DAY_TEXT.startVoting));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: VOTE.selectLabel }), "Ben");
    await userEvent.click(screen.getByRole("button", { name: VOTE.confirm }));

    expect(screen.getByRole("dialog", { name: WEREWOLF_DAY_TEXT.win.sides.wolf.title })).toBeInTheDocument();
  });

  it("shows the result straight away for a game that is already won", () => {
    renderWithTheme(<Morning game={voteOut(GAME, 3)} />);

    expect(screen.getByRole("dialog", { name: WEREWOLF_DAY_TEXT.win.sides.wolf.title })).toBeInTheDocument();
  });

  it("cancelling the vote changes nothing", async () => {
    renderWithTheme(<Morning game={GAME} />);

    await userEvent.click(voteButton(WEREWOLF_DAY_TEXT.startVoting));
    await userEvent.click(screen.getByRole("button", { name: VOTE.cancel }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(victimCard(1)).toBeInTheDocument();
    expect(voteButton(WEREWOLF_DAY_TEXT.startVoting)).toBeEnabled();
  });

  it("returns to setup after confirming the exit", async () => {
    renderWithTheme(<Morning game={GAME} />);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitLabel }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitDialog.confirm }));

    expect(push).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });
});
