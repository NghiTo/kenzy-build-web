import { renderWithTheme, screen, userEvent } from "@/test/render";
import PlayerRow from "@/components/werewolf/PlayerRow";
import { WEREWOLF_DAY_TEXT } from "@/constants";
import type { GamePlayer } from "@/types/werewolf";
import CollapsibleSection from "..";

const PLAYERS: GamePlayer[] = [
  { name: "Anna", faction: "wolf", alive: true },
  { name: "Ben", faction: "village", alive: true },
];

function renderSection(inlineMeta?: boolean) {
  renderWithTheme(
    <CollapsibleSection
      title={WEREWOLF_DAY_TEXT.survivorsTitle}
      meta={WEREWOLF_DAY_TEXT.survivorsCount(PLAYERS.length)}
      metaTone="tertiary"
      toggleLabel={WEREWOLF_DAY_TEXT.survivorsToggle}
      inlineMeta={inlineMeta}
    >
      {PLAYERS.map((player) => (
        <PlayerRow key={player.name} player={player} />
      ))}
    </CollapsibleSection>,
  );
}

describe("CollapsibleSection", () => {
  it("renders the title, the meta line and the items", () => {
    renderSection();

    expect(screen.getByRole("region", { name: WEREWOLF_DAY_TEXT.survivorsTitle })).toBeInTheDocument();
    expect(screen.getByText(WEREWOLF_DAY_TEXT.survivorsCount(PLAYERS.length))).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(PLAYERS.length);
  });

  it("can put the meta line next to the title", () => {
    renderSection(true);

    const heading = screen.getByRole("heading", { name: WEREWOLF_DAY_TEXT.survivorsTitle });
    expect(heading.parentElement).toHaveTextContent(WEREWOLF_DAY_TEXT.survivorsCount(PLAYERS.length));
    expect(heading.parentElement).toHaveStyle({ flexDirection: "row" });
  });

  it("folds and unfolds the list", async () => {
    renderSection();
    const toggle = screen.getByRole("button", { name: WEREWOLF_DAY_TEXT.survivorsToggle });

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);

    await userEvent.click(toggle);
    expect(screen.getAllByRole("listitem")).toHaveLength(PLAYERS.length);
  });

  it("keeps the footer when folded", async () => {
    const footer = "Footer";
    renderWithTheme(
      <CollapsibleSection title="Title" meta="Meta" toggleLabel="Toggle" footer={footer}>
        {null}
      </CollapsibleSection>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Toggle" }));
    expect(screen.getByText(footer)).toBeVisible();
  });
});
