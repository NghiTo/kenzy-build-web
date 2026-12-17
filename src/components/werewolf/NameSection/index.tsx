import type { ReactNode } from "react";
import NameSlot from "@/components/werewolf/NameSlot";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { villageSlot } from "@/lib/werewolf";
import type { NightFaction } from "@/types/werewolf";

type NameSectionProps = {
  faction: NightFaction;
  names: readonly string[];
  // How many of the first village slots belong to Witches.
  witches?: number;
  // The Witch's night actions, shown inside the first Witch slot.
  witchActions?: ReactNode;
  onChange: (index: number, value: string) => void;
  // Shown under the list even when it is folded away.
  footer?: ReactNode;
};

// Collapsible list of name slots for one faction.
export default function NameSection({ faction, names, witches = 0, witchActions, onChange, footer }: NameSectionProps) {
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];

  return (
    <CollapsibleSection
      title={text.title}
      meta={text.count(names.length)}
      metaTone={faction === "wolf" ? "primary" : "tertiary"}
      toggleLabel={text.toggle}
      footer={footer}
    >
      {names.map((name, index) => {
        const slot = villageSlot(index, faction === "village" ? witches : 0);
        return (
          <NameSlot
            key={index}
            faction={faction}
            index={index}
            number={slot.number}
            witch={slot.witch}
            value={name}
            onChange={onChange}
          >
            {slot.witch && slot.number === 1 && witchActions}
          </NameSlot>
        );
      })}
    </CollapsibleSection>
  );
}
