import { useId, type ReactNode } from "react";
import NightCard from "@/components/werewolf/NightCard";
import { Text } from "@/components/ui/Text";
import { Label } from "./styles";

// Spread onto the field so the card's title, hint and error describe it.
export type TargetFieldProps = {
  id: string;
  "aria-describedby": string;
  "aria-invalid": boolean;
};

type KillTargetCardProps = {
  title: string;
  hint: string;
  // Why the current target cannot be used, if anything is wrong with it.
  error?: string | null;
  // Renders the field: typed on the first night, picked from a list on later ones.
  children: (field: TargetFieldProps) => ReactNode;
};

// Card where the host records who the wolves kill tonight.
export default function KillTargetCard({ title, hint, error = null, children }: KillTargetCardProps) {
  const fieldId = useId();
  const hintId = useId();
  const errorId = useId();

  return (
    <NightCard
      turn="wolf"
      icon="target"
      head={
        <>
          <Label htmlFor={fieldId}>{title}</Label>
          <Text id={hintId} $tone="onSurfaceVariant">
            {hint}
          </Text>
        </>
      }
    >
      {children({
        id: fieldId,
        "aria-describedby": error ? `${hintId} ${errorId}` : hintId,
        "aria-invalid": Boolean(error),
      })}
      {error && (
        <Text id={errorId} $tone="error">
          {error}
        </Text>
      )}
    </NightCard>
  );
}
