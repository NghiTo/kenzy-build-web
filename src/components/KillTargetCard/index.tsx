import { useId } from "react";
import { SelectField, SelectOption } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { Card, CardHead, Info, Label, Section, Tile } from "./styles";

type KillTargetCardProps = {
  villagerNames: readonly string[];
  // Index of the targeted villager, or null.
  target: number | null;
  onChange: (target: number | null) => void;
};

const { target: TEXT } = WEREWOLF_NIGHT_TEXT;

// Pick the villager the wolves kill tonight. Villagers without a name cannot be picked yet.
export default function KillTargetCard({ villagerNames, target, onChange }: KillTargetCardProps) {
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
              {TEXT.hint}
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
          {villagerNames.map((name, index) => {
            const trimmed = name.trim();
            return (
              <SelectOption key={index} value={String(index)} disabled={!trimmed}>
                {trimmed ? TEXT.namedOption(index + 1, trimmed) : TEXT.unnamedOption(index + 1)}
              </SelectOption>
            );
          })}
        </SelectField>
      </Card>
    </Section>
  );
}
