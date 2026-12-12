import { renderWithTheme, screen, userEvent } from "@/test/render";
import { ROUTES, WEREWOLF_DEFAULT_SETUP, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { loadGameState, startDayOne } from "@/lib/werewolf";
import FirstNight from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const SETUP = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, villager: 2 } };
const { wolf, village } = WEREWOLF_NIGHT_TEXT.factions;
const NAMES = ["Anna", "Ben", "Chi"];

const nameField = (label: string) => screen.getByRole("textbox", { name: label });
const finishButton = (name: string) => screen.getByRole("button", { name });

describe("FirstNight", () => {
  afterEach(() => {
    sessionStorage.clear();
    push.mockClear();
  });

  it("renders a slot per wolf and villager from the setup", () => {
    renderWithTheme(<FirstNight setup={SETUP} />);

    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.heading })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.summary(3, 1, 2))).toBeInTheDocument();
    expect(nameField(wolf.slot(1))).toBeInTheDocument();
    expect(nameField(village.slot(2))).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(3);
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_NIGHT_TEXT.progress(0, 3));
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.status.missing(3))).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.needNames(3))).toBeDisabled();
  });

  it("needs every name and a target, then starts Day 1", async () => {
    renderWithTheme(<FirstNight setup={SETUP} />);

    await userEvent.type(nameField(wolf.slot(1)), NAMES[0]);
    await userEvent.type(nameField(village.slot(1)), NAMES[1]);
    await userEvent.type(nameField(village.slot(2)), NAMES[2]);

    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_NIGHT_TEXT.progress(3, 3));
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.status.missingTarget)).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.needTarget)).toBeDisabled();

    await userEvent.selectOptions(
      screen.getByRole("combobox", { name: WEREWOLF_NIGHT_TEXT.target.title }),
      WEREWOLF_NIGHT_TEXT.target.namedOption(2, NAMES[2]),
    );

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.status.ready)).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.finish(1))).toBeEnabled();

    await userEvent.click(finishButton(WEREWOLF_NIGHT_TEXT.finish(1)));
    expect(loadGameState()).toEqual(startDayOne([NAMES[0]], [NAMES[1], NAMES[2]], 1));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfDay);
  });

  it("drops the target when that villager's name is cleared", async () => {
    renderWithTheme(<FirstNight setup={SETUP} />);
    const combobox = () => screen.getByRole("combobox", { name: WEREWOLF_NIGHT_TEXT.target.title });

    await userEvent.type(nameField(village.slot(1)), NAMES[1]);
    await userEvent.selectOptions(combobox(), WEREWOLF_NIGHT_TEXT.target.namedOption(1, NAMES[1]));
    expect(combobox()).toHaveValue("0");

    await userEvent.clear(nameField(village.slot(1)));
    expect(combobox()).toHaveValue("");
  });

  it("asks before exiting, and returns to setup on confirm", async () => {
    renderWithTheme(<FirstNight setup={SETUP} />);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitLabel }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitDialog.cancel }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitLabel }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_GAME_TEXT.exitDialog.confirm }));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfSetup);
  });

  it("names the Witch among the villagers and lets the wolves target her", async () => {
    const setup = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, witch: 1, villager: 1 } };
    renderWithTheme(<FirstNight setup={setup} />);
    const targetSelect = screen.getByRole("combobox", { name: WEREWOLF_NIGHT_TEXT.target.title });

    expect(screen.getByRole("option", { name: WEREWOLF_NIGHT_TEXT.target.unnamedWitchOption(1) })).toBeDisabled();

    await userEvent.type(nameField(wolf.slot(1)), NAMES[0]);
    await userEvent.type(nameField(WEREWOLF_NIGHT_TEXT.witch.slot(1)), NAMES[1]);
    await userEvent.type(nameField(village.slot(1)), NAMES[2]);
    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_NIGHT_TEXT.progress(3, 3));

    await userEvent.selectOptions(targetSelect, WEREWOLF_NIGHT_TEXT.target.namedWitchOption(1, NAMES[1]));
    await userEvent.click(finishButton(WEREWOLF_NIGHT_TEXT.finish(1)));

    expect(loadGameState()).toEqual(startDayOne([NAMES[0]], [NAMES[1], NAMES[2]], 0));
  });
});
