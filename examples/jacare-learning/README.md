# Jacaré Learning

[![demo](https://img.shields.io/badge/demo-live-78c018.svg)](https://jacarejs.github.io/core/learning/)
[![Pages](https://github.com/jacarejs/core/actions/workflows/pages.yml/badge.svg)](https://github.com/jacarejs/core/actions/workflows/pages.yml)
[![CI](https://github.com/jacarejs/core/actions/workflows/ci.yml/badge.svg)](https://github.com/jacarejs/core/actions/workflows/ci.yml)
[![core](https://img.shields.io/npm/v/@jacare/core.svg?label=%40jacare%2Fcore&color=189030)](https://www.npmjs.com/package/@jacare/core)
[![license](https://img.shields.io/github/license/jacarejs/core.svg?color=189030)](https://github.com/jacarejs/core/blob/main/LICENSE)

Duolingo-style **complete** path teaching Jacaré — mirrors the **Lab** lesson map, with XP, unlocks, and UI in **en / pt-BR / es**.

Live demo: [jacarejs.github.io/core/learning](https://jacarejs.github.io/core/learning/)

Also see: [Lab (API tutorial)](https://jacarejs.github.io/core/lab/) · [Studio](https://jacarejs.github.io/core/studio/) · [Todo](https://jacarejs.github.io/core/todo/)

## Run

From the monorepo root:

```bash
yarn learning:dev
# → http://localhost:3010
```

Build:

```bash
yarn learning:build
```

For GitHub Pages (subpath `/core/learning/`):

```bash
JACARE_BASE=/core/learning/ yarn learning:build
```

## Coverage (vs Lab)

| Learning unit | Lab routes |
|---------------|------------|
| Start | `/quick-start` · `/module` · `/language` · `/typescript` |
| Reactivity | `/reactivity` |
| Pulse Mesh | `/bag` |
| Templates & bindings | `/templates` · `/bindings` · `/events` · `/binding-ir` |
| Control flow | `/if` · `/case` · `/for` |
| Components | `/components` · `/css` |
| Navigation | `/nav` |
| Forms | `/forms` |
| Advanced | `/lifecycle` · `/why` · `/debug` · `/ssr` · `/island` · `/tooling` · `/helpers` · `/i18n` · `/ui` · `/cookbook` · `/playground` |

Home shows live counts: **units · lessons · questions · XP**.

## Stack

- `@jacare/core` only (+ CLI / vite-plugin / devtools in DEV)
- Curriculum: `src/curriculum/` (trilingual `L()` strings + quizzes)
- Progress bag `learning` → `localStorage` key `jacare-learning:v2`

## Extend

1. Add a lesson object to the right `unit-*.js`.
2. Point `lab:` at the matching Lab path.
3. Keep 3 questions × EN/PT/ES via `L()` / `q()`.
