import { renderWithTheme, screen, userEvent } from "@/test/render";
import { theme } from "@/styles/theme";
import { PrimaryButton } from "..";

const LABEL = "Continue";
const HREF = "/next";

describe("PrimaryButton", () => {
  it("renders a full-width primary button", () => {
    renderWithTheme(<PrimaryButton type="button">{LABEL}</PrimaryButton>);

    expect(screen.getByRole("button", { name: LABEL })).toHaveStyle({
      width: "100%",
      background: theme.colors.primary,
      color: theme.colors.onPrimary,
    });
  });

  it("calls onClick when pressed", async () => {
    const onClick = jest.fn();
    renderWithTheme(
      <PrimaryButton type="button" onClick={onClick}>
        {LABEL}
      </PrimaryButton>,
    );

    await userEvent.click(screen.getByRole("button", { name: LABEL }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("greys out and ignores presses when disabled", async () => {
    const onClick = jest.fn();
    renderWithTheme(
      <PrimaryButton type="button" onClick={onClick} disabled>
        {LABEL}
      </PrimaryButton>,
    );
    const button = screen.getByRole("button", { name: LABEL });

    await userEvent.click(button);

    expect(onClick).not.toHaveBeenCalled();
    expect(button).toHaveStyle({ background: theme.colors.surfaceContainerHigh });
  });

  it("can render as a link", () => {
    renderWithTheme(
      <PrimaryButton as="a" href={HREF}>
        {LABEL}
      </PrimaryButton>,
    );

    expect(screen.getByRole("link", { name: LABEL })).toHaveAttribute("href", HREF);
  });
});
