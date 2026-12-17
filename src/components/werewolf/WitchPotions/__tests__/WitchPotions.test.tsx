import type { ComponentProps } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import WitchPotions from "..";

const { potions: TEXT } = WEREWOLF_NIGHT_TEXT.witch;

function renderPotions(props: Partial<ComponentProps<typeof WitchPotions>> = {}) {
  const onHealChange = jest.fn();
  const onPoisonChange = jest.fn();
  renderWithTheme(
    <WitchPotions
      hasVictim
      heal={false}
      onHealChange={onHealChange}
      poison=""
      onPoisonChange={onPoisonChange}
      {...props}
    />,
  );
  return { onHealChange, onPoisonChange };
}

const healBox = () => screen.getByRole("checkbox", { name: TEXT.healLabel });
const poisonField = () => screen.getByRole("textbox", { name: TEXT.poisonTitle });

describe("WitchPotions", () => {
  it("cannot heal until the wolves have a victim", () => {
    renderPotions({ hasVictim: false });

    expect(healBox()).toBeDisabled();
  });

  it("reports the heal choice", async () => {
    const { onHealChange } = renderPotions();

    await userEvent.click(healBox());
    expect(onHealChange).toHaveBeenCalledWith(true);
  });

  it("shows the current choices", () => {
    renderPotions({ heal: true, poison: "Ben" });

    expect(healBox()).toBeChecked();
    expect(poisonField()).toHaveValue("Ben");
    expect(poisonField()).toBeValid();
  });

  it("reports the typed player to poison", async () => {
    const { onPoisonChange } = renderPotions();

    await userEvent.type(poisonField(), "B");
    expect(onPoisonChange).toHaveBeenCalledWith("B");
  });

  it("explains a name that cannot be poisoned", () => {
    renderPotions({ poison: "Zed", poisonError: TEXT.poisonUnknown("Zed") });

    expect(poisonField()).toBeInvalid();
    expect(poisonField()).toHaveAccessibleDescription(TEXT.poisonUnknown("Zed"));
  });
});
