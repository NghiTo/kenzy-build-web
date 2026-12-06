import { renderWithTheme, screen, userEvent } from "@/test/render";
import { COMMON_TEXT, GAMES_TEXT } from "@/constants";
import GamesHeader from "..";

describe("GamesHeader", () => {
  it("renders the eyebrow, heading and language toggle", () => {
    renderWithTheme(<GamesHeader onLock={jest.fn()} />);

    expect(screen.getByText(GAMES_TEXT.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: GAMES_TEXT.heading })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: COMMON_TEXT.languageLabel })).toBeInTheDocument();
  });

  it("calls onLock from the lock button", async () => {
    const onLock = jest.fn();
    renderWithTheme(<GamesHeader onLock={onLock} />);

    await userEvent.click(screen.getByRole("button", { name: GAMES_TEXT.lockLabel }));

    expect(onLock).toHaveBeenCalledTimes(1);
  });
});
