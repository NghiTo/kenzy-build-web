import { useEffect, useId, useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_DAY_TEXT } from "@/constants";
import type { ColorToken } from "@/styles/theme";
import type { GameWinner } from "@/types/werewolf";
import { Announcement, Trophy } from "./styles";

type WinnerDialogProps = {
  winner: GameWinner;
  onNewGame: () => void;
};

const { win: TEXT } = WEREWOLF_DAY_TEXT;

// The trophy and badge take the winning side's colors.
const WINNER_COLORS = {
  village: { background: "secondaryContainer", color: "onSecondaryContainer" },
  wolf: { background: "errorContainer", color: "onErrorContainer" },
} as const satisfies Record<GameWinner, { background: ColorToken; color: ColorToken }>;

// End of the game: names the winning side. It cannot be dismissed; the only way on is a new game.
export default function WinnerDialog({ winner, onNewGame }: WinnerDialogProps) {
  const titleId = useId();
  const bodyId = useId();
  const newGameRef = useRef<HTMLButtonElement>(null);
  const colors = WINNER_COLORS[winner];

  useEffect(() => {
    newGameRef.current?.focus();
  }, []);

  return (
    <Modal labelledBy={titleId} describedBy={bodyId}>
      <Announcement>
        <Trophy $background={colors.background} $color={colors.color}>
          <Icon name="emojiEvents" />
        </Trophy>
        <Badge $background={colors.background} $color={colors.color}>
          {TEXT.badge}
        </Badge>
        <Text as="h2" $size="lg" id={titleId}>
          {TEXT.sides[winner].title}
        </Text>
        <Text id={bodyId} $tone="onSurfaceVariant">
          {TEXT.sides[winner].body}
        </Text>
      </Announcement>
      <PrimaryButton ref={newGameRef} type="button" onClick={onNewGame}>
        <Icon name="replay" />
        {TEXT.newGame}
      </PrimaryButton>
    </Modal>
  );
}
