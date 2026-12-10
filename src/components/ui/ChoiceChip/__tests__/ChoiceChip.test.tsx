import { renderWithTheme, screen, userEvent } from "@/test/render";
import { theme } from "@/styles/theme";
import { ChoiceChip } from "..";

const LABEL = "Option";

describe("ChoiceChip", () => {
  it("highlights the selected chip", () => {
    renderWithTheme(
      <ChoiceChip type="button" $selected aria-pressed>
        {LABEL}
      </ChoiceChip>,
    );

    expect(screen.getByRole("button", { name: LABEL, pressed: true })).toHaveStyle({
      background: theme.colors.primary,
      color: theme.colors.onPrimary,
    });
  });

  it("renders unselected chips on the surface color", () => {
    renderWithTheme(
      <ChoiceChip type="button" $selected={false}>
        {LABEL}
      </ChoiceChip>,
    );

    expect(screen.getByRole("button", { name: LABEL })).toHaveStyle({
      background: theme.colors.surfaceContainerLowest,
      minHeight: theme.sizes.iconButton,
    });
  });

  it("calls onClick when pressed", async () => {
    const onClick = jest.fn();
    renderWithTheme(
      <ChoiceChip type="button" $selected={false} onClick={onClick}>
        {LABEL}
      </ChoiceChip>,
    );

    await userEvent.click(screen.getByRole("button", { name: LABEL }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
