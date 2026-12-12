import { useId } from "react";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_SETUP_TEXT } from "@/constants";
import { roleColors } from "@/styles/factions";
import type { RoleDefinition, RoleId } from "@/types/werewolf";
import { Controls, Count, Info, Row, Tile } from "./styles";

type RoleRowProps = {
  role: RoleDefinition;
  count: number;
  // False when a deck rule (e.g. the wolf limit) blocks adding more of this role.
  canIncrease?: boolean;
  onChange: (id: RoleId, delta: number) => void;
};

// One role in the deck, with a stepper for how many cards of it to use.
export default function RoleRow({ role, count, canIncrease = true, onChange }: RoleRowProps) {
  const nameId = useId();
  const colors = roleColors(role);

  return (
    <Row aria-labelledby={nameId}>
      <Tile $background={colors.background} $color={colors.color}>
        <Icon name={role.icon} />
      </Tile>
      <Info>
        <Text as="h3" id={nameId}>
          {role.name}
        </Text>
        <Text $tone="onSurfaceVariant">{role.description}</Text>
      </Info>
      <Controls>
        <IconButton
          type="button"
          aria-label={WEREWOLF_SETUP_TEXT.decreaseRole(role.name)}
          disabled={count <= 0}
          onClick={() => onChange(role.id, -1)}
        >
          <Icon name="remove" />
        </IconButton>
        <Count>{count}</Count>
        <IconButton
          type="button"
          $variant="primary"
          aria-label={WEREWOLF_SETUP_TEXT.increaseRole(role.name)}
          disabled={!canIncrease || count >= WEREWOLF_PLAYER_LIMITS.max}
          onClick={() => onChange(role.id, 1)}
        >
          <Icon name="add" />
        </IconButton>
      </Controls>
    </Row>
  );
}
