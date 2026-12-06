import { VAULT_PASSWORD, VAULT_STORAGE_KEY } from "@/constants/vault";

export type PasswordError = "empty" | "incorrect";

// Returns why the password is rejected, or null when it unlocks the vault.
export function checkVaultPassword(value: string): PasswordError | null {
  if (!value.trim()) return "empty";
  return value === VAULT_PASSWORD ? null : "incorrect";
}

// Remembers the unlock for this browser tab session.
export function unlockVault() {
  try {
    sessionStorage.setItem(VAULT_STORAGE_KEY, "true");
  } catch {
    // Storage can be unavailable (e.g. private mode); the unlock still applies to this page.
  }
}

export function isVaultUnlocked() {
  try {
    return sessionStorage.getItem(VAULT_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

// Forgets the unlock, so the next visit asks for the password again.
export function lockVault() {
  try {
    sessionStorage.removeItem(VAULT_STORAGE_KEY);
  } catch {
    // Nothing stored if storage is unavailable.
  }
}
