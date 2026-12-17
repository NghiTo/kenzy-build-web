import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { ROUTES, WEREWOLF_DEFAULT_SETUP, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import { loadGameState, startDayOne } from "@/lib/werewolf";
import FirstNight from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const SETUP = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, villager: 2 } };
const { wolf, village } = WEREWOLF_NIGHT_TEXT.factions;
const { target: TARGET, witch: WITCH } = WEREWOLF_NIGHT_TEXT;
const NAMES = ["Anna", "Ben", "Chi"];
const WITCH_SETUP = { players: 3, roles: { ...WEREWOLF_DEFAULT_SETUP.roles, werewolf: 1, witch: 1, villager: 1 } };

const nameField = (label: string) => screen.getByRole("textbox", { name: label });
const targetField = () => nameField(TARGET.title);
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
    expect(screen.getAllByRole("textbox")).toHaveLength(4); // 3 players + the wolves' victim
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

    await userEvent.type(targetField(), NAMES[2].toLowerCase());

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.status.ready)).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.finish(1))).toBeEnabled();

    await userEvent.click(finishButton(WEREWOLF_NIGHT_TEXT.finish(1)));
    expect(loadGameState()).toEqual(startDayOne([NAMES[0]], [NAMES[1], NAMES[2]], 1));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfDay);
  });

  it("only starts Day 1 when the victim's name matches a villager", async () => {
    renderWithTheme(<FirstNight setup={SETUP} />);

    // Typed before the villagers are named: not an error yet.
    await userEvent.type(targetField(), NAMES[0]);
    expect(targetField()).toBeValid();

    await userEvent.type(nameField(wolf.slot(1)), NAMES[0]);
    await userEvent.type(nameField(village.slot(1)), NAMES[1]);
    await userEvent.type(nameField(village.slot(2)), NAMES[1]);

    // A wolf's name is not enough.
    expect(targetField()).toBeInvalid();
    expect(screen.getByText(TARGET.unknown(NAMES[0]))).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.fixTarget)).toBeDisabled();

    // Two villagers share the name: the app cannot tell who dies.
    await userEvent.clear(targetField());
    await userEvent.type(targetField(), NAMES[1]);
    expect(screen.getByText(TARGET.duplicate(NAMES[1]))).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.fixTarget)).toBeDisabled();

    await userEvent.clear(nameField(village.slot(2)));
    await userEvent.type(nameField(village.slot(2)), NAMES[2]);
    expect(targetField()).toBeValid();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.finish(1))).toBeEnabled();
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
    renderWithTheme(<FirstNight setup={WITCH_SETUP} />);

    await userEvent.type(nameField(wolf.slot(1)), NAMES[0]);
    await userEvent.type(nameField(WITCH.slot(1)), NAMES[1]);
    await userEvent.type(nameField(village.slot(1)), NAMES[2]);
    await userEvent.type(targetField(), NAMES[1]);
    await userEvent.click(finishButton(WEREWOLF_NIGHT_TEXT.finish(1)));

    expect(loadGameState()).toEqual(startDayOne([NAMES[0]], [NAMES[1], NAMES[2]], 0, undefined, true));
  });

  it("shows the wolves' target inside the wolf section, and no potions without a Witch", () => {
    renderWithTheme(<FirstNight setup={SETUP} />);

    const wolfSection = within(screen.getByRole("region", { name: wolf.title }));
    expect(wolfSection.getByRole("textbox", { name: TARGET.title })).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("applies the Witch's potions: the victim is saved and the poisoned player is out", async () => {
    const { potions, slot } = WITCH;
    renderWithTheme(<FirstNight setup={WITCH_SETUP} />);
    const heal = screen.getByRole("checkbox", { name: potions.healLabel });
    const poison = nameField(potions.poisonTitle);
    expect(heal).toBeDisabled();

    await userEvent.type(nameField(wolf.slot(1)), NAMES[0]);
    await userEvent.type(nameField(slot(1)), NAMES[1]);
    await userEvent.type(nameField(village.slot(1)), NAMES[2]);
    await userEvent.type(targetField(), NAMES[2]);
    await userEvent.click(heal);

    // She cannot poison herself.
    await userEvent.type(poison, NAMES[1]);
    expect(screen.getByText(potions.poisonUnknown(NAMES[1]))).toBeInTheDocument();
    expect(finishButton(WEREWOLF_NIGHT_TEXT.fixPoison)).toBeDisabled();

    await userEvent.clear(poison);
    await userEvent.type(poison, NAMES[0]);
    await userEvent.click(finishButton(WEREWOLF_NIGHT_TEXT.finish(1)));

    expect(loadGameState()).toEqual(startDayOne([NAMES[0]], [NAMES[1], NAMES[2]], 1, { heal: true, poison: 0 }, true));
  });
});
