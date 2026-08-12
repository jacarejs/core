# vite-nav

Multi-page Jacaré starter: layout shell, lazy screens, route titles, and `createRoute`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
npx jacare bake   # HTML por URL (SEO) → dist-bake/
```

## Layout

```
src/
  shell.jcr          layout + jacare-frame + jacare-go links
  nav.js             createNav({ screens: { use, title } }) + createRoute
  boot.js            import './app.css' + nav.attach(#app)
  app.css            global styles
  pages/
    home.jcr         lazy
    about.jcr        lazy
    not-found.jcr    missing
```

## Canonical nav pattern

```js
export const nav = createNav({
  layout: Shell,
  screens: {
    '/': { use: lazy(() => import('./pages/home.jcr')), title: 'Home · Jacaré' },
    '/about': { use: lazy(() => import('./pages/about.jcr')), title: 'About · Jacaré' },
  },
  missing: NotFound,
})
export const route = createRoute(nav.where)
```

## Bake (indexável sem servidor)

`jacare.config.js` lists routes. `jacare bake` calls each page’s `render()` and writes:

```
dist-bake/index.html
dist-bake/about/index.html
```

Host the folder on any static host — no Apache rewrite required for those URLs.
