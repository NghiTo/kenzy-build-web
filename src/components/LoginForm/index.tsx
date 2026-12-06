import { useRef, useState, type FormEvent } from "react";
import PasswordField from "@/components/PasswordField";
import Icon from "@/components/ui/Icon";
import { LOGIN_TEXT } from "@/constants";
import { checkVaultPassword, type PasswordError } from "@/lib/vault";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Form } from "./styles";

type LoginFormProps = {
  onUnlock: () => void;
};

export default function LoginForm({ onUnlock }: LoginFormProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<PasswordError | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (value: string) => {
    setPassword(value);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = checkVaultPassword(password);
    if (result) {
      setError(result);
      inputRef.current?.focus();
      return;
    }
    onUnlock();
  };

  return (
    <Form noValidate onSubmit={handleSubmit}>
      <PasswordField
        value={password}
        onChange={handleChange}
        error={error ? LOGIN_TEXT.errors[error] : null}
        inputRef={inputRef}
      />
      <PrimaryButton type="submit">
        {LOGIN_TEXT.submit}
        <Icon name="arrowForward" />
      </PrimaryButton>
    </Form>
  );
}
