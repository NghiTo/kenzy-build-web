@AGENTS.md

# Project Rules

## Language
- **Everything in the project is written in English**: code, identifiers, comments, UI text in `src/constants/`, commit messages, docs, lint messages.

## Styling
- **Do not use Tailwind CSS.** Do not reinstall `tailwindcss` or use utility-class `className`s.
- **Use styled-components** for all styling. Theme: `src/styles/theme.ts`, global styles: `src/styles/GlobalStyle.ts`, SSR registry: `src/lib/registry.tsx`.

## Mobile only
- **The app targets phones only.** Do not build tablet or desktop layouts, and do not add breakpoints.
- Every page renders inside `<Screen>` from `@/components/ui/Screen`: one column, max width `theme.sizes.screen` (392px), centered on wider windows.
- Every page except the login screen is wrapped in `<VaultGuard>` (`@/components/VaultGuard`), which sends visitors back to login until the vault is unlocked.
- Text shared by every screen (e.g. the language toggle) lives in `src/constants/common.ts`.
- Touch targets are at least `theme.sizes.iconButton` (40px); main controls use `theme.sizes.control` (48px).

## 8px grid
- **Every `px` value must be a multiple of 8** (8, 16, 24, 32, ...). This covers spacing, sizes, radii, font sizes, line heights, breakpoints, etc.
- Prefer theme tokens over raw values: `theme.space(n)` returns `n * 8px` (e.g. `theme.space(3)` → `24px`), plus `theme.radii`, `theme.fontSizes`, `theme.lineHeights`.
- Only exception: border/outline widths of `1px` or `2px`; use `theme.borderWidths.thin` / `thick`.
- Fully rounded (pill) corners use `theme.radii.pill` (`1000px`).
- Do not dodge the rule with other units (`rem`, `em`) for fixed sizes.
- Approved exceptions live in `theme.exceptions`, each marked with a `// px-exception:` comment that `check-px.mjs` skips. Only the project owner can approve one. Current: `badgeFontSize` (12px) for small badges: the game status badges ("Ready", "Coming soon") and the Werewolf deck summary chips ("3 Wolves", "9 Villagers").

## Typography
- Only three text sizes exist; never set `font-family`/`font-size`/`font-weight` by hand:
  - `sm`: JetBrains Mono 600, 8px / 16px line height (`theme.fonts.mono`), for small chips and badges
  - `md`: Be Vietnam Pro 400, 16px / 24px (`theme.fonts.sans`), the default body text
  - `lg`: Fraunces 700, 24px / 32px (`theme.fonts.display`), for headings
- Fonts are loaded in `src/styles/fonts.ts` with the `vietnamese` subset; tokens live in `src/styles/theme.ts`.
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
src/components/[<game>/]<ComponentName>/
  index.tsx       # JSX only, using styled-components + text from constants
  __tests__/
    <ComponentName>.test.tsx  # Unit test (required)
  styles.ts       # styled-components ("use client" at the top of the file)
```
- Where a component goes:
  - `src/components/<game>/` (e.g. `werewolf/`) for anything only one game uses. Inside a game folder, drop the game prefix from names (`werewolf/SetupScreen`, not `werewolf/WerewolfSetupScreen`).
  - `src/components/ui/` for generic building blocks with no game or page knowledge.
  - `src/components/` top level for app-wide pieces (login, game menu, `VaultGuard`, `PageHeader`, `LanguageToggle`).
- Files that define styled-components must start with `"use client"` (styled-components runs on the client only).
- Reuse the shared building blocks in `src/components/ui/` (`Text`, `Icon`, `Screen`, `PrimaryButton`, `IconButton`, `ChoiceChip`, `Badge`, `Field`, `BottomDock`, `CollapsibleSection`, `Modal`, `ConfirmDialog`, `StepHeading`, `CheckboxField`) before writing new styles; put new reusable pieces there. Pages with a `<BottomDock>` render in `<Screen $docked>` so the dock does not cover their last content.
- Shared types live in `src/types/`; pure logic in `src/lib/` with tests in `src/lib/__tests__/`.
- Grid columns use `minmax(0, 1fr)`, not `1fr`, so wide content (inputs, long words) cannot push the layout off-screen.
- `cacheComponents` is on, so Next.js keeps a page's state (including form inputs) alive when navigating away and back. Reset sensitive or one-off state (passwords, submitted forms) before navigating; see `node_modules/next/dist/docs/app/guides/preserving-ui-state.md`.
- Browsers (e.g. Chrome on iOS) inject their own attributes into `<html>`, `<form>` and `<input>` before React loads, which causes hydration warnings. Put `suppressHydrationWarning` on every `<form>` and text/password `<input>` styled-component; `<html>` already has it in the root layout.

## Unit tests
- **Every component must have a unit test** in a `__tests__` folder inside the component folder: `src/components/<Name>/__tests__/<Name>.test.tsx`. Import the component with `from ".."`.
- Test files must only live in `__tests__` folders, never next to source files.
- Stack: Jest 30 (via `next/jest`) + React Testing Library + jest-dom, in jsdom (`jest.config.ts`, `jest.setup.ts`). `describe`/`it`/`expect`/`jest` are globals; do not import them.
- Always render with `renderWithTheme` from `@/test/render` (wraps the styled-components `ThemeProvider`). Import `screen`, `userEvent`, etc. from the same module.
- Assert against constants (`HOME_TEXT.title`), never retype UI strings in tests.
- Query by role/label first (`getByRole`, `getByLabelText`), `getByText` second; avoid test IDs unless nothing else works.
- Cover: what renders, each prop/variant, and user interactions (with `userEvent`).
- Async Server Components cannot be unit tested with Jest; cover them with E2E tests instead.
- `npm test` runs once, `npm run test:watch` watches.

## Checks
- `npm run lint` enforces these rules: ESLint (`react/jsx-no-literals`, `react/forbid-elements`, Tailwind imports banned) plus `scripts/check-px.mjs` (8px grid) and `scripts/check-component-tests.mjs` (every component has a test in `__tests__`, no tests outside `__tests__`). Run `npm run lint` and `npm test` before committing.
