import { renderWithTheme, screen } from "@/test/render";
import { theme } from "@/styles/theme";
import { Text } from "..";

const SAMPLE = "Sample text";

describe("Text", () => {
  it("renders a paragraph with the md style by default", () => {
    renderWithTheme(<Text>{SAMPLE}</Text>);
    const element = screen.getByText(SAMPLE);

    expect(element.tagName).toBe("P");
    expect(element).toHaveStyle({
      fontSize: theme.fontSizes.md,
      fontWeight: String(theme.fontWeights.regular),
    });
  });

  it.each([
    ["sm", theme.fontSizes.sm, theme.fontWeights.semiBold],
    ["lg", theme.fontSizes.lg, theme.fontWeights.bold],
  ] as const)("applies the %s style", (size, fontSize, fontWeight) => {
    renderWithTheme(<Text $size={size}>{SAMPLE}</Text>);

    expect(screen.getByText(SAMPLE)).toHaveStyle({ fontSize, fontWeight: String(fontWeight) });
  });

  it("renders a different tag with `as`", () => {
    renderWithTheme(
      <Text as="h1" $size="lg">
        {SAMPLE}
      </Text>,
    );

    expect(screen.getByRole("heading", { level: 1, name: SAMPLE })).toBeInTheDocument();
  });

  it("uses the color token passed in $tone", () => {
    renderWithTheme(<Text $tone="onSurfaceVariant">{SAMPLE}</Text>);

    expect(screen.getByText(SAMPLE)).toHaveStyle({ color: theme.colors.onSurfaceVariant });
  });
});
