"use client";

import { useState } from "react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { SelectField, SelectOption } from "@/components/ui/Field";
import { WEREWOLF_DAY_TEXT } from "@/constants";

export type VoteCandidate = {
  // Index into GameState.players.
  index: number;
  name: string;
};

type VoteDialogProps = {
  open: boolean;
  candidates: readonly VoteCandidate[];
  onCancel: () => void;
  onConfirm: (player: number) => void;
};

const { vote: TEXT } = WEREWOLF_DAY_TEXT;

// The village vote: pick one surviving player to hang. Confirm stays off until someone is picked.
export default function VoteDialog({ open, candidates, onCancel, onConfirm }: VoteDialogProps) {
  const [choice, setChoice] = useState<number | null>(null);

  // Every opening starts without a pick.
  const close = (then: () => void) => {
    setChoice(null);
    then();
  };

  return (
    <ConfirmDialog
      open={open}
      icon="howToVote"
      title={TEXT.title}
      body={TEXT.body}
      cancelLabel={TEXT.cancel}
      confirmLabel={TEXT.confirm}
      confirmDisabled={choice === null}
      onCancel={() => close(onCancel)}
      onConfirm={() => {
        if (choice !== null) close(() => onConfirm(choice));
      }}
    >
      <SelectField
        aria-label={TEXT.selectLabel}
        value={choice === null ? "" : String(choice)}
        onChange={(event) => setChoice(event.target.value === "" ? null : Number(event.target.value))}
      >
        <SelectOption value="">{TEXT.placeholder}</SelectOption>
        {candidates.map(({ index, name }) => (
          <SelectOption key={index} value={String(index)}>
            {name}
          </SelectOption>
        ))}
      </SelectField>
    </ConfirmDialog>
  );
}
