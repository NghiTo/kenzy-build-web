import { renderWithTheme, screen } from "@/test/render";
import { WEREWOLF_DAY_TEXT, WEREWOLF_GAME_TEXT } from "@/constants";
import type { EliminationRecord } from "@/types/werewolf";
import VictimCard from "..";

const NIGHT: EliminationRecord = { player: { name: "Ben", faction: "village", alive: false }, cause: "wolves", day: 1 };
const VOTE: EliminationRecord = { player: { name: "Anna", faction: "wolf", alive: false }, cause: "vote", day: 1 };
const { causes } = WEREWOLF_DAY_TEXT;

describe("VictimCard", () => {
  it("shows only the heading after a night without deaths", () => {
    renderWithTheme(<VictimCard eliminations={[]} />);

    expect(screen.getByRole("article", { name: WEREWOLF_DAY_TEXT.victimHeading(0) })).toBeInTheDocument();
    expect(screen.queryByText(WEREWOLF_DAY_TEXT.eliminatedBadge)).not.toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("counts everyone eliminated and lists them with how they left", () => {
    const { container } = renderWithTheme(<VictimCard eliminations={[NIGHT, VOTE]} />);

    expect(screen.getByRole("article", { name: WEREWOLF_DAY_TEXT.victimHeading(2) })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_DAY_TEXT.victimLabel)).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_DAY_TEXT.eliminatedBadge)).toBeInTheDocument();

    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent(`${NIGHT.player.name}${causes.wolves.label}${WEREWOLF_GAME_TEXT.factionLabels.village}`);
    expect(rows[1]).toHaveTextContent(`${VOTE.player.name}${causes.vote.label}${WEREWOLF_GAME_TEXT.factionLabels.wolf}`);
    expect(container.querySelector(`[data-icon="${causes.wolves.icon}"]`)).toBeInTheDocument();
    expect(container.querySelector(`[data-icon="${causes.vote.icon}"]`)).toBeInTheDocument();
  });
});
