import { useId, useState, type Ref } from "react";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { LOGIN_TEXT } from "@/constants";
import { Field, Input, InputWrap, Label, LeadingIcon, ToggleButton } from "./styles";

type PasswordFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  inputRef?: Ref<HTMLInputElement>;
};

// Password input with a show/hide toggle, a hint and an inline error.
export default function PasswordField({ value, onChange, error, inputRef }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <Field>
      <Label htmlFor={id}>{LOGIN_TEXT.passwordLabel}</Label>
      <InputWrap>
        <LeadingIcon>
          <Icon name="lock" />
        </LeadingIcon>
        <Input
          ref={inputRef}
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          placeholder={LOGIN_TEXT.passwordPlaceholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          aria-invalid={error ? true : undefined}
          // Browser password managers tag inputs with their own attributes before React loads.
          suppressHydrationWarning
        />
        <ToggleButton
          type="button"
          aria-label={visible ? LOGIN_TEXT.hidePassword : LOGIN_TEXT.showPassword}
          onClick={() => setVisible((current) => !current)}
        >
          <Icon name={visible ? "visibilityOff" : "visibility"} />
        </ToggleButton>
      </InputWrap>
      <Text id={hintId} $tone="onSurfaceVariant">
        {LOGIN_TEXT.passwordHint}
      </Text>
      {error && (
        <Text id={errorId} role="alert" $tone="error">
          {error}
        </Text>
      )}
    </Field>
  );
}
