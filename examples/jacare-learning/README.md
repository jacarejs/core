# Jacaré Learning

Duolingo-style **complete** path teaching Jacaré — mirrors the **Lab** lesson map, with XP, unlocks, and UI in **en / pt-BR / es**.

## Run

```bash
yarn learning:dev
# → http://localhost:3010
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
