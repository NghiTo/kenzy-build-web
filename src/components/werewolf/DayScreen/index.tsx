"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Morning from "@/components/werewolf/Morning";
import { ROUTES } from "@/constants";
import { loadGameState } from "@/lib/werewolf";
import type { GameState } from "@/types/werewolf";

// Loads the game handed over by the night screen (sessionStorage, so only after mount)
// and sends the host back to setup if there is none.
export default function DayScreen() {
  const router = useRouter();
  const [game, setGame] = useState<GameState | null>(null);

  useLayoutEffect(() => {
    const saved = loadGameState();
    if (saved?.phase === "night") {
      router.replace(ROUTES.werewolfNight);
    } else if (saved) {
      // Syncing from sessionStorage, which is only readable in the browser.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGame(saved);
    } else {
      router.replace(ROUTES.werewolfSetup);
    }
    // With cacheComponents, leaving hides this page instead of unmounting it.
    // Drop the game so the next visit reads the latest one (and the list starts unfolded).
    return () => setGame(null);
  }, [router]);

  return game ? <Morning game={game} /> : null;
}
