"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { ROUTES, WEREWOLF_GAME_TEXT } from "@/constants";
import { clearGame } from "@/lib/werewolf";

const { exitDialog: TEXT } = WEREWOLF_GAME_TEXT;

// Back arrow for in-game screens: asks before throwing the game away and returning to setup.
export default function ExitGameButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        type="button"
        $variant="surface"
        $size="lg"
        aria-label={WEREWOLF_GAME_TEXT.exitLabel}
        onClick={() => setOpen(true)}
      >
        <Icon name="arrowBack" />
      </IconButton>
      <ConfirmDialog
        open={open}
        icon="logout"
        title={TEXT.title}
        body={TEXT.body}
        cancelLabel={TEXT.cancel}
        confirmLabel={TEXT.confirm}
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          // The game is thrown away, so the next one cannot pick it up by mistake.
          clearGame();
          router.push(ROUTES.werewolfSetup);
        }}
      />
    </>
  );
}
