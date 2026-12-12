import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import KillTargetCard from "..";

const { target: TEXT } = WEREWOLF_NIGHT_TEXT;
const NAMES = ["Anna", "", "Ben"];

describe("KillTargetCard", () => {
  it("lists every villager; unnamed ones cannot be picked", () => {
    renderWithTheme(<KillTargetCard villagerNames={NAMES} target={null} onChange={jest.fn()} />);

    expect(screen.getByRole("heading", { level: 2, name: TEXT.heading })).toBeInTheDocument();
    const select = screen.getByRole("combobox", { name: TEXT.title });
    expect(select).toHaveValue("");
    expect(select).toHaveAccessibleDescription(TEXT.hint);
    expect(screen.getByRole("option", { name: TEXT.namedOption(1, NAMES[0]) })).toBeEnabled();
    expect(screen.getByRole("option", { name: TEXT.unnamedOption(2) })).toBeDisabled();
    expect(screen.getByRole("option", { name: TEXT.namedOption(3, NAMES[2]) })).toBeEnabled();
  });

  it("shows the current target", () => {
    renderWithTheme(<KillTargetCard villagerNames={NAMES} target={2} onChange={jest.fn()} />);

    expect(screen.getByRole("combobox", { name: TEXT.title })).toHaveValue("2");
  });

  it("reports the picked villager, or null for the placeholder", async () => {
    const onChange = jest.fn();
    renderWithTheme(<KillTargetCard villagerNames={NAMES} target={0} onChange={onChange} />);
    const select = screen.getByRole("combobox", { name: TEXT.title });

    await userEvent.selectOptions(select, TEXT.namedOption(3, NAMES[2]));
    await userEvent.selectOptions(select, TEXT.placeholder);

    expect(onChange.mock.calls).toEqual([[2], [null]]);
  });
});
