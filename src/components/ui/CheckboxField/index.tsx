import { Checkbox, Row } from "./styles";

type CheckboxFieldProps = {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
};

// Full-width row with a label and a checkbox, styled like the other fields.
export default function CheckboxField({ label, checked, disabled = false, onChange }: CheckboxFieldProps) {
  return (
    <Row>
      {label}
      <Checkbox
        type="checkbox"
        disabled={disabled}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </Row>
  );
}
