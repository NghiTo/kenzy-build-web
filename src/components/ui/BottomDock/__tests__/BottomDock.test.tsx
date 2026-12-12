import { renderWithTheme, screen } from "@/test/render";
import BottomDock, { DockStatus } from "..";

const CONTENT = "Dock content";

describe("BottomDock", () => {
  it("renders its children in a panel pinned to the bottom", () => {
    renderWithTheme(
      <BottomDock>
        <DockStatus>{CONTENT}</DockStatus>
      </BottomDock>,
    );

    const status = screen.getByText(CONTENT);
    expect(status.parentElement?.parentElement).toHaveStyle({ position: "fixed", bottom: "0" });
  });
});
