# Kenzy Build

A collection of games I design myself, playable in the browser. The app is built for **phones only**.

The game vault is locked behind a password screen. The check runs entirely in the browser (there is no backend), so it keeps casual visitors out but is not real security.

## Games

| Game | Status | Audience |
| --- | --- | --- |
| Werewolf | In progress | Game master |

More games will be added later. For now, all work goes into **Werewolf**.

## Werewolf

Werewolf is a social deduction party game. Players secretly get roles, and the village tries to find the werewolves before they are outnumbered.

This version is a tool **for the game master only**, the person who runs the game. Players do not use the app; the game master uses it to keep track of everything while running a session at the table.

Planned features (scope still being decided):

- **Game setup**: choose the number of players and the roles in play.
- **Role assignment**: record which player holds which role.
- **Night guide**: step through the roles that wake up each night, in order.
- **Player tracker**: see who is alive or dead, and each player's role and status.
- **Day phase**: discussion timer and vote tracking.
- **Game log**: a record of what happened each night and day.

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
      __tests__/      # Unit tests (<Name>.test.tsx)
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
- **Unit tests**: every component has a `__tests__` folder with its tests, e.g. `ui/Text/__tests__/Text.test.tsx`.

`npm run lint` checks these rules, so run it and `npm test` before committing.

## Roadmap

- [x] Project setup (Next.js, styled-components, Jest, lint rules)
- [ ] Werewolf: game setup and role assignment
- [ ] Werewolf: night guide
- [ ] Werewolf: player tracker
- [ ] Werewolf: day phase (timer and votes)
- [ ] Werewolf: game log
- [ ] More games (to be decided)
