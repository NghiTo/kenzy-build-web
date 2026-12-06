import { Be_Vietnam_Pro, Fraunces, JetBrains_Mono } from "next/font/google";

// Each font is loaded only at the weight the typography scale uses.
// All three support Vietnamese, ready for a future VI translation.

// SM: JetBrains Mono 600
export const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: "600",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

// MD: Be Vietnam Pro 400
export const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  weight: "400",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

// LG: Fraunces 700
export const fraunces = Fraunces({
  variable: "--font-fraunces",
  weight: "700",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const fontVariables = [jetBrainsMono.variable, beVietnamPro.variable, fraunces.variable].join(" ");
