import { Badge } from "@/components/ui/Badge";
import BottomDock, { DockStatus } from "@/components/ui/BottomDock";
import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_SETUP_TEXT } from "@/constants";
import { FACTION_COLORS } from "@/styles/factions";
import { checkDeck } from "@/lib/werewolf";
import type { DeckCheck, DeckSummary, Faction } from "@/types/werewolf";
import { Summary } from "./styles";

type BalanceDockProps = {
  players: number;
  summary: DeckSummary;
  onStart?: () => void;
};

// Third-party roles are optional, so their chip only shows once one is picked.
const SUMMARY_FACTIONS: readonly Faction[] = ["wolf", "village", "third"];

function buttonLabel(check: DeckCheck) {
  switch (check.status) {
    case "needMore":
      return WEREWOLF_SETUP_TEXT.needMore(check.count);
    case "tooMany":
      return WEREWOLF_SETUP_TEXT.tooMany(check.count);
    case "tooManyWolves":
      return WEREWOLF_SETUP_TEXT.tooManyWolves(check.count);
    case "noWolves":
      return WEREWOLF_SETUP_TEXT.needWolf;
    default:
      return WEREWOLF_SETUP_TEXT.startGame;
  }
}

// Sticky footer: how many roles are picked; the game can start once the deck matches
// the player count and keeps the wolves in balance (see checkDeck).
export default function BalanceDock({ players, summary, onStart }: BalanceDockProps) {
  const check = checkDeck(players, summary);
  const ready = check.status === "ready";

  return (
    <BottomDock>
      <DockStatus>
        <Text as="span" role="status">
          {WEREWOLF_SETUP_TEXT.selected(summary.total, players)}
        </Text>
        <Summary aria-label={WEREWOLF_SETUP_TEXT.summaryLabel}>
          {SUMMARY_FACTIONS.filter((faction) => faction !== "third" || summary.byFaction.third > 0).map((faction) => (
            <Badge
              key={faction}
              as="li"
              $background={FACTION_COLORS[faction].background}
              $color={FACTION_COLORS[faction].color}
            >
              {WEREWOLF_SETUP_TEXT.factionSummary[faction](summary.byFaction[faction])}
            </Badge>
          ))}
        </Summary>
      </DockStatus>
      <PrimaryButton type="button" disabled={!ready} onClick={onStart}>
        <Icon name={ready ? "play" : "checkCircle"} />
        {buttonLabel(check)}
      </PrimaryButton>
    </BottomDock>
  );
}
