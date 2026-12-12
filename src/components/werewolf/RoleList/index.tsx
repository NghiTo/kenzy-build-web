import { useId, useState } from "react";
import RoleRow from "@/components/werewolf/RoleRow";
import StepHeading from "@/components/ui/StepHeading";
import { ChoiceChip } from "@/components/ui/ChoiceChip";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_FACTION_FILTERS, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import { canAddRole, maxWolves } from "@/lib/werewolf";
import type { FactionFilter, RoleCounts, RoleId } from "@/types/werewolf";
import { Filters, List, Section } from "./styles";

type RoleListProps = {
  players: number;
  counts: RoleCounts;
  onChange: (id: RoleId, delta: number) => void;
};

// Step 2: every role with its card count, filterable by faction.
// "+" stops once the deck is full or the role's faction hits its limit (see canAddRole).
export default function RoleList({ players, counts, onChange }: RoleListProps) {
  const headingId = useId();
  const [filter, setFilter] = useState<FactionFilter>("all");
  const wolfLimit = maxWolves(players);
  const roles = WEREWOLF_ROLES.filter((role) => filter === "all" || role.faction === filter);

  return (
    <Section aria-labelledby={headingId}>
      <StepHeading
        step={2}
        id={headingId}
        title={WEREWOLF_SETUP_TEXT.rolesStep}
        aside={
          <Text as="span" $tone="primary">
            {WEREWOLF_SETUP_TEXT.wolfLimit(wolfLimit)}
          </Text>
        }
      />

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
          <RoleRow
            key={role.id}
            role={role}
            count={counts[role.id]}
            canIncrease={canAddRole(players, counts, role)}
            onChange={onChange}
          />
        ))}
      </List>
    </Section>
  );
}
