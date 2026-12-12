import { useId, useState } from "react";
import StepHeading from "@/components/ui/StepHeading";
import { ChoiceChip } from "@/components/ui/ChoiceChip";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_PLAYER_PRESETS, WEREWOLF_SETUP_TEXT } from "@/constants";
import { clampPlayerCount, parsePlayerCount } from "@/lib/werewolf";
import { Card, Controls, CountInput, Custom, Label, Presets } from "./styles";

type PlayerCountCardProps = {
  count: number;
  onChange: (count: number) => void;
};

// Step 1: pick a preset or type any count in the supported range.
export default function PlayerCountCard({ count, onChange }: PlayerCountCardProps) {
  const headingId = useId();
  const inputId = useId();
  // Text being typed; applied (and clamped) when the input loses focus.
  const [draft, setDraft] = useState<string | null>(null);

  const commitDraft = () => {
    if (draft === null) return;
    onChange(parsePlayerCount(draft, count));
    setDraft(null);
  };

  return (
    <Card aria-labelledby={headingId}>
      <StepHeading
        step={1}
        id={headingId}
        title={WEREWOLF_SETUP_TEXT.playersStep}
        aside={
          <Text as="span" $tone="primary">
            {WEREWOLF_SETUP_TEXT.playerCount(count)}
          </Text>
        }
      />

      <Presets role="group" aria-label={WEREWOLF_SETUP_TEXT.presetsLabel}>
        {WEREWOLF_PLAYER_PRESETS.map((preset) => (
          <ChoiceChip
            key={preset}
            type="button"
            aria-label={WEREWOLF_SETUP_TEXT.playerCount(preset)}
            aria-pressed={preset === count}
            $selected={preset === count}
            onClick={() => onChange(preset)}
          >
            {preset}
          </ChoiceChip>
        ))}
      </Presets>

      <Custom>
        <Label htmlFor={inputId}>{WEREWOLF_SETUP_TEXT.customLabel}</Label>
        <Controls>
          <IconButton
            type="button"
            aria-label={WEREWOLF_SETUP_TEXT.decreasePlayers}
            disabled={count <= WEREWOLF_PLAYER_LIMITS.min}
            onClick={() => onChange(clampPlayerCount(count - 1))}
          >
            <Icon name="remove" />
          </IconButton>
          <CountInput
            id={inputId}
            type="number"
            inputMode="numeric"
            min={WEREWOLF_PLAYER_LIMITS.min}
            max={WEREWOLF_PLAYER_LIMITS.max}
            value={draft ?? String(count)}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commitDraft}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            // suppressHydrationWarning: browsers (e.g. Chrome on iOS) tag inputs with their own attributes.
            suppressHydrationWarning
          />
          <IconButton
            type="button"
            aria-label={WEREWOLF_SETUP_TEXT.increasePlayers}
            disabled={count >= WEREWOLF_PLAYER_LIMITS.max}
            onClick={() => onChange(clampPlayerCount(count + 1))}
          >
            <Icon name="add" />
          </IconButton>
        </Controls>
      </Custom>
    </Card>
  );
}
