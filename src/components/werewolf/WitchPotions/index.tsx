import { useId } from "react";
import CheckboxField from "@/components/ui/CheckboxField";
import { TextField } from "@/components/ui/Field";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { Label, Potion, Potions } from "./styles";

type WitchPotionsProps = {
  // Whether the wolves' victim has been entered: without one there is nobody to heal.
  hasVictim: boolean;
  heal: boolean;
  onHealChange: (heal: boolean) => void;
  // Typed name of the player to poison; blank keeps the potion.
  poison: string;
  onPoisonChange: (poison: string) => void;
  // Why the typed name cannot be used, if anything is wrong with it.
  poisonError?: string | null;
};

const { potions: TEXT } = WEREWOLF_NIGHT_TEXT.witch;

// The Witch's turn on the first night: save the wolves' victim, poison someone, both or neither.
export default function WitchPotions({
  hasVictim,
  heal,
  onHealChange,
  poison,
  onPoisonChange,
  poisonError = null,
}: WitchPotionsProps) {
  const poisonId = useId();
  const errorId = useId();

  return (
    <Potions>
      <Potion>
        <Text as="span">{TEXT.healTitle}</Text>
        <CheckboxField label={TEXT.healLabel} checked={heal} disabled={!hasVictim} onChange={onHealChange} />
      </Potion>
      <Potion>
        <Label htmlFor={poisonId}>{TEXT.poisonTitle}</Label>
        <TextField
          id={poisonId}
          type="text"
          autoComplete="off"
          placeholder={TEXT.poisonPlaceholder}
          aria-invalid={Boolean(poisonError)}
          aria-describedby={poisonError ? errorId : undefined}
          value={poison}
          onChange={(event) => onPoisonChange(event.target.value)}
          // suppressHydrationWarning: browsers (e.g. Chrome on iOS) tag inputs with their own attributes.
          suppressHydrationWarning
        />
        {poisonError && (
          <Text id={errorId} $tone="error">
            {poisonError}
          </Text>
        )}
      </Potion>
    </Potions>
  );
}
