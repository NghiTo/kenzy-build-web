import { useId } from "react";
import NightCard from "@/components/werewolf/NightCard";
import CheckboxField from "@/components/ui/CheckboxField";
import { SelectField, SelectOption } from "@/components/ui/Field";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { Label, Poison } from "./styles";

type WitchTurnCardProps = {
  // Whether the wolves have picked someone: without a victim there is nobody to heal.
  hasVictim: boolean;
  // Each potion works once per game; a spent one is locked.
  healUsed: boolean;
  heal: boolean;
  onHealChange: (heal: boolean) => void;
  poisonUsed: boolean;
  // Players the Witch can poison.
  poisonOptions: readonly { value: number; label: string }[];
  // Value of the poisoned option, or null to keep the potion.
  poison: number | null;
  onPoisonChange: (poison: number | null) => void;
};

const { icon, potions: TEXT } = WEREWOLF_NIGHT_TEXT.witch;

// The Witch's turn on later nights, when every player already has a name to pick from.
export default function WitchTurnCard({
  hasVictim,
  healUsed,
  heal,
  onHealChange,
  poisonUsed,
  poisonOptions,
  poison,
  onPoisonChange,
}: WitchTurnCardProps) {
  const poisonId = useId();

  return (
    <NightCard turn="witch" icon={icon} head={<Text as="span">{TEXT.healTitle}</Text>}>
      <CheckboxField
        label={healUsed ? TEXT.healUsed : TEXT.healLabel}
        checked={heal}
        disabled={healUsed || !hasVictim}
        onChange={onHealChange}
      />
      <Poison>
        <Label htmlFor={poisonId}>{TEXT.poisonTitle}</Label>
        <SelectField
          id={poisonId}
          disabled={poisonUsed}
          value={poison === null ? "" : String(poison)}
          onChange={(event) => onPoisonChange(event.target.value === "" ? null : Number(event.target.value))}
        >
          <SelectOption value="">{poisonUsed ? TEXT.poisonUsed : TEXT.noPoison}</SelectOption>
          {poisonOptions.map(({ value, label }) => (
            <SelectOption key={value} value={String(value)}>
              {label}
            </SelectOption>
          ))}
        </SelectField>
      </Poison>
    </NightCard>
  );
}
