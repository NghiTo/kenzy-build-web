import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_PLAYER_PRESETS, WEREWOLF_SETUP_TEXT } from "@/constants";
import PlayerCountCard from "..";

const { min, max } = WEREWOLF_PLAYER_LIMITS;

describe("PlayerCountCard", () => {
  it("renders the step heading, the current count and every preset", () => {
    renderWithTheme(<PlayerCountCard count={12} onChange={jest.fn()} />);

    expect(screen.getByRole("region", { name: WEREWOLF_SETUP_TEXT.playersStep })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_SETUP_TEXT.playerCount(12))).toBeInTheDocument();
    for (const preset of WEREWOLF_PLAYER_PRESETS) {
      expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(preset) })).toBeInTheDocument();
    }
    expect(screen.getByLabelText(WEREWOLF_SETUP_TEXT.customLabel)).toHaveValue(12);
  });

  it("marks the matching preset as pressed", () => {
    renderWithTheme(<PlayerCountCard count={10} onChange={jest.fn()} />);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(10) })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(12) })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("picks a preset", async () => {
    const onChange = jest.fn();
    renderWithTheme(<PlayerCountCard count={12} onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.playerCount(8) }));

    expect(onChange).toHaveBeenCalledWith(8);
  });

  it("steps the count down and up", async () => {
    const onChange = jest.fn();
    renderWithTheme(<PlayerCountCard count={12} onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreasePlayers }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increasePlayers }));

    expect(onChange.mock.calls).toEqual([[11], [13]]);
  });

  it("disables the steppers at the limits", () => {
    const { rerender } = renderWithTheme(<PlayerCountCard count={min} onChange={jest.fn()} />);
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreasePlayers })).toBeDisabled();

    rerender(<PlayerCountCard count={max} onChange={jest.fn()} />);
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increasePlayers })).toBeDisabled();
  });

  it("applies a typed count, clamped to the limits, when the input loses focus", async () => {
    const onChange = jest.fn();
    renderWithTheme(<PlayerCountCard count={12} onChange={onChange} />);
    const input = screen.getByLabelText(WEREWOLF_SETUP_TEXT.customLabel);

    await userEvent.clear(input);
    await userEvent.type(input, String(max + 10));
    expect(onChange).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith(max);
  });

  it("applies a typed count on Enter and keeps the old count for empty input", async () => {
    const onChange = jest.fn();
    renderWithTheme(<PlayerCountCard count={12} onChange={onChange} />);
    const input = screen.getByLabelText(WEREWOLF_SETUP_TEXT.customLabel);

    await userEvent.clear(input);
    await userEvent.type(input, "{Enter}");

    expect(onChange).toHaveBeenCalledWith(12);
    expect(input).toHaveValue(12);
  });
});
