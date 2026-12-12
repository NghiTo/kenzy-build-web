import FactionTile from "@/components/werewolf/FactionTile";
import { Badge } from "@/components/ui/Badge";
import Icon, { type IconName } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_GAME_TEXT } from "@/constants";
import { FACTION_COLORS } from "@/styles/factions";
import type { GamePlayer } from "@/types/werewolf";
import { Lead, Marker, Names, Row } from "./styles";

type PlayerRowProps = {
  player: GamePlayer;
  // How the player left the game: shown as an icon in place of the faction tile,
  // and a second line under the name, on a flatter card.
  eliminated?: { icon: IconName; note: string };
};

// One player in a day-phase list: name and faction. Renders a list item.
export default function PlayerRow({ player, eliminated }: PlayerRowProps) {
  const colors = FACTION_COLORS[player.faction];

  return (
    <Row $eliminated={Boolean(eliminated)}>
      <Lead>
        {eliminated ? (
          <Marker>
            <Icon name={eliminated.icon} size="sm" />
          </Marker>
        ) : (
          <FactionTile faction={player.faction} />
        )}
        <Names>
          <Text as="span">{player.name}</Text>
          {eliminated && (
            <Text as="span" $tone="onSurfaceVariant">
              {eliminated.note}
            </Text>
          )}
        </Names>
      </Lead>
      <Badge $background={colors.background} $color={colors.color}>
        {WEREWOLF_GAME_TEXT.factionLabels[player.faction]}
      </Badge>
    </Row>
  );
}
