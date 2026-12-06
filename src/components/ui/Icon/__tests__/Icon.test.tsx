import { renderWithTheme } from "@/test/render";
import { theme } from "@/styles/theme";
import Icon from "..";
import { ICON_PATHS } from "../paths";

describe("Icon", () => {
  it("renders the path for the given icon and hides it from assistive tech", () => {
    const { container } = renderWithTheme(<Icon name="lock" />);
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("data-icon", "lock");
    expect(container.querySelector("path")).toHaveAttribute("d", ICON_PATHS.lock);
  });

  it.each([
    ["sm", theme.space(2)],
    ["md", theme.space(3)],
  ] as const)("sizes the %s icon on the 8px grid", (size, expected) => {
    const { container } = renderWithTheme(<Icon name="gamepad" size={size} />);

    expect(container.querySelector("svg")).toHaveStyle({ width: expected, height: expected });
  });
});
