import { useId } from "react";
import { Badge } from "@/components/ui/Badge";
import { TextField } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { FACTION_COLORS } from "@/styles/factions";
import type { NightFaction } from "@/types/werewolf";
import { Label, Slot, SlotHead, SlotTitle, Tile } from "./styles";

type NameSlotProps = {
  faction: NightFaction;
  index: number;
  value: string;
  onChange: (index: number, value: string) => void;
};

// One player card on the night screen: which role it is, and who plays it.
export default function NameSlot({ faction, index, value, onChange }: NameSlotProps) {
  const inputId = useId();
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];
  const colors = FACTION_COLORS[faction];

  return (
    <Slot>
      <SlotHead>
        <SlotTitle>
          <Tile $faction={faction}>
            <Icon name={text.icon} size="sm" />
          </Tile>
          <Label htmlFor={inputId}>{text.slot(index + 1)}</Label>
        </SlotTitle>
        <Badge $background={colors.background} $color={colors.color}>
          {text.badge}
        </Badge>
      </SlotHead>
      <TextField
        id={inputId}
        type="text"
        autoComplete="off"
        placeholder={text.placeholder}
        value={value}
        onChange={(event) => onChange(index, event.target.value)}
        // suppressHydrationWarning: browsers (e.g. Chrome on iOS) tag inputs with their own attributes.
        suppressHydrationWarning
      />
    </Slot>
  );
}
