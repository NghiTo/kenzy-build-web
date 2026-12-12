import { renderWithTheme, screen } from "@/test/render";
import { WEREWOLF_SETUP_TEXT } from "@/constants";
import StepHeading from "..";

describe("StepHeading", () => {
  it("renders the step number and title", () => {
    renderWithTheme(<StepHeading step={2} title={WEREWOLF_SETUP_TEXT.rolesStep} id="roles" />);

    const heading = screen.getByRole("heading", { level: 2, name: WEREWOLF_SETUP_TEXT.rolesStep });
    expect(heading).toHaveAttribute("id", "roles");
    expect(screen.getByText("2")).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the aside content", () => {
    renderWithTheme(
      <StepHeading step={1} title={WEREWOLF_SETUP_TEXT.playersStep} aside={WEREWOLF_SETUP_TEXT.playerCount(12)} />,
    );

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.playerCount(12))).toBeInTheDocument();
  });
});
