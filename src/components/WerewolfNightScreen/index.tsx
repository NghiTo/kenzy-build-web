"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FirstNight from "@/components/FirstNight";
import { ROUTES } from "@/constants";
import { loadGameSetup } from "@/lib/werewolf";
import type { GameSetup } from "@/types/werewolf";

// Loads the deck chosen on the setup screen (sessionStorage, so only after mount)
// and sends the host back to setup if there is none.
export default function WerewolfNightScreen() {
  const router = useRouter();
  const [setup, setSetup] = useState<GameSetup | null>(null);

  useLayoutEffect(() => {
    const saved = loadGameSetup();
    if (saved) {
      // Syncing from sessionStorage, which is only readable in the browser.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSetup(saved);
    } else {
      router.replace(ROUTES.werewolfSetup);
    }
    // With cacheComponents, leaving hides this page instead of unmounting it.
    // Drop the night so the next game starts fresh (names, target, dialog).
    return () => setSetup(null);
  }, [router]);

  return setup ? <FirstNight setup={setup} /> : null;
}
