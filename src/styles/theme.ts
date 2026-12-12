// Every px value must be a multiple of 8 (see CLAUDE.md > 8px grid).
const GRID = 8;

export const theme = {
  colors: {
    primary: "#7D1017",
    onPrimary: "#FFFFFF",
    primaryContainer: "#9E2A2B",
    focusRing: "rgba(125, 16, 23, 0.2)",
    error: "#BA1A1A",
    errorContainer: "#FFDAD6",
    onErrorContainer: "#93000A",
    surface: "#FAF6F0",
    surfaceContainerLowest: "#FFFFFF",
    surfaceContainerLow: "#F4EFE6",
    surfaceContainer: "#EDE6DA",
    surfaceContainerHigh: "#E5DDD0",
    secondaryContainer: "#FFDCBA",
    onSecondaryContainer: "#4D2600",
    tertiary: "#00464C",
    tertiaryContainer: "#CBF9FF",
    onTertiaryContainer: "#00363B",
    onSurface: "#251918",
    onSurfaceVariant: "#58413F",
    outline: "#8B716F",
    outlineVariant: "#DFD6C7",
    // Dims the page behind dialogs.
    scrim: "rgba(37, 25, 24, 0.4)",
  },
  fonts: {
    mono: "var(--font-jetbrains-mono), ui-monospace, monospace",
    sans: "var(--font-be-vietnam-pro), Arial, Helvetica, sans-serif",
    display: "var(--font-fraunces), Georgia, serif",
  },
  fontWeights: {
    regular: 400,
    semiBold: 600,
    bold: 700,
  },
  fontSizes: {
    sm: "8px",
    md: "16px",
    lg: "24px",
  },
  lineHeights: {
    sm: "16px",
    md: "24px",
    lg: "32px",
  },
  radii: {
    sm: "8px",
    md: "16px",
    lg: "24px",
    pill: "1000px",
  },
  borderWidths: {
    thin: "1px",
    thick: "2px",
  },
  shadows: {
    sm: "0 0 8px rgba(37, 25, 24, 0.08)",
    md: "0 8px 24px rgba(37, 25, 24, 0.08)",
    // Casts upward, for panels pinned to the bottom of the screen.
    dock: "0 -8px 24px rgba(37, 25, 24, 0.08)",
  },
  sizes: {
    // Mobile-only app: every screen is a single phone-width column.
    screen: "392px",
    control: "48px",
    iconButton: "40px",
    iconTile: "48px",
    chip: "24px",
  },
  // One-off sizes approved outside the 8px grid and the 3-size type scale.
  exceptions: {
    badgeFontSize: "12px", // px-exception: owner-approved size for small badges (game status, deck summary)
  },
  transitions: {
    stateChange: "100ms ease-out",
  },
  // space(1) = "8px", space(3) = "24px". Fractions are rounded to stay on the grid.
  space: (multiplier: number) => `${Math.round(multiplier) * GRID}px`,
} as const;

export type AppTheme = typeof theme;
export type TextSize = keyof AppTheme["fontSizes"];
export type ColorToken = keyof AppTheme["colors"];
