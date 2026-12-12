import { useEffect, useId, useRef, type MouseEvent } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { Actions, CancelButton, Head, IconCircle, Overlay, Panel } from "./styles";

type ConfirmDialogProps = {
  open: boolean;
  icon: IconName;
  title: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

// Modal yes/no question. Escape, the backdrop and the cancel button all cancel.
export default function ConfirmDialog({
  open,
  icon,
  title,
  body,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const titleId = useId();
  const bodyId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // Start on the safe choice.
    cancelRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onCancel();
  };

  return (
    <Overlay onClick={handleBackdropClick}>
      <Panel role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId}>
        <Head>
          <IconCircle>
            <Icon name={icon} />
          </IconCircle>
          <Text as="h2" $size="lg" id={titleId}>
            {title}
          </Text>
        </Head>
        <Text id={bodyId} $tone="onSurfaceVariant">
          {body}
        </Text>
        <Actions>
          <CancelButton ref={cancelRef} type="button" onClick={onCancel}>
            {cancelLabel}
          </CancelButton>
          <PrimaryButton type="button" onClick={onConfirm}>
            {confirmLabel}
          </PrimaryButton>
        </Actions>
      </Panel>
    </Overlay>
  );
}
