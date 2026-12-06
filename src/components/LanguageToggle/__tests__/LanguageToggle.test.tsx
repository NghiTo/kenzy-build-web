import { renderWithTheme, screen } from "@/test/render";
import { LOGIN_TEXT } from "@/constants";
import LanguageToggle from "..";

describe("LanguageToggle", () => {
  it("renders a labelled group with one button per language", () => {
    renderWithTheme(<LanguageToggle />);

    expect(screen.getByRole("group", { name: LOGIN_TEXT.languageLabel })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(LOGIN_TEXT.languages.length);
  });

  it("marks only the active language as pressed", () => {
    renderWithTheme(<LanguageToggle />);

    for (const language of LOGIN_TEXT.languages) {
      expect(screen.getByRole("button", { name: language.label })).toHaveAttribute(
        "aria-pressed",
        String(language.code === LOGIN_TEXT.activeLanguage),
      );
    }
  });
});
