import { useEffect, type MouseEvent, type ReactNode } from "react";
import { Overlay, Panel } from "./styles";

type ModalProps = {
  // Ids of the title and the description inside `children`.
  labelledBy: string;
  describedBy?: string;
  // Called on Escape or a click on the backdrop. Leave it out for a modal that must be answered.
  onDismiss?: () => void;
  children: ReactNode;
};

// Centered panel over a dimmed page. Render it only while it is open.
export default function Modal({ labelledBy, describedBy, onDismiss, children }: ModalProps) {
  useEffect(() => {
    if (!onDismiss) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onDismiss]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onDismiss?.();
  };

  return (
    <Overlay onClick={handleBackdropClick}>
      <Panel role="dialog" aria-modal="true" aria-labelledby={labelledBy} aria-describedby={describedBy}>
        {children}
      </Panel>
    </Overlay>
  );
}
