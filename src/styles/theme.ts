// Every px value must be a multiple of 8 (see CLAUDE.md > 8px grid).
const GRID = 8;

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
    sm: "16px",
    md: "24px",
    lg: "40px",
  },
  lineHeights: {
    sm: "24px",
    md: "32px",
    lg: "48px",
  },
  radii: {
    sm: "8px",
    md: "16px",
    pill: "1000px",
  },
  borderWidths: {
    thin: "1px",
    thick: "2px",
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
  },
  // space(1) = "8px", space(3) = "24px", space(0.5) is not allowed.
  space: (multiplier: number) => `${Math.round(multiplier) * GRID}px`,
} as const;

export type AppTheme = typeof theme;
export type TextSize = keyof AppTheme["fontSizes"];
