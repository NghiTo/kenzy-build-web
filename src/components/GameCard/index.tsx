import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { GAMES_TEXT } from "@/constants";
import type { GameCardData } from "@/types/games";
import {
  Body,
  Card,
  CardHeader,
  IconTile,
  MetaItem,
  MetaList,
  StatusBadge,
  StatusLabel,
  TitleGroup,
  Titles,
} from "./styles";

type GameCardProps = {
  game: GameCardData;
};

// A playable game gets the full hero card; an unreleased one a quieter, disabled card.
export default function GameCard({ game }: GameCardProps) {
  const ready = game.status === "ready";

  return (
    <Card $status={game.status} aria-disabled={ready ? undefined : true} aria-labelledby={`game-${game.id}`}>
      <CardHeader>
        <TitleGroup>
          <IconTile $status={game.status}>
            <Icon name={game.icon} />
          </IconTile>
          <Titles>
            <Text as="h2" id={`game-${game.id}`} $size={ready ? "lg" : "md"}>
              {game.title}
            </Text>
            {game.subtitle && <Text $tone="onSurfaceVariant">{game.subtitle}</Text>}
          </Titles>
        </TitleGroup>

        <StatusBadge $status={game.status}>
          {!ready && <Icon name="schedule" size="sm" />}
          <StatusLabel>
            {GAMES_TEXT.status[game.status]}
          </StatusLabel>
        </StatusBadge>
      </CardHeader>

      <Body>
        <Text $tone={ready ? "onSurface" : "onSurfaceVariant"}>{game.description}</Text>
        {game.meta && (
          <MetaList>
            {game.meta.map((meta) => (
              <MetaItem key={meta.label}>
                <Icon name={meta.icon} size="sm" />
                <Text as="span" $tone="onSurface">
                  {meta.label}
                </Text>
              </MetaItem>
            ))}
          </MetaList>
        )}
      </Body>

      {ready && game.action && (
        <PrimaryButton as={Link} href={game.action.href}>
          <Icon name="play" />
          {game.action.label}
        </PrimaryButton>
      )}
    </Card>
  );
}
