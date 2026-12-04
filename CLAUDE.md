@AGENTS.md

# Project Rules

## Language
- **Everything in the project is written in English**: code, identifiers, comments, UI text in `src/constants/`, commit messages, docs, lint messages.

## Styling
- **Do not use Tailwind CSS.** Do not reinstall `tailwindcss` or use utility-class `className`s.
- **Use styled-components** for all styling. Theme: `src/styles/theme.ts`, global styles: `src/styles/GlobalStyle.ts`, SSR registry: `src/lib/registry.tsx`.

## Typography
- Only three text sizes exist; never set `font-family`/`font-size`/`font-weight` by hand:
  - `sm`: Fira Code 500 (`theme.fonts.mono`)
  - `md`: DM Sans 400 (`theme.fonts.sans`), the default body text
  - `lg`: Syne 800 (`theme.fonts.display`)
- Fonts are loaded in `src/styles/fonts.ts`; tokens live in `src/styles/theme.ts`.
- For plain text use `<Text $size="sm|md|lg" as="h1|span|...">` from `@/components/ui/Text`.
- To give another styled-component a text style, use the presets in `src/styles/typography.ts`: `${typography.sm}`.

## No primitive HTML tags in components
- Never write `<div>`, `<p>`, `<h1>`, `<a>`, `<button>`, `<span>`, etc. directly in JSX.
- Always create a styled-component (`styled.div`, `styled.p`, ...) and use that instead.
- Only exception: `<html>`/`<body>` in `src/app/layout.tsx` (required by Next.js).
- Next.js components such as `next/image` and `next/link` may be used; wrap them with `styled(Image)` / `styled(Link)` when they need styling.

## No hardcoded text in components
- All displayed text, labels, URLs, metadata, etc. live in `src/constants/`.
- One file per page/feature (e.g. `src/constants/home.ts`), re-exported from `src/constants/index.ts`.
- Use `as const` for constant objects. Import from `@/constants`.

## Component structure
```
src/components/<ComponentName>/
  index.tsx   # JSX only, using styled-components + text from constants
  styles.ts   # styled-components ("use client" at the top of the file)
```
- Files that define styled-components must start with `"use client"` (styled-components runs on the client only).

## Checks
- ESLint enforces these rules (`react/jsx-no-literals`, `react/forbid-elements`, Tailwind imports banned). Run `npm run lint` before committing.
