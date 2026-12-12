import { renderWithTheme } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import FactionTile from "..";

describe("FactionTile", () => {
  it.each(["wolf", "village"] as const)("shows the %s icon", (faction) => {
    const { container } = renderWithTheme(<FactionTile faction={faction} />);

    expect(container.querySelector(`[data-icon="${WEREWOLF_NIGHT_TEXT.factions[faction].icon}"]`)).toBeInTheDocument();
  });

  it("shows the Witch icon for a Witch", () => {
    const { container } = renderWithTheme(<FactionTile faction="village" witch />);

    expect(container.querySelector(`[data-icon="${WEREWOLF_NIGHT_TEXT.witch.icon}"]`)).toBeInTheDocument();
  });
});
