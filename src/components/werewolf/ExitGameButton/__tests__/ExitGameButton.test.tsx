import { renderWithTheme, screen, userEvent } from "@/test/render";
import { ROUTES, WEREWOLF_GAME_TEXT } from "@/constants";
import { loadGameState, saveGameState, startDayOne } from "@/lib/werewolf";
import ExitGameButton from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const { exitLabel, exitDialog } = WEREWOLF_GAME_TEXT;

describe("ExitGameButton", () => {
  it("asks first, stays on cancel, and on confirm drops the game and returns to setup", async () => {
    saveGameState(startDayOne(["Anna"], ["Ben"], 0));
    renderWithTheme(<ExitGameButton />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: exitLabel }));
    expect(screen.getByRole("dialog", { name: exitDialog.title })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: exitDialog.cancel }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
    expect(loadGameState()).not.toBeNull();

    await userEvent.click(screen.getByRole("button", { name: exitLabel }));
    await userEvent.click(screen.getByRole("button", { name: exitDialog.confirm }));
    expect(push).toHaveBeenCalledWith(ROUTES.werewolfSetup);
    expect(loadGameState()).toBeNull();
  });
});
