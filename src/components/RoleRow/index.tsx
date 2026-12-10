import { useId } from "react";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_SETUP_TEXT } from "@/constants";
import type { RoleDefinition, RoleId } from "@/types/werewolf";
import { Controls, Count, Info, Row, Tile } from "./styles";

type RoleRowProps = {
  role: RoleDefinition;
  count: number;
  onChange: (id: RoleId, delta: number) => void;
};

// One role in the deck, with a stepper for how many cards of it to use.
export default function RoleRow({ role, count, onChange }: RoleRowProps) {
  const nameId = useId();

  return (
    <Row aria-labelledby={nameId}>
      <Tile $faction={role.faction}>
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
          disabled={count >= WEREWOLF_PLAYER_LIMITS.max}
          onClick={() => onChange(role.id, 1)}
        >
          <Icon name="add" />
        </IconButton>
      </Controls>
    </Row>
  );
}
