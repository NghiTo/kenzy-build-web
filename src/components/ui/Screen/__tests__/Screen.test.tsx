import { renderWithTheme, screen } from "@/test/render";
import { theme } from "@/styles/theme";
import { Screen } from "..";

const CONTENT = "Content";

describe("Screen", () => {
  it("renders a centered phone-width column", () => {
    renderWithTheme(<Screen>{CONTENT}</Screen>);

    expect(screen.getByText(CONTENT)).toHaveStyle({
      maxWidth: theme.sizes.screen,
      padding: `${theme.space(3)} ${theme.space(2)}`,
    });
  });
});
