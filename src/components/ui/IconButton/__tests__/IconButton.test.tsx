import { renderWithTheme, screen, userEvent } from "@/test/render";
import { theme } from "@/styles/theme";
import { IconButton } from "..";

const LABEL = "Add";
const HREF = "/back";

describe("IconButton", () => {
  it("renders a 40px muted button by default", () => {
    renderWithTheme(<IconButton type="button" aria-label={LABEL} />);

    expect(screen.getByRole("button", { name: LABEL })).toHaveStyle({
      width: theme.sizes.iconButton,
      height: theme.sizes.iconButton,
      background: theme.colors.surfaceContainerLow,
    });
  });

  it.each([
    ["primary", theme.colors.primary],
    ["surface", theme.colors.surfaceContainerLowest],
  ] as const)("renders the %s variant", (variant, background) => {
    renderWithTheme(<IconButton type="button" aria-label={LABEL} $variant={variant} />);

    expect(screen.getByRole("button", { name: LABEL })).toHaveStyle({ background });
  });

  it("renders the large size at control height", () => {
    renderWithTheme(<IconButton type="button" aria-label={LABEL} $size="lg" />);

    expect(screen.getByRole("button", { name: LABEL })).toHaveStyle({ width: theme.sizes.control });
  });

  it("calls onClick unless disabled", async () => {
    const onClick = jest.fn();
    const { rerender } = renderWithTheme(<IconButton type="button" aria-label={LABEL} onClick={onClick} />);

    await userEvent.click(screen.getByRole("button", { name: LABEL }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(<IconButton type="button" aria-label={LABEL} onClick={onClick} disabled />);
    await userEvent.click(screen.getByRole("button", { name: LABEL }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("can render as a link", () => {
    renderWithTheme(<IconButton as="a" href={HREF} aria-label={LABEL} />);

    expect(screen.getByRole("link", { name: LABEL })).toHaveAttribute("href", HREF);
  });
});
