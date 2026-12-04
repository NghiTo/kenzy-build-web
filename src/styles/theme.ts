export const theme = {
  colors: {
    background: "#ffffff",
    foreground: "#171717",
    muted: "#52525b",
    border: "rgba(0, 0, 0, 0.08)",
  },
  fonts: {
    mono: "var(--font-fira-code), ui-monospace, monospace",
    sans: "var(--font-dm-sans), Arial, Helvetica, sans-serif",
    display: "var(--font-syne), Arial, Helvetica, sans-serif",
  },
  fontWeights: {
    regular: 400,
    medium: 500,
    extraBold: 800,
  },
  fontSizes: {
    sm: "14px",
    md: "16px",
    lg: "32px",
  },
  lineHeights: {
    sm: 1.5,
    md: 1.6,
    lg: 1.2,
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
  },
} as const;

export type AppTheme = typeof theme;
export type TextSize = keyof AppTheme["fontSizes"];
