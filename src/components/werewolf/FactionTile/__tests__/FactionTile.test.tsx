import { renderWithTheme } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import FactionTile from "..";

describe("FactionTile", () => {
  it.each(["wolf", "village"] as const)("shows the %s icon", (faction) => {
    const { container } = renderWithTheme(<FactionTile faction={faction} />);

    expect(container.querySelector(`[data-icon="${WEREWOLF_NIGHT_TEXT.factions[faction].icon}"]`)).toBeInTheDocument();
  });
});
