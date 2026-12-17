import { useId } from "react";
import PlayerRow from "@/components/werewolf/PlayerRow";
import { Badge } from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_DAY_TEXT } from "@/constants";
import type { EliminationRecord } from "@/types/werewolf";
import { Card, Head, IconCircle, Lead, Titles, VictimList } from "./styles";

type VictimCardProps = {
  // Everyone out this cycle: last night's victims, then today's vote.
  eliminations: readonly EliminationRecord[];
};

// Who the village has lost this cycle: last night's victims, then anyone hanged today.
export default function VictimCard({ eliminations }: VictimCardProps) {
  const headingId = useId();

  return (
    <Card aria-labelledby={headingId}>
      <Head>
        <Lead>
          <IconCircle>
            <Icon name="personOff" />
          </IconCircle>
          <Titles>
            <Text as="span" $tone="primary">
              {WEREWOLF_DAY_TEXT.victimLabel}
            </Text>
            <Text as="h2" $size="lg" id={headingId}>
              {WEREWOLF_DAY_TEXT.victimHeading(eliminations.length)}
            </Text>
          </Titles>
        </Lead>
        {eliminations.length > 0 && (
          <Badge $background="errorContainer" $color="onErrorContainer">
            {WEREWOLF_DAY_TEXT.eliminatedBadge}
          </Badge>
        )}
      </Head>
      {eliminations.length > 0 && (
        <VictimList>
          {eliminations.map(({ player, cause }, index) => {
            const { icon, label } = WEREWOLF_DAY_TEXT.causes[cause];
            return <PlayerRow key={index} player={player} eliminated={{ icon, note: label }} />;
          })}
        </VictimList>
      )}
    </Card>
  );
}
