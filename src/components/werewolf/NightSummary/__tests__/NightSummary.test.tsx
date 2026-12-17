import { renderWithTheme, screen } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import NightSummary from "..";

describe("NightSummary", () => {
  it("shows the phase and the table make-up", () => {
    const summary = WEREWOLF_NIGHT_TEXT.summary(8, 2, 5, 1);
    renderWithTheme(<NightSummary summary={summary} />);

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.phaseLabel)).toBeInTheDocument();
    expect(screen.getByText(summary)).toBeInTheDocument();
  });
});
