import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_DAY_TEXT } from "@/constants";
import WinnerDialog from "..";

const { win: TEXT } = WEREWOLF_DAY_TEXT;

describe("WinnerDialog", () => {
  it("announces the winning side and focuses New game", () => {
    renderWithTheme(<WinnerDialog winner="village" onNewGame={jest.fn()} />);

    const dialog = screen.getByRole("dialog", { name: TEXT.sides.village.title });
    expect(dialog).toHaveAccessibleDescription(TEXT.sides.village.body);
    expect(screen.getByText(TEXT.badge)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: TEXT.newGame })).toHaveFocus();
  });

  it("starts a new game, and cannot be dismissed otherwise", async () => {
    const onNewGame = jest.fn();
    renderWithTheme(<WinnerDialog winner="village" onNewGame={onNewGame} />);

    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("dialog").parentElement!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onNewGame).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: TEXT.newGame }));
    expect(onNewGame).toHaveBeenCalledTimes(1);
  });

  it("announces a wolves' win", () => {
    renderWithTheme(<WinnerDialog winner="wolf" onNewGame={jest.fn()} />);

    expect(screen.getByRole("dialog", { name: TEXT.sides.wolf.title })).toHaveAccessibleDescription(TEXT.sides.wolf.body);
  });
});
