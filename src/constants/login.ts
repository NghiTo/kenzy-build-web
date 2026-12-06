export const LOGIN_TEXT = {
  pageTitle: "Game Vault Login — Host",
  brand: "Private Vault",
  privateBadge: "Private",
  languageLabel: "Language",
  languages: [
    { code: "vi", label: "VI" },
    { code: "en", label: "EN" },
  ],
  activeLanguage: "en",
  heading: "Welcome, Host",
  subtitle: "Enter your personal password to unlock your private game vault and pick tonight’s game.",
  passwordLabel: "Vault password",
  passwordPlaceholder: "Enter your password",
  passwordHint: "Private password lock, only opens on your device",
  showPassword: "Show password",
  hidePassword: "Hide password",
  errors: {
    empty: "Please enter your password to unlock the game vault.",
    incorrect: "Incorrect password. Please try again.",
  },
  submit: "Unlock game vault",
  footer: "Mobile edition · Personal game vault",
} as const;
