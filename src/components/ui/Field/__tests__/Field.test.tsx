import { renderWithTheme, screen, userEvent } from "@/test/render";
import { theme } from "@/styles/theme";
import { SelectField, SelectOption, TextField } from "..";

const LABEL = "Name";
const OPTIONS = ["First", "Second"];

describe("Field", () => {
  it("renders a full-width text field at control height", async () => {
    renderWithTheme(<TextField aria-label={LABEL} />);
    const input = screen.getByRole("textbox", { name: LABEL });

    expect(input).toHaveStyle({ width: "100%", minHeight: theme.sizes.control });
    await userEvent.type(input, OPTIONS[0]);
    expect(input).toHaveValue(OPTIONS[0]);
  });

  it("renders a native select", async () => {
    renderWithTheme(
      <SelectField aria-label={LABEL} defaultValue={OPTIONS[0]}>
        {OPTIONS.map((option) => (
          <SelectOption key={option} value={option}>
            {option}
          </SelectOption>
        ))}
      </SelectField>,
    );
    const select = screen.getByRole("combobox", { name: LABEL });

    await userEvent.selectOptions(select, OPTIONS[1]);
    expect(select).toHaveValue(OPTIONS[1]);
  });
});
