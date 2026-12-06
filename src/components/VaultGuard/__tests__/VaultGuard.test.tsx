import { renderWithTheme, screen } from "@/test/render";
import { ROUTES } from "@/constants";
import { lockVault, unlockVault } from "@/lib/vault";
import VaultGuard from "..";

const replace = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

const CONTENT = "Secret content";

describe("VaultGuard", () => {
  afterEach(() => lockVault());

  it("shows its children when the vault is unlocked", async () => {
    unlockVault();
    renderWithTheme(<VaultGuard>{CONTENT}</VaultGuard>);

    expect(await screen.findByText(CONTENT)).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("hides its children and redirects to login when locked", () => {
    renderWithTheme(<VaultGuard>{CONTENT}</VaultGuard>);

    expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith(ROUTES.login);
  });
});
