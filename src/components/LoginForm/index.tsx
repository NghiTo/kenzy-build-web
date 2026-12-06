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
  // Bumped after a successful unlock to remount the field (back to hidden, empty).
  const [fieldKey, setFieldKey] = useState(0);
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
    // With cacheComponents, Next.js keeps this page's state alive while hidden,
    // so clear the password before leaving or it is still there after locking.
    setPassword("");
    setFieldKey((key) => key + 1);
    onUnlock();
  };

  return (
    // suppressHydrationWarning: browser password managers (e.g. Chrome on iOS) tag forms with their own attributes.
    <Form noValidate onSubmit={handleSubmit} suppressHydrationWarning>
      <PasswordField
        key={fieldKey}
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
