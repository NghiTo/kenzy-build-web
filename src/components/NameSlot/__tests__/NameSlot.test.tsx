import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import type { NightFaction } from "@/types/werewolf";
import NameSlot from "..";

const NAME = "A";

function renderSlot(faction: NightFaction, value = "", onChange = jest.fn()) {
  // A slot is a list item, so render it inside a list.
  const list = document.body.appendChild(document.createElement("ul"));
  renderWithTheme(<NameSlot faction={faction} index={1} value={value} onChange={onChange} />, { container: list });
  return onChange;
}

describe("NameSlot", () => {
  it.each(["wolf", "village"] as const)("renders the %s slot with its label, badge and placeholder", (faction) => {
    renderSlot(faction);
    const text = WEREWOLF_NIGHT_TEXT.factions[faction];

    const input = screen.getByRole("textbox", { name: text.slot(2) });
    expect(input).toHaveAttribute("placeholder", text.placeholder);
    expect(screen.getByText(text.badge)).toBeInTheDocument();
    expect(screen.getByRole("listitem").querySelector(`[data-icon="${text.icon}"]`)).toBeInTheDocument();
  });

  it("shows the current name and reports edits with the slot index", async () => {
    const onChange = renderSlot("wolf", "");

    await userEvent.type(screen.getByRole("textbox"), NAME);

    expect(onChange).toHaveBeenCalledWith(1, NAME);
  });
});
