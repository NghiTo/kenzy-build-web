import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import NameSection from "..";

const NAMES = ["", "", ""];
const text = WEREWOLF_NIGHT_TEXT.factions.village;

describe("NameSection", () => {
  it("renders the heading, the count and a slot per player", () => {
    renderWithTheme(<NameSection faction="village" names={NAMES} onChange={jest.fn()} />);

    expect(screen.getByRole("region", { name: text.title })).toBeInTheDocument();
    expect(screen.getByText(text.count(NAMES.length))).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(NAMES.length);
    expect(screen.getByRole("textbox", { name: text.slot(3) })).toBeInTheDocument();
  });

  it("collapses and expands the list", async () => {
    renderWithTheme(<NameSection faction="village" names={NAMES} onChange={jest.fn()} />);
    const toggle = screen.getByRole("button", { name: text.toggle });

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);

    await userEvent.click(toggle);
    expect(screen.getAllByRole("textbox")).toHaveLength(NAMES.length);
  });

  it("passes name edits up", async () => {
    const onChange = jest.fn();
    renderWithTheme(<NameSection faction="wolf" names={["", ""]} onChange={onChange} />);

    await userEvent.type(
      screen.getByRole("textbox", { name: WEREWOLF_NIGHT_TEXT.factions.wolf.slot(2) }),
      WEREWOLF_NIGHT_TEXT.factions.wolf.badge[0],
    );

    expect(onChange).toHaveBeenCalledWith(1, WEREWOLF_NIGHT_TEXT.factions.wolf.badge[0]);
  });

  it("puts the Witch slots first and numbers villagers after them", async () => {
    const onChange = jest.fn();
    renderWithTheme(<NameSection faction="village" names={NAMES} witches={1} onChange={onChange} />);

    const fields = screen.getAllByRole("textbox");
    expect(fields[0]).toHaveAccessibleName(WEREWOLF_NIGHT_TEXT.witch.slot(1));
    expect(fields[1]).toHaveAccessibleName(text.slot(1));
    expect(fields[2]).toHaveAccessibleName(text.slot(2));
    expect(screen.getByText(text.count(NAMES.length))).toBeInTheDocument();

    await userEvent.type(fields[1], text.badge[0]);
    expect(onChange).toHaveBeenCalledWith(1, text.badge[0]);
  });
});
