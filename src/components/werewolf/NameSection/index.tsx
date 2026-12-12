import NameSlot from "@/components/werewolf/NameSlot";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import type { NightFaction } from "@/types/werewolf";

type NameSectionProps = {
  faction: NightFaction;
  names: readonly string[];
  onChange: (index: number, value: string) => void;
};

// Collapsible list of name slots for one faction.
export default function NameSection({ faction, names, onChange }: NameSectionProps) {
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];

  return (
    <CollapsibleSection
      title={text.title}
      meta={text.count(names.length)}
      metaTone={faction === "wolf" ? "primary" : "tertiary"}
      toggleLabel={text.toggle}
    >
      {names.map((name, index) => (
        <NameSlot key={index} faction={faction} index={index} value={name} onChange={onChange} />
      ))}
    </CollapsibleSection>
  );
}
