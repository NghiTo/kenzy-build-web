import { VAULT_PASSWORD } from "@/constants";
import { checkVaultPassword, isVaultUnlocked, lockVault, unlockVault } from "../vault";

describe("checkVaultPassword", () => {
  it.each(["", "   "])("rejects an empty password (%j)", (value) => {
    expect(checkVaultPassword(value)).toBe("empty");
  });

  it("rejects a wrong password", () => {
    expect(checkVaultPassword(`${VAULT_PASSWORD}x`)).toBe("incorrect");
  });

  it("is case-sensitive", () => {
    expect(checkVaultPassword(VAULT_PASSWORD.toUpperCase())).toBe("incorrect");
  });

  it("accepts the vault password", () => {
    expect(checkVaultPassword(VAULT_PASSWORD)).toBeNull();
  });
});

describe("unlockVault / isVaultUnlocked", () => {
  beforeEach(() => sessionStorage.clear());

  it("starts locked and stays unlocked after unlockVault", () => {
    expect(isVaultUnlocked()).toBe(false);

    unlockVault();

    expect(isVaultUnlocked()).toBe(true);
  });
});

describe("lockVault", () => {
  it("locks an unlocked vault again", () => {
    unlockVault();

    lockVault();

    expect(isVaultUnlocked()).toBe(false);
  });
});
