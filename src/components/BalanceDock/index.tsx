import Icon from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_SETUP_TEXT } from "@/constants";
import type { DeckSummary, Faction } from "@/types/werewolf";
import { Dock, Panel, Status, Summary, SummaryChip } from "./styles";

type BalanceDockProps = {
  players: number;
  summary: DeckSummary;
  onConfirm?: () => void;
};

// Third-party roles are optional, so their chip only shows once one is picked.
const SUMMARY_FACTIONS: readonly Faction[] = ["wolf", "village", "third"];

function confirmLabel(missing: number) {
  if (missing > 0) return WEREWOLF_SETUP_TEXT.needMore(missing);
  if (missing < 0) return WEREWOLF_SETUP_TEXT.tooMany(-missing);
  return WEREWOLF_SETUP_TEXT.confirm;
}

// Sticky footer: how many roles are picked, and confirm once it matches the player count.
export default function BalanceDock({ players, summary, onConfirm }: BalanceDockProps) {
  const missing = players - summary.total;

  return (
    <Dock>
      <Panel>
        <Status>
          <Text as="span" role="status">
            {WEREWOLF_SETUP_TEXT.selected(summary.total, players)}
          </Text>
          <Summary aria-label={WEREWOLF_SETUP_TEXT.summaryLabel}>
            {SUMMARY_FACTIONS.filter((faction) => faction !== "third" || summary.byFaction.third > 0).map(
              (faction) => (
                <SummaryChip key={faction} $faction={faction}>
                  {WEREWOLF_SETUP_TEXT.factionSummary[faction](summary.byFaction[faction])}
                </SummaryChip>
              ),
            )}
          </Summary>
        </Status>
        <PrimaryButton type="button" disabled={missing !== 0} onClick={onConfirm}>
          <Icon name="checkCircle" />
          {confirmLabel(missing)}
        </PrimaryButton>
      </Panel>
    </Dock>
  );
}
