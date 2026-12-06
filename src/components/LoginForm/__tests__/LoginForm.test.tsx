import { renderWithTheme, screen, userEvent } from "@/test/render";
import { LOGIN_TEXT, VAULT_PASSWORD } from "@/constants";
import LoginForm from "..";

const input = () => screen.getByLabelText(LOGIN_TEXT.passwordLabel);
const submit = () => userEvent.click(screen.getByRole("button", { name: LOGIN_TEXT.submit }));

describe("LoginForm", () => {
  it("shows the empty error, focuses the input and does not unlock", async () => {
    const onUnlock = jest.fn();
    renderWithTheme(<LoginForm onUnlock={onUnlock} />);

    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(LOGIN_TEXT.errors.empty);
    expect(input()).toHaveFocus();
    expect(onUnlock).not.toHaveBeenCalled();
  });

  it("shows the incorrect error for a wrong password", async () => {
    const onUnlock = jest.fn();
    renderWithTheme(<LoginForm onUnlock={onUnlock} />);

    await userEvent.type(input(), "wrong");
    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(LOGIN_TEXT.errors.incorrect);
    expect(onUnlock).not.toHaveBeenCalled();
  });

  it("clears the error as soon as the user types again", async () => {
    renderWithTheme(<LoginForm onUnlock={jest.fn()} />);

    await submit();
    await userEvent.type(input(), "a");

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("clears and re-hides the password after a successful unlock", async () => {
    renderWithTheme(<LoginForm onUnlock={jest.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: LOGIN_TEXT.showPassword }));
    await userEvent.type(input(), VAULT_PASSWORD);
    await submit();

    expect(input()).toHaveValue("");
    expect(input()).toHaveAttribute("type", "password");
  });

  it("unlocks with the correct password, also via the Enter key", async () => {
    const onUnlock = jest.fn();
    renderWithTheme(<LoginForm onUnlock={onUnlock} />);

    await userEvent.type(input(), `${VAULT_PASSWORD}{Enter}`);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
