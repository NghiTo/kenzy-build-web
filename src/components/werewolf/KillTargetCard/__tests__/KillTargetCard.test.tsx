import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import KillTargetCard from "..";

const { target: TEXT } = WEREWOLF_NIGHT_TEXT;
const OPTIONS = [
  { value: 0, label: TEXT.namedOption(1, "Anna") },
  { value: 1, label: TEXT.unnamedOption(2), disabled: true },
  { value: 4, label: "Ben" },
];

describe("KillTargetCard", () => {
  it("lists the options with the hint; disabled ones cannot be picked", () => {
    renderWithTheme(<KillTargetCard options={OPTIONS} hint={TEXT.hint} target={null} onChange={jest.fn()} />);

    expect(screen.getByRole("heading", { level: 2, name: TEXT.heading })).toBeInTheDocument();
    const select = screen.getByRole("combobox", { name: TEXT.title });
    expect(select).toHaveValue("");
    expect(select).toHaveAccessibleDescription(TEXT.hint);
    expect(screen.getByRole("option", { name: OPTIONS[0].label })).toBeEnabled();
    expect(screen.getByRole("option", { name: OPTIONS[1].label })).toBeDisabled();
    expect(screen.getByRole("option", { name: "Ben" })).toBeEnabled();
  });

  it("shows the current target", () => {
    renderWithTheme(<KillTargetCard options={OPTIONS} hint={TEXT.laterHint} target={4} onChange={jest.fn()} />);

    expect(screen.getByRole("combobox", { name: TEXT.title })).toHaveValue("4");
  });

  it("reports the picked option's value, or null for the placeholder", async () => {
    const onChange = jest.fn();
    renderWithTheme(<KillTargetCard options={OPTIONS} hint={TEXT.hint} target={0} onChange={onChange} />);
    const select = screen.getByRole("combobox", { name: TEXT.title });

    await userEvent.selectOptions(select, "Ben");
    await userEvent.selectOptions(select, TEXT.placeholder);

    expect(onChange.mock.calls).toEqual([[4], [null]]);
  });
});
