import { useEffect, useId, useRef, type ReactNode } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Text } from "@/components/ui/Text";
import { Actions, CancelButton, Head, IconCircle } from "./styles";

type ConfirmDialogProps = {
  open: boolean;
  icon: IconName;
  title: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  // Keeps the confirm button off, e.g. until a choice is made in `children`.
  confirmDisabled?: boolean;
  // Extra content between the body text and the buttons (e.g. a select).
  children?: ReactNode;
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
  confirmDisabled = false,
  children,
}: ConfirmDialogProps) {
  const titleId = useId();
  const bodyId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Start on the safe choice.
  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <Modal labelledBy={titleId} describedBy={bodyId} onDismiss={onCancel}>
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
      {children}
      <Actions>
        <CancelButton ref={cancelRef} type="button" onClick={onCancel}>
          {cancelLabel}
        </CancelButton>
        <PrimaryButton type="button" disabled={confirmDisabled} onClick={onConfirm}>
          {confirmLabel}
        </PrimaryButton>
      </Actions>
    </Modal>
  );
}
