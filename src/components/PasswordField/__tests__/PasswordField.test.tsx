import { useState } from "react";
import { renderWithTheme, screen, userEvent } from "@/test/render";
import { LOGIN_TEXT } from "@/constants";
import PasswordField from "..";

const ERROR = LOGIN_TEXT.errors.empty;

function ControlledField({ error }: { error?: string | null }) {
  const [value, setValue] = useState("");
  return <PasswordField value={value} onChange={setValue} error={error} />;
}

const input = () => screen.getByLabelText(LOGIN_TEXT.passwordLabel);

describe("PasswordField", () => {
  it("renders a labelled, hidden password input with a hint", () => {
    renderWithTheme(<ControlledField />);

    expect(input()).toHaveAttribute("type", "password");
    expect(input()).toHaveAttribute("placeholder", LOGIN_TEXT.passwordPlaceholder);
    expect(input()).toHaveAccessibleDescription(LOGIN_TEXT.passwordHint);
    expect(input()).not.toHaveAttribute("aria-invalid");
  });

  it("reports typed text through onChange", async () => {
    renderWithTheme(<ControlledField />);

    await userEvent.type(input(), "secret");

    expect(input()).toHaveValue("secret");
  });

  it("shows and hides the password", async () => {
    renderWithTheme(<ControlledField />);

    await userEvent.click(screen.getByRole("button", { name: LOGIN_TEXT.showPassword }));
    expect(input()).toHaveAttribute("type", "text");

    await userEvent.click(screen.getByRole("button", { name: LOGIN_TEXT.hidePassword }));
    expect(input()).toHaveAttribute("type", "password");
  });

  it("announces an error and links it to the input", () => {
    renderWithTheme(<ControlledField error={ERROR} />);

    expect(screen.getByRole("alert")).toHaveTextContent(ERROR);
    expect(input()).toHaveAttribute("aria-invalid", "true");
    expect(input()).toHaveAccessibleDescription(`${LOGIN_TEXT.passwordHint} ${ERROR}`);
  });
});
