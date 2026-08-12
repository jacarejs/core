# Jacaré Icons

Interactive **swfont** icon gallery built with [Jacaré](https://github.com/jacarejs/core) — search with fine-grained reactivity (no Virtual DOM re-render of the whole page).

| | |
|---|---|
| **Live** | [jacarejs.github.io/core/icons](https://jacarejs.github.io/core/icons/) |
| **Local** | `yarn icons:dev` → http://localhost:3010 |
| **Font source** | [heberalmeida/gulp-icon-font](https://github.com/heberalmeida/gulp-icon-font) |

## Scripts

```bash
yarn icons:dev
yarn icons:build
```

## Notes

- Icon CSS/font assets live in `public/icons/` (generated from gulp-icon-font).
- `SwIcon.jcr` is a tiny contract-based wrapper around `swicon-*` classes.
- Pair with SVG sprite at `/icons/swfont.sprite.svg` when you prefer `<use>`.
