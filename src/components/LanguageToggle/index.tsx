import { COMMON_TEXT } from "@/constants";
import { Group, Option } from "./styles";

// Visual only for now: switching languages is not implemented yet,
// so the buttons do nothing and the UI stays in English.
export default function LanguageToggle() {
  return (
    <Group role="group" aria-label={COMMON_TEXT.languageLabel}>
      {COMMON_TEXT.languages.map((language) => {
        const active = language.code === COMMON_TEXT.activeLanguage;
        return (
          <Option key={language.code} type="button" aria-pressed={active} $active={active}>
            {language.label}
          </Option>
        );
      })}
    </Group>
  );
}
