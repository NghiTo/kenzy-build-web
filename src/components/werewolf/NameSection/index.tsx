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
  onChange: (index: number, value: string) => void;
};

// Collapsible list of name slots for one faction.
export default function NameSection({ faction, names, witches = 0, onChange }: NameSectionProps) {
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];

  return (
    <CollapsibleSection
      title={text.title}
      meta={text.count(names.length)}
      metaTone={faction === "wolf" ? "primary" : "tertiary"}
      toggleLabel={text.toggle}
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
          />
        );
      })}
    </CollapsibleSection>
  );
}
