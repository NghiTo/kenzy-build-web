import { renderWithTheme, screen } from "@/test/render";
import { COMMON_TEXT, WEREWOLF_GAME_TEXT, WEREWOLF_NIGHT_TEXT } from "@/constants";
import PageHeader from "..";

describe("PageHeader", () => {
  it("renders the eyebrow, heading and language toggle", () => {
    renderWithTheme(<PageHeader eyebrow={WEREWOLF_NIGHT_TEXT.eyebrow} heading={WEREWOLF_NIGHT_TEXT.heading} />);

    expect(screen.getByText(WEREWOLF_NIGHT_TEXT.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: WEREWOLF_NIGHT_TEXT.heading })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: COMMON_TEXT.languageLabel })).toBeInTheDocument();
  });

  it("renders the leading action", () => {
    renderWithTheme(
      <PageHeader
        eyebrow={WEREWOLF_NIGHT_TEXT.eyebrow}
        heading={WEREWOLF_NIGHT_TEXT.heading}
        leading={WEREWOLF_GAME_TEXT.exitLabel}
      />,
    );

    expect(screen.getByText(WEREWOLF_GAME_TEXT.exitLabel)).toBeInTheDocument();
  });
});
