import { useId } from "react";
import { SelectField, SelectOption } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { Card, CardHead, Info, Label, Section, Tile } from "./styles";

export type TargetOption = {
  // Index of the villager the option stands for.
  value: number;
  label: string;
  disabled?: boolean;
};

type KillTargetCardProps = {
  options: readonly TargetOption[];
  hint: string;
  // Value of the picked option, or null.
  target: number | null;
  onChange: (target: number | null) => void;
};

const { target: TEXT } = WEREWOLF_NIGHT_TEXT;

// Pick the villager the wolves kill tonight.
export default function KillTargetCard({ options, hint, target, onChange }: KillTargetCardProps) {
  const headingId = useId();
  const selectId = useId();
  const hintId = useId();

  return (
    <Section aria-labelledby={headingId}>
      <Text as="h2" $size="lg" id={headingId}>
        {TEXT.heading}
      </Text>
      <Card>
        <CardHead>
          <Tile>
            <Icon name="target" />
          </Tile>
          <Info>
            <Label htmlFor={selectId}>{TEXT.title}</Label>
            <Text id={hintId} $tone="onSurfaceVariant">
              {hint}
            </Text>
          </Info>
        </CardHead>
        <SelectField
          id={selectId}
          aria-describedby={hintId}
          value={target === null ? "" : String(target)}
          onChange={(event) => onChange(event.target.value === "" ? null : Number(event.target.value))}
        >
          <SelectOption value="">{TEXT.placeholder}</SelectOption>
          {options.map(({ value, label, disabled }) => (
            <SelectOption key={value} value={String(value)} disabled={disabled}>
              {label}
            </SelectOption>
          ))}
        </SelectField>
      </Card>
    </Section>
  );
}
