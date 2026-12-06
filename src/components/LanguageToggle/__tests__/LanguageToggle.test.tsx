import { renderWithTheme, screen } from "@/test/render";
import { COMMON_TEXT } from "@/constants";
import LanguageToggle from "..";

describe("LanguageToggle", () => {
  it("renders a labelled group with one button per language", () => {
    renderWithTheme(<LanguageToggle />);

    expect(screen.getByRole("group", { name: COMMON_TEXT.languageLabel })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(COMMON_TEXT.languages.length);
  });

  it("marks only the active language as pressed", () => {
    renderWithTheme(<LanguageToggle />);

    for (const language of COMMON_TEXT.languages) {
      expect(screen.getByRole("button", { name: language.label })).toHaveAttribute(
        "aria-pressed",
        String(language.code === COMMON_TEXT.activeLanguage),
      );
    }
  });
});
