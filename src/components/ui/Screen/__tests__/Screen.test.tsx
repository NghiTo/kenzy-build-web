import { renderWithTheme, screen } from "@/test/render";
import { theme } from "@/styles/theme";
import { Screen } from "..";

const CONTENT = "Content";

describe("Screen", () => {
  it("renders a centered phone-width column", () => {
    renderWithTheme(<Screen>{CONTENT}</Screen>);

    expect(screen.getByText(CONTENT)).toHaveStyle({
      maxWidth: theme.sizes.screen,
      gap: theme.space(3),
      padding: `${theme.space(2)} ${theme.space(2)}`,
    });
  });

  it("leaves room for a bottom dock", () => {
    renderWithTheme(<Screen $docked>{CONTENT}</Screen>);

    expect(screen.getByText(CONTENT)).toHaveStyle({ paddingBottom: theme.space(20) });
  });
});
