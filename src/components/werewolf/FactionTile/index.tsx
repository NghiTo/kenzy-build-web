import Icon from "@/components/ui/Icon";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import { FACTION_COLORS, SPECIAL_ROLE_COLORS } from "@/styles/factions";
import type { NightFaction } from "@/types/werewolf";
import { Tile } from "./styles";

type FactionTileProps = {
  faction: NightFaction;
  // The Witch gets her own icon and the special-role colors.
  witch?: boolean;
};

// Small square that marks a player card as wolf, villager or Witch.
export default function FactionTile({ faction, witch = false }: FactionTileProps) {
  const colors = witch ? SPECIAL_ROLE_COLORS : FACTION_COLORS[faction];
  const icon = witch ? WEREWOLF_NIGHT_TEXT.witch.icon : WEREWOLF_NIGHT_TEXT.factions[faction].icon;

  return (
    <Tile $background={colors.background} $color={colors.color}>
      <Icon name={icon} size="sm" />
    </Tile>
  );
}
