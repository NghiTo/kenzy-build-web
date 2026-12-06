# Kenzy Build

A multi-game companion website, in the spirit of stats and build sites such as op.gg. The goal is to help players find strong builds and useful game data for the games they play.

## Supported Games

| Game | Status | Focus |
| --- | --- | --- |
| Deadlock | In progress | Hero item builds |
| Valorant | Planned | TBD |
| League of Legends | Planned | TBD |
| Counter-Strike 2 | Planned | TBD |

The project is new, so work starts with **Deadlock**. The other games will be added one at a time once the Deadlock section is stable.

## Deadlock

The Deadlock section focuses on **item builds for heroes**.

Planned features:

- **Hero list**: browse all heroes, with search and filtering.
- **Hero page**: hero overview, abilities and recommended builds.
- **Item builds**: item choices grouped by game phase (early, mid, late), covering Weapon, Vitality and Spirit items.
- **Item database**: every shop item with its category, tier, cost and effects.

Where the data comes from, and how often it is refreshed, is still to be decided.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [styled-components 6](https://styled-components.com) for styling. Tailwind CSS is not used.
- ESLint, configured to enforce the project conventions below.
- [Jest](https://jestjs.io) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro) for unit tests.

## Getting Started

Requirements: Node.js 20 or newer, and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint and the project convention checks |
| `npm test` | Run unit tests once |
| `npm run test:watch` | Run unit tests in watch mode |

## Project Structure

```
src/
  app/            # Routes (App Router)
  components/     # UI components, one folder per component
    <Name>/
      index.tsx       # Markup: styled-components + text from constants
      index.test.tsx  # Unit test
      styles.ts       # styled-components for this component
    ui/           # Shared building blocks (e.g. Text)
  constants/      # All UI text, labels, URLs and metadata
  lib/            # Shared utilities (e.g. styled-components SSR registry)
  styles/         # Theme, fonts, typography, global styles and providers
  test/           # Test helpers (renderWithTheme)
scripts/          # Convention checks run by `npm run lint`
```

## Conventions

The full rules are in [CLAUDE.md](CLAUDE.md). In short:

- **English only**: code, comments, UI text, commit messages and docs are all written in English.
- **styled-components only**: no Tailwind CSS.
- **No primitive HTML tags in components**: don't write `<div>`, `<p>`, `<a>` and so on directly in JSX. Wrap each one in a styled-component and use that instead. The only exception is `<html>` and `<body>` in the root layout.
- **No hardcoded text**: all strings live in `src/constants/` and are imported from `@/constants`.
- **8px grid**: every `px` value is a multiple of 8. Border widths of 1px and 2px are the only exception.
- **Unit tests**: every component has an `index.test.tsx` next to its `index.tsx`.

`npm run lint` checks these rules, so run it and `npm test` before committing.

## Roadmap

- [x] Project setup (Next.js, styled-components, lint rules)
- [ ] Deadlock: hero list
- [ ] Deadlock: item database
- [ ] Deadlock: hero item builds
- [ ] Valorant
- [ ] League of Legends
- [ ] Counter-Strike 2

## Disclaimer

Kenzy Build is a fan-made project. It is not affiliated with or endorsed by Valve, Riot Games or OP.GG. All game names, assets and trademarks belong to their respective owners.
