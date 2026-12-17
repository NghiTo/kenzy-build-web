import { renderWithTheme, screen, userEvent } from "@/test/render";
import CheckboxField from "..";

const LABEL = "Option";

describe("CheckboxField", () => {
  it("toggles from anywhere on the row", async () => {
    const onChange = jest.fn();
    renderWithTheme(<CheckboxField label={LABEL} checked={false} onChange={onChange} />);

    await userEvent.click(screen.getByText(LABEL));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("shows the checked and disabled states", () => {
    renderWithTheme(<CheckboxField label={LABEL} checked disabled onChange={jest.fn()} />);

    expect(screen.getByRole("checkbox", { name: LABEL })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: LABEL })).toBeDisabled();
  });
});
