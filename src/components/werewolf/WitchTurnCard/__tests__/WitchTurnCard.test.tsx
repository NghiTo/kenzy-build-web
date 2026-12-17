import type { ComponentProps } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import WitchTurnCard from "..";

const { potions: TEXT } = WEREWOLF_NIGHT_TEXT.witch;
const OPTIONS = [
  { value: 0, label: "Anna" },
  { value: 3, label: "Ben" },
];

function renderCard(props: Partial<ComponentProps<typeof WitchTurnCard>> = {}) {
  const onHealChange = jest.fn();
  const onPoisonChange = jest.fn();
  renderWithTheme(
    <WitchTurnCard
      hasVictim
      healUsed={false}
      heal={false}
      onHealChange={onHealChange}
      poisonUsed={false}
      poisonOptions={OPTIONS}
      poison={null}
      onPoisonChange={onPoisonChange}
      {...props}
    />,
  );
  return { onHealChange, onPoisonChange };
}

const healBox = (label: string = TEXT.healLabel) => screen.getByRole("checkbox", { name: label });
const poisonSelect = () => screen.getByRole("combobox", { name: TEXT.poisonTitle });

describe("WitchTurnCard", () => {
  it("cannot heal until the wolves have a victim", () => {
    renderCard({ hasVictim: false });

    expect(healBox()).toBeDisabled();
    expect(poisonSelect()).toBeEnabled();
  });

  it("reports the potions she uses", async () => {
    const { onHealChange, onPoisonChange } = renderCard({ poison: 0 });

    await userEvent.click(healBox());
    expect(onHealChange).toHaveBeenCalledWith(true);

    await userEvent.selectOptions(poisonSelect(), "Ben");
    await userEvent.selectOptions(poisonSelect(), TEXT.noPoison);
    expect(onPoisonChange.mock.calls).toEqual([[3], [null]]);
  });

  it("locks the potions she has already used", () => {
    renderCard({ healUsed: true, poisonUsed: true });

    expect(healBox(TEXT.healUsed)).toBeDisabled();
    expect(poisonSelect()).toBeDisabled();
    expect(screen.getByRole("option", { name: TEXT.poisonUsed })).toBeInTheDocument();
  });
});
