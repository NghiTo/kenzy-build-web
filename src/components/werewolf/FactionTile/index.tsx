import Icon from "@/components/ui/Icon";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import type { NightFaction } from "@/types/werewolf";
import { Tile } from "./styles";

type FactionTileProps = {
  faction: NightFaction;
};

// Small square that marks a player card as wolf or villager.
export default function FactionTile({ faction }: FactionTileProps) {
  return (
    <Tile $faction={faction}>
      <Icon name={WEREWOLF_NIGHT_TEXT.factions[faction].icon} size="sm" />
    </Tile>
  );
}
