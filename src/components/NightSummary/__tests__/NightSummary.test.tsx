import { renderWithTheme, screen } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import NightSummary from "..";

describe("NightSummary", () => {
  it("shows the phase and the table make-up", () => {
    renderWithTheme(<NightSummary players={8} wolves={2} villagers={6} />);

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.phaseLabel)).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.summary(8, 2, 6))).toBeInTheDocument();
  });
});
