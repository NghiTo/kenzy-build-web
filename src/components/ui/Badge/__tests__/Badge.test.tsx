import { renderWithTheme, screen } from "@/test/render";
import { theme } from "@/styles/theme";
import { Badge } from "..";

const LABEL = "3";

describe("Badge", () => {
  it("renders the given colors at the badge font size", () => {
    renderWithTheme(
      <Badge $background="tertiaryContainer" $color="onTertiaryContainer">
        {LABEL}
      </Badge>,
    );

    expect(screen.getByText(LABEL)).toHaveStyle({
      background: theme.colors.tertiaryContainer,
      color: theme.colors.onTertiaryContainer,
      fontSize: theme.exceptions.badgeFontSize,
    });
  });

  it("can render as a list item", () => {
    const list = document.body.appendChild(document.createElement("ul"));
    renderWithTheme(
      <Badge as="li" $background="errorContainer" $color="onErrorContainer">
        {LABEL}
      </Badge>,
      { container: list },
    );

    expect(screen.getByRole("listitem")).toHaveTextContent(LABEL);
  });
});
