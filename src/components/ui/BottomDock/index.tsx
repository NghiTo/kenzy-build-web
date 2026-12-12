import type { ReactNode } from "react";
import { DockStatus, Dock, Panel } from "./styles";

type BottomDockProps = {
  children: ReactNode;
};

// Panel pinned to the bottom of the phone-width column.
// Render the page in `<Screen $docked>` so its last content is not hidden behind it.
export default function BottomDock({ children }: BottomDockProps) {
  return (
    <Dock>
      <Panel>{children}</Panel>
    </Dock>
  );
}

export { DockStatus };
