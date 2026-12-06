import { renderWithTheme, screen } from "@/test/render";
import { GAMES, GAMES_TEXT } from "@/constants";
import { theme } from "@/styles/theme";
import GameCard from "..";

const readyGame = GAMES.find((game) => game.status === "ready")!;
const comingSoonGame = GAMES.find((game) => game.status === "comingSoon")!;

describe("GameCard", () => {
  it("renders a ready game with its details, meta and start link", () => {
    renderWithTheme(<GameCard game={readyGame} />);

    expect(screen.getByRole("article", { name: readyGame.title })).not.toHaveAttribute("aria-disabled");
    expect(screen.getByRole("heading", { level: 2, name: readyGame.title })).toBeInTheDocument();
    expect(screen.getByText(readyGame.subtitle!)).toBeInTheDocument();
    expect(screen.getByText(GAMES_TEXT.status.ready)).toBeInTheDocument();
    expect(screen.getByText(readyGame.description)).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(
      readyGame.meta!.map((meta) => meta.label),
    );
    expect(screen.getByRole("link", { name: readyGame.action!.label })).toHaveAttribute(
      "href",
      readyGame.action!.href,
    );
  });

  it("renders the status badge at its approved exception size", () => {
    renderWithTheme(<GameCard game={readyGame} />);

    expect(screen.getByText(GAMES_TEXT.status.ready)).toHaveStyle({
      fontSize: theme.exceptions.statusBadgeFontSize,
    });
  });

  it("renders a coming soon game as disabled, without a start link", () => {
    renderWithTheme(<GameCard game={comingSoonGame} />);

    expect(screen.getByRole("article", { name: comingSoonGame.title })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByText(GAMES_TEXT.status.comingSoon)).toBeInTheDocument();
    expect(screen.getByText(comingSoonGame.description)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    // No subtitle: the title is the only line next to the icon.
    expect(screen.getByRole("heading", { level: 2, name: comingSoonGame.title }).nextElementSibling).toBeNull();
  });
});
