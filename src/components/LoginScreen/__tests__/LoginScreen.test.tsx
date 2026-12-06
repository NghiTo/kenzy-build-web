import { renderWithTheme, screen, userEvent } from "@/test/render";
import { LOGIN_TEXT, ROUTES, VAULT_PASSWORD } from "@/constants";
import { isVaultUnlocked } from "@/lib/vault";
import LoginScreen from "..";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("LoginScreen", () => {
  beforeEach(() => sessionStorage.clear());

  it("renders the header, welcome text, form and footer", () => {
    renderWithTheme(<LoginScreen />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: LOGIN_TEXT.heading })).toBeInTheDocument();
    expect(screen.getByText(LOGIN_TEXT.subtitle)).toBeInTheDocument();
    expect(screen.getByLabelText(LOGIN_TEXT.passwordLabel)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent(LOGIN_TEXT.footer);
  });

  it("unlocks the vault and goes to the game list with the correct password", async () => {
    renderWithTheme(<LoginScreen />);

    await userEvent.type(screen.getByLabelText(LOGIN_TEXT.passwordLabel), VAULT_PASSWORD);
    await userEvent.click(screen.getByRole("button", { name: LOGIN_TEXT.submit }));

    expect(isVaultUnlocked()).toBe(true);
    expect(push).toHaveBeenCalledWith(ROUTES.games);
  });

  it("stays on the page with a wrong password", async () => {
    renderWithTheme(<LoginScreen />);

    await userEvent.type(screen.getByLabelText(LOGIN_TEXT.passwordLabel), "nope{Enter}");

    expect(isVaultUnlocked()).toBe(false);
    expect(push).not.toHaveBeenCalled();
  });
});
