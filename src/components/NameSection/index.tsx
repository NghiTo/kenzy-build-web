import { useId, useState } from "react";
import NameSlot from "@/components/NameSlot";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import type { NightFaction } from "@/types/werewolf";
import { Head, List, Section, Titles } from "./styles";

type NameSectionProps = {
  faction: NightFaction;
  names: readonly string[];
  onChange: (index: number, value: string) => void;
};

// Collapsible list of name slots for one faction.
export default function NameSection({ faction, names, onChange }: NameSectionProps) {
  const headingId = useId();
  const listId = useId();
  const [expanded, setExpanded] = useState(true);
  const text = WEREWOLF_NIGHT_TEXT.factions[faction];

  return (
    <Section aria-labelledby={headingId}>
      <Head>
        <Titles>
          <Text as="h2" $size="lg" id={headingId}>
            {text.title}
          </Text>
          <Text as="span" $tone={faction === "wolf" ? "primary" : "tertiary"}>
            {text.count(names.length)}
          </Text>
        </Titles>
        <IconButton
          type="button"
          aria-label={text.toggle}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((open) => !open)}
        >
          <Icon name={expanded ? "expandLess" : "expandMore"} />
        </IconButton>
      </Head>
      <List id={listId} hidden={!expanded}>
        {names.map((name, index) => (
          <NameSlot key={index} faction={faction} index={index} value={name} onChange={onChange} />
        ))}
      </List>
    </Section>
  );
}
