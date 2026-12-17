import { useId, type ReactNode } from "react";
import FactionTile from "@/components/werewolf/FactionTile";
import { Badge } from "@/components/ui/Badge";
import { TextField } from "@/components/ui/Field";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { FACTION_COLORS } from "@/styles/factions";
import type { NightFaction } from "@/types/werewolf";
import { Label, Slot, SlotHead, SlotTitle } from "./styles";

type NameSlotProps = {
  faction: NightFaction;
  index: number;
  // Number shown in the label; defaults to index + 1.
  number?: number;
  // A Witch slot: Witch label, icon and placeholder, still on the villager side.
  witch?: boolean;
  value: string;
  onChange: (index: number, value: string) => void;
  // What this role does tonight, under the name.
  children?: ReactNode;
};

// One player card on the night screen: which role it is, and who plays it.
export default function NameSlot({
  faction,
  index,
  number = index + 1,
  witch = false,
  value,
  onChange,
  children,
}: NameSlotProps) {
  const inputId = useId();
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];
  const slotText = witch ? WEREWOLF_NIGHT_TEXT.witch : text;
  const colors = FACTION_COLORS[faction];

  return (
    <Slot>
      <SlotHead>
        <SlotTitle>
          <FactionTile faction={faction} witch={witch} />
          <Label htmlFor={inputId}>{slotText.slot(number)}</Label>
        </SlotTitle>
        <Badge $background={colors.background} $color={colors.color}>
          {text.badge}
        </Badge>
      </SlotHead>
      <TextField
        id={inputId}
        type="text"
        autoComplete="off"
        placeholder={slotText.placeholder}
        value={value}
        onChange={(event) => onChange(index, event.target.value)}
        // suppressHydrationWarning: browsers (e.g. Chrome on iOS) tag inputs with their own attributes.
        suppressHydrationWarning
      />
      {children}
    </Slot>
  );
}
