import { renderWithTheme, screen } from "@/test/render";
import { COMMON_TEXT, ROUTES, WEREWOLF_SETUP_TEXT } from "@/constants";
import WerewolfSetupHeader from "..";

describe("WerewolfSetupHeader", () => {
  it("renders the eyebrow and page heading", () => {
    renderWithTheme(<WerewolfSetupHeader />);

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_SETUP_TEXT.heading })).toBeInTheDocument();
  });

  it("links back to the game list", () => {
    renderWithTheme(<WerewolfSetupHeader />);

    expect(screen.getByRole("link", { name: WEREWOLF_SETUP_TEXT.backLabel })).toHaveAttribute("href", ROUTES.games);
  });

  it("shows the language toggle", () => {
    renderWithTheme(<WerewolfSetupHeader />);

    expect(screen.getByRole("group", { name: COMMON_TEXT.languageLabel })).toBeInTheDocument();
  });
});
