import { renderWithTheme, screen, userEvent } from "@/test/render";
import { GAMES, GAMES_TEXT, ROUTES } from "@/constants";
import { isVaultUnlocked, unlockVault } from "@/lib/vault";
import GamesScreen from "..";

const replace = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

describe("GamesScreen", () => {
  it("renders the header and a card for every game", () => {
    renderWithTheme(<GamesScreen />);

    expect(screen.getByRole("heading", { level: 1, name: GAMES_TEXT.heading })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(GAMES.length);
  });

  it("locks the vault and returns to login", async () => {
    unlockVault();
    renderWithTheme(<GamesScreen />);

    await userEvent.click(screen.getByRole("button", { name: GAMES_TEXT.lockLabel }));

    expect(isVaultUnlocked()).toBe(false);
    expect(replace).toHaveBeenCalledWith(ROUTES.login);
  });
});
