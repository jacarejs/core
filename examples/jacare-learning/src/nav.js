import { createNav, createRoute, lazy, screen } from '@jacare/core'
import { APP_BASE } from './app-base.js'
import Shell from './shell.jcr'
import Home from './pages/home.jcr'
import NotFound from './pages/not-found.jcr'

export const nav = createNav({
  base: APP_BASE,
  layout: Shell,
  screens: {
    '/': { use: screen(Home), title: 'Learning · Jacaré' },
    '/unit/:unitId': {
      use: lazy(() => import('./pages/unit.jcr')),
      title: (ctx) => `Unit · ${ctx.params.unitId ?? ''}`,
    },
    '/lesson/:lessonId': {
      use: lazy(() => import('./pages/lesson.jcr')),
      title: (ctx) => `Lesson · ${ctx.params.lessonId ?? ''}`,
    },
  },
  missing: NotFound,
})

export const route = createRoute(nav.where)
