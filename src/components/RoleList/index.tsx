import { useId, useState } from "react";
import RoleRow from "@/components/RoleRow";
import StepHeading from "@/components/StepHeading";
import { ChoiceChip } from "@/components/ui/ChoiceChip";
import { WEREWOLF_FACTION_FILTERS, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import type { FactionFilter, RoleCounts, RoleId } from "@/types/werewolf";
import { Filters, List, Section } from "./styles";

type RoleListProps = {
  counts: RoleCounts;
  onChange: (id: RoleId, delta: number) => void;
};

// Step 2: every role with its card count, filterable by faction.
export default function RoleList({ counts, onChange }: RoleListProps) {
  const headingId = useId();
  const [filter, setFilter] = useState<FactionFilter>("all");
  const roles = WEREWOLF_ROLES.filter((role) => filter === "all" || role.faction === filter);

  return (
    <Section aria-labelledby={headingId}>
      <StepHeading step={2} id={headingId} title={WEREWOLF_SETUP_TEXT.rolesStep} />

      <Filters role="group" aria-label={WEREWOLF_SETUP_TEXT.filtersLabel}>
        {WEREWOLF_FACTION_FILTERS.map((option) => (
          <ChoiceChip
            key={option}
            type="button"
            aria-pressed={option === filter}
            $selected={option === filter}
            onClick={() => setFilter(option)}
          >
            {WEREWOLF_SETUP_TEXT.filters[option]}
          </ChoiceChip>
        ))}
      </Filters>

      <List>
        {roles.map((role) => (
          <RoleRow key={role.id} role={role} count={counts[role.id]} onChange={onChange} />
        ))}
      </List>
    </Section>
  );
}
