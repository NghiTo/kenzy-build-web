import { renderWithTheme, screen } from "@/test/render";
import { WEREWOLF_DAY_TEXT, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import type { GamePlayer } from "@/types/werewolf";
import PlayerRow from "..";

const WOLF: GamePlayer = { name: "Anna", faction: "wolf", alive: true };
const VILLAGER: GamePlayer = { name: "Ben", faction: "village", alive: false };
const { vote } = WEREWOLF_DAY_TEXT.causes;

function renderRow(player: GamePlayer, eliminated?: { icon: typeof vote.icon; note: string }) {
  const list = document.body.appendChild(document.createElement("ul"));
  return renderWithTheme(<PlayerRow player={player} eliminated={eliminated} />, { container: list });
}

describe("PlayerRow", () => {
  it("shows the name, the faction badge and the faction tile", () => {
    const { container } = renderRow(WOLF);

    expect(screen.getByRole("listitem")).toHaveTextContent(WOLF.name);
    expect(screen.getByText(WEREWOLF_GAME_TEXT.factionLabels.wolf)).toBeInTheDocument();
    expect(container.querySelector(`[data-icon="${WEREWOLF_NIGHT_TEXT.factions.wolf.icon}"]`)).toBeInTheDocument();
  });

  it("shows how an eliminated player left, in place of the faction tile", () => {
    const { container } = renderRow(VILLAGER, { icon: vote.icon, note: vote.label });

    expect(screen.getByText(WEREWOLF_GAME_TEXT.factionLabels.village)).toBeInTheDocument();
    expect(screen.getByText(vote.label)).toBeInTheDocument();
    expect(container.querySelector(`[data-icon="${vote.icon}"]`)).toBeInTheDocument();
    expect(container.querySelector(`[data-icon="${WEREWOLF_NIGHT_TEXT.factions.village.icon}"]`)).not.toBeInTheDocument();
  });
});
