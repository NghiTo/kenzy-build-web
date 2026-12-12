"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FirstNight from "@/components/werewolf/FirstNight";
import NextNight from "@/components/werewolf/NextNight";
import { ROUTES } from "@/constants";
import { loadGameSetup, loadGameState } from "@/lib/werewolf";
import type { GameSetup, GameState } from "@/types/werewolf";

type Night = { kind: "first"; setup: GameSetup } | { kind: "later"; game: GameState };

// A game waiting for its night comes first; otherwise the deck from setup starts night 1.
// Both live in sessionStorage, so this runs only after mount.
function loadNight(): Night | null {
  const game = loadGameState();
  if (game?.phase === "night") return { kind: "later", game };
  const setup = loadGameSetup();
  return setup ? { kind: "first", setup } : null;
}

// Sends the host back to setup if there is no night to play.
export default function NightScreen() {
  const router = useRouter();
  const [night, setNight] = useState<Night | null>(null);

  useLayoutEffect(() => {
    const saved = loadNight();
    if (saved) {
      // Syncing from sessionStorage, which is only readable in the browser.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNight(saved);
    } else {
      router.replace(ROUTES.werewolfSetup);
    }
    // With cacheComponents, leaving hides this page instead of unmounting it.
    // Drop the night so the next visit starts fresh (names, target, dialog).
    return () => setNight(null);
  }, [router]);

  if (!night) return null;
  return night.kind === "first" ? <FirstNight setup={night.setup} /> : <NextNight game={night.game} />;
}
