import { createNav, createRoute, lazy } from '@jacare/core'
import Shell from './shell.jcr'
import NotFound from './pages/not-found.jcr'

export const nav = createNav({
  layout: Shell,
  screens: {
    '/': {
      use: lazy(() => import('./pages/home.jcr')),
      title: 'Home · Jacaré',
    },
    '/about': {
      use: lazy(() => import('./pages/about.jcr')),
      title: 'About · Jacaré',
    },
  },
  missing: NotFound,
})

export const route = createRoute(nav.where)

nav.warm('/')
nav.warm('/about')
