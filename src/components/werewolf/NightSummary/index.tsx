import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { Phase, Pill } from "./styles";

type NightSummaryProps = {
  // The table's make-up, e.g. how many wolves and villagers.
  summary: string;
};

// Current phase on the left, the table's make-up on the right.
export default function NightSummary({ summary }: NightSummaryProps) {
  return (
    <Pill>
      <Phase>
        <Icon name="moon" size="sm" />
        <Text as="span" $tone="onSurface">
          {WEREWOLF_NIGHT_TEXT.phaseLabel}
        </Text>
      </Phase>
      <Text as="span" $tone="onSurfaceVariant">
        {summary}
      </Text>
    </Pill>
  );
}
