import { DM_Sans, Fira_Code, Syne } from "next/font/google";

// Each font is loaded only at the weight the typography scale uses.

// SM: Fira Code 500
export const firaCode = Fira_Code({
  variable: "--font-fira-code",
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

// MD: DM Sans 400
export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// LG: Syne 800
export const syne = Syne({
  variable: "--font-syne",
  weight: "800",
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = [firaCode.variable, dmSans.variable, syne.variable].join(" ");
