import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { WEREWOLF_SETUP_TEXT } from "@/constants";
import { theme } from "@/styles/theme";
import BalanceDock from "..";

const BALANCED = { total: 12, byFaction: { wolf: 3, village: 9, third: 0 } };

describe("BalanceDock", () => {
  it("shows the selected count and the faction split", () => {
    renderWithTheme(<BalanceDock players={12} summary={BALANCED} />);

    expect(screen.getByRole("status")).toHaveTextContent(WEREWOLF_SETUP_TEXT.selected(12, 12));
    const summary = screen.getByRole("list", { name: WEREWOLF_SETUP_TEXT.summaryLabel });
    expect(within(summary).getAllByRole("listitem")).toHaveLength(2);
    expect(within(summary).getByText(WEREWOLF_SETUP_TEXT.factionSummary.wolf(3))).toBeInTheDocument();
    expect(within(summary).getByText(WEREWOLF_SETUP_TEXT.factionSummary.village(9))).toBeInTheDocument();
  });

  it("renders the summary chips at the badge font size", () => {
    renderWithTheme(<BalanceDock players={12} summary={BALANCED} />);

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.factionSummary.wolf(3))).toHaveStyle({
      fontSize: theme.exceptions.badgeFontSize,
    });
  });

  it("shows the third-party chip once one is picked", () => {
    renderWithTheme(<BalanceDock players={12} summary={{ total: 12, byFaction: { wolf: 3, village: 8, third: 1 } }} />);

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.factionSummary.third(1))).toBeInTheDocument();
  });

  it("starts the game once the deck matches the player count", async () => {
    const onStart = jest.fn();
    renderWithTheme(<BalanceDock players={12} summary={BALANCED} onStart={onStart} />);

    const button = screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.startGame });
    expect(button).toBeEnabled();
    expect(button.querySelector('[data-icon="play"]')).toBeInTheDocument();

    await userEvent.click(button);

    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it("asks for more roles when the deck is short", () => {
    renderWithTheme(<BalanceDock players={14} summary={BALANCED} />);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.needMore(2) })).toBeDisabled();
  });

  it("asks to remove roles when the deck is too big", () => {
    renderWithTheme(<BalanceDock players={11} summary={BALANCED} />);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.tooMany(1) })).toBeDisabled();
  });

  it("blocks a deck with too many wolves for the player count", () => {
    renderWithTheme(<BalanceDock players={6} summary={{ total: 6, byFaction: { wolf: 6, village: 0, third: 0 } }} />);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.tooManyWolves(5) })).toBeDisabled();
  });

  it("blocks a deck without wolves", () => {
    renderWithTheme(<BalanceDock players={6} summary={{ total: 6, byFaction: { wolf: 0, village: 6, third: 0 } }} />);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.needWolf })).toBeDisabled();
  });
});
