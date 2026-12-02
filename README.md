# Music Toolbox

A small, self-contained music practice toolbox built with Vite + React. It runs
entirely in the browser — no backend, authentication, or database required.

## Tools

- **Pitch Echo** — real-time pitch detection from your microphone with a live
  piano/roll visualization.
- **Pitch Practice** — ear training: listen to a note and identify it, with an
  accuracy score.
- **Recorder Fingering** — look up recorder fingering charts by key and solfège.
- **Tin Whistle Fingering** — D tin whistle fingering (including the third
  octave) with sequence playback.

## Quickstart

```bash
bun install
bun run dev
```

Open <http://localhost:43232>.

## Build

```bash
bun run typecheck
bun run build
```

The production bundle is written to `dist/`. It is a fully static SPA, so you
can serve `dist/` from any static host or CDN.

Preview the production build locally:

```bash
bun run preview
```

## Tech stack

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/)
- [TanStack Router](https://tanstack.com/router) (client-side routing)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [Zustand](https://zustand.docs.pmnd.rs/) for local state
- [pitchy](https://github.com/alexanderwallin/pitchy) for pitch detection
- [sonner](https://sonner.emilkowal.ski/) for toasts
- Vendored design-system primitives (Radix UI + CVA) under `packages/design-system`
- Vendored i18n and shared build config under `packages/i18n` and `packages/config`

Localized to English (`en-US`) and Simplified Chinese (`zh-CN`).

## License

[MIT](./LICENSE) © 2026 GoddoNebianU
