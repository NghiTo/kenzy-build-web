"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants";
import { isVaultUnlocked } from "@/lib/vault";

type VaultGuardProps = {
  children: React.ReactNode;
};

// Renders its children only after the vault was unlocked in this session;
// otherwise sends the visitor back to the login screen.
// The check needs sessionStorage, so it runs after mount and shows nothing until then.
export default function VaultGuard({ children }: VaultGuardProps) {
  const router = useRouter();
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (isVaultUnlocked()) {
      // Syncing from sessionStorage, which is only readable in the browser.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUnlocked(true);
    } else {
      router.replace(ROUTES.login);
    }
  }, [router]);

  return unlocked ? children : null;
}
