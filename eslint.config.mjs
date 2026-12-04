import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Native HTML tags that must not be used directly in components — wrap them in styled-components instead.
const PRIMITIVE_TAGS = [
  "a", "article", "aside", "b", "blockquote", "br", "button", "caption", "code",
  "dd", "details", "dialog", "div", "dl", "dt", "em", "fieldset", "figcaption",
  "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr",
  "i", "iframe", "img", "input", "label", "legend", "li", "main", "nav", "ol",
  "option", "p", "pre", "section", "select", "small", "span", "strong", "summary",
  "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "tr", "u", "ul",
  "video", "audio", "canvas", "svg",
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      // No hardcoded text in JSX — put strings in src/constants.
      "react/jsx-no-literals": ["error", { noStrings: true, ignoreProps: true }],
      // No primitive HTML tags in JSX — use styled-components.
      "react/forbid-elements": [
        "error",
        {
          forbid: PRIMITIVE_TAGS.map((element) => ({
            element,
            message: `Do not use <${element}> directly. Create a styled-component in styles.ts.`,
          })),
        },
      ],
      // Tailwind is not used in this project.
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["tailwindcss", "tailwindcss/*", "@tailwindcss/*"], message: "This project does not use Tailwind." }] },
      ],
    },
  },
  {
    // Root layout must render <html>/<body> (Next.js requirement).
    files: ["src/app/layout.tsx"],
    rules: { "react/forbid-elements": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
