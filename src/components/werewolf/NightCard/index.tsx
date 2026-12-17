import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon/paths";
import { FACTION_COLORS, SPECIAL_ROLE_COLORS } from "@/styles/factions";
import { Card, CardHead, Info, Tile } from "./styles";

type NightCardProps = {
  icon: IconName;
  // Whose turn it is: sets the tile's colors.
  turn: "wolf" | "witch";
  // Title and hint next to the icon.
  head: ReactNode;
  children: ReactNode;
};

// Card for one night action: an icon with its title, then the fields.
export default function NightCard({ icon, turn, head, children }: NightCardProps) {
  const colors = turn === "wolf" ? FACTION_COLORS.wolf : SPECIAL_ROLE_COLORS;

  return (
    <Card>
      <CardHead>
        <Tile $background={colors.background} $color={colors.color}>
          <Icon name={icon} />
        </Tile>
        <Info>{head}</Info>
      </CardHead>
      {children}
    </Card>
  );
}
