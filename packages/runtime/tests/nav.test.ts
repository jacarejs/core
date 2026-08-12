import { describe, expect, it, vi } from 'vitest'
import { createNav } from '../src/nav/create-nav.js'
import { isLoader, lazy } from '../src/nav/lazy.js'
import {
  matchPath,
  matchScreen,
  normalizePath,
  normalizeScreens,
} from '../src/nav/match.js'
import type { NavMount } from '../src/nav/types.js'

describe('matchPath', () => {
  it('matches static paths', () => {
    expect(matchPath('/tasks', '/tasks')).toEqual({})
    expect(matchPath('/', '/')).toEqual({})
  })

  it('captures params', () => {
    expect(matchPath('/tasks/:id', '/tasks/42')).toEqual({ id: '42' })
  })

  it('rejects mismatched paths', () => {
    expect(matchPath('/tasks', '/about')).toBeNull()
    expect(matchPath('/tasks/:id', '/tasks')).toBeNull()
  })

  it('captures catch-all :param* across remaining segments', () => {
    expect(matchPath('/:slug*', '/a')).toEqual({ slug: 'a' })
    expect(matchPath('/:slug*', '/a/b')).toEqual({ slug: 'a/b' })
    expect(matchPath('/docs/:slug*', '/docs/a')).toEqual({ slug: 'a' })
    expect(matchPath('/docs/:slug*', '/docs/a/b')).toEqual({ slug: 'a/b' })
    expect(matchPath('/docs/:slug*', '/docs/a/b/c')).toEqual({ slug: 'a/b/c' })
  })

  it('rejects catch-all without remaining segments', () => {
    expect(matchPath('/docs/:slug*', '/docs')).toBeNull()
    expect(matchPath('/:slug*', '/')).toBeNull()
  })

  it('rejects catch-all when a static prefix does not match', () => {
    expect(matchPath('/docs/:slug*', '/other/a')).toBeNull()
  })
})

describe('normalizeScreens', () => {
  it('builds screen patterns', () => {
    const screens = normalizeScreens({
      '/': vi.fn(),
      about: vi.fn(),
    })

    expect(screens.map((screen) => screen.pattern)).toEqual(['/', '/about'])
  })

  it('keeps title on { use, title } entries', () => {
    const mount = ((_host: HTMLElement) => () => {}) as NavMount
    const screens = normalizeScreens({
      '/tasks': { use: mount, title: 'Jacaré · Tasks' },
      '/topic/:slug': {
        use: lazy(async () => mount),
        title: (ctx) => `Topic · ${ctx.params.slug}`,
      },
    })

    expect(screens[0]).toMatchObject({ pattern: '/tasks', mount, title: 'Jacaré · Tasks' })
    expect(screens[1]?.pattern).toBe('/topic/:slug')
    expect(typeof screens[1]?.title).toBe('function')
    expect(screens[1]?.load).toBeTypeOf('function')
  })
})

describe('matchScreen', () => {
  it('picks the most specific screen', () => {
    const screens = normalizeScreens({
      '/tasks': vi.fn(),
      '/tasks/:id': vi.fn(),
    })

    const match = matchScreen(screens, '/tasks/7')
    expect(match?.entry.pattern).toBe('/tasks/:id')
    expect(match?.params).toEqual({ id: '7' })
  })

  it('prefers static routes over longer param patterns', () => {
    const screens = normalizeScreens({
      '/:organization': vi.fn(),
      '/settings': vi.fn(),
    })

    expect(matchScreen(screens, '/settings')?.entry.pattern).toBe('/settings')
    expect(matchScreen(screens, '/acme')?.entry.pattern).toBe('/:organization')
  })

  it('prefers static segments over params at the same depth', () => {
    const screens = normalizeScreens({
      '/users/:id': vi.fn(),
      '/users/settings': vi.fn(),
    })

    expect(matchScreen(screens, '/users/settings')?.entry.pattern).toBe('/users/settings')
    expect(matchScreen(screens, '/users/42')?.entry.pattern).toBe('/users/:id')
    expect(matchScreen(screens, '/users/42')?.params).toEqual({ id: '42' })
  })

  it('prefers a single param over catch-all when both match', () => {
    const screens = normalizeScreens({
      '/docs/:slug*': vi.fn(),
      '/docs/:id': vi.fn(),
    })

    expect(matchScreen(screens, '/docs/intro')?.entry.pattern).toBe('/docs/:id')
    expect(matchScreen(screens, '/docs/intro')?.params).toEqual({ id: 'intro' })
    expect(matchScreen(screens, '/docs/a/b')?.entry.pattern).toBe('/docs/:slug*')
    expect(matchScreen(screens, '/docs/a/b')?.params).toEqual({ slug: 'a/b' })
  })
})

describe('createNav', () => {
  it('attaches the active screen', async () => {
    window.history.pushState({}, '', '/')
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.textContent = 'about'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/about': About,
      },
    })

    const target = document.createElement('div')
    const dispose = nav.attach(target)
    await flush()

    expect(Home).toHaveBeenCalledTimes(1)
    expect(target.textContent).toBe('home')

    await nav.go('/about')
    await flush()

    expect(About).toHaveBeenCalledTimes(1)
    expect(target.textContent).toBe('about')

    dispose()
  })

  it('does not strip /application when base is /app (#84)', async () => {
    window.history.pushState({}, '', '/application')
    const AppHome = vi.fn((target: HTMLElement) => {
      target.textContent = 'app-home'
      return () => {}
    })
    const Application = vi.fn((target: HTMLElement) => {
      target.textContent = 'application'
      return () => {}
    })
    const Missing = vi.fn((target: HTMLElement) => {
      target.textContent = 'missing'
      return () => {}
    })

    const nav = createNav({
      base: '/app',
      screens: {
        '/': AppHome,
        '/lication': Application,
      },
      missing: Missing,
    })

    const target = document.createElement('div')
    const dispose = nav.attach(target)
    await flush()

    expect(AppHome).not.toHaveBeenCalled()
    expect(Missing).toHaveBeenCalled()
    expect(target.textContent).toBe('missing')

    dispose()
    window.history.pushState({}, '', '/')
  })

  it('focuses data-jacare-focus after go({ focus: true })', async () => {
    const Home = vi.fn((target: HTMLElement) => {
      target.innerHTML = '<h1>home</h1>'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.innerHTML = '<h1 data-jacare-focus tabindex="-1">about</h1>'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/about': About,
      },
    })

    const target = document.createElement('div')
    document.body.appendChild(target)
    nav.attach(target)

    await nav.go('/about', { focus: true })
    await flush()

    const heading = target.querySelector('h1')
    expect(document.activeElement).toBe(heading)

    target.remove()
  })

  it('runs beforeGo guards', async () => {
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const Login = vi.fn((target: HTMLElement) => {
      target.textContent = 'login'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/login': Login,
      },
      beforeGo: (to) => {
        if (to.path === '/') return '/login'
      },
    })

    const target = document.createElement('div')
    nav.attach(target)

    await nav.go('/')
    await flush()

    expect(Login).toHaveBeenCalledTimes(1)
    expect(normalizePath(window.location.pathname)).toBe('/login')
  })

  it('#79 rejects go when beforeGo throws and keeps draining the queue', async () => {
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.textContent = 'about'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/about': About,
      },
      beforeGo: (to) => {
        if (to.path === '/about') throw new Error('blocked')
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    await expect(nav.go('/about')).rejects.toThrow('blocked')
    await nav.go('/')
    await flush()

    expect(Home).toHaveBeenCalled()
    expect(target.textContent).toBe('home')
  })

  it('warms lazy module default exports', async () => {
    const load = vi.fn(async () => ({
      default: (target: HTMLElement) => {
        target.textContent = 'module'
        return () => {}
      },
      lifecycle: {
        onActivate: vi.fn(),
      },
    }))

    const nav = createNav({
      screens: {
        '/module': lazy(load),
      },
    })

    await nav.warm('/module')

    const target = document.createElement('div')
    nav.attach(target)
    await nav.go('/module')
    await flush()

    expect(target.textContent).toBe('module')
  })

  it('warms lazy screens', async () => {
    const load = vi.fn(async () => ({
      mount: (target: HTMLElement) => {
        target.textContent = 'lazy'
        return () => {}
      },
    }))

    const nav = createNav({
      screens: {
        '/lazy': lazy(load),
      },
    })

    await nav.warm('/lazy')
    expect(load).toHaveBeenCalledTimes(1)

    const target = document.createElement('div')
    nav.attach(target)
    await nav.go('/lazy')
    await flush()

    expect(load).toHaveBeenCalledTimes(1)
    expect(target.textContent).toBe('lazy')
  })

  it('mounts screens inside a layout frame', async () => {
    const Shell = vi.fn((target: HTMLElement) => {
      target.innerHTML = '<div jacare-frame></div>'
      return () => {}
    })
    const Page = vi.fn((target: HTMLElement) => {
      target.textContent = 'page'
      return () => {}
    })

    const nav = createNav({
      layout: Shell,
      screens: {
        '/page': Page,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await nav.go('/page')
    await flush()

    expect(Shell).toHaveBeenCalled()
    expect(Page).toHaveBeenCalled()
    expect(target.querySelector('[jacare-frame]')?.textContent).toBe('page')
  })

  it('keeps layout mounted across navigations', async () => {
    window.history.pushState({}, '', '/')
    const Shell = vi.fn((target: HTMLElement) => {
      target.innerHTML = '<div jacare-frame></div>'
      return () => {}
    })
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.textContent = 'about'
      return () => {}
    })

    const nav = createNav({
      layout: Shell,
      screens: {
        '/': Home,
        '/about': About,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    await nav.go('/about')
    await flush()

    expect(Shell).toHaveBeenCalledTimes(1)
    expect(Home).toHaveBeenCalledTimes(1)
    expect(About).toHaveBeenCalledTimes(1)
    expect(target.querySelector('[jacare-frame]')?.textContent).toBe('about')
  })

  it('remounts into a replaced layout frame', async () => {
    window.history.pushState({}, '', '/')
    const Shell = vi.fn((target: HTMLElement) => {
      target.innerHTML = '<header>shell</header><div jacare-frame></div>'
      return () => {}
    })
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.textContent = 'about'
      return () => {}
    })

    const nav = createNav({
      layout: Shell,
      screens: {
        '/': Home,
        '/about': About,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    const staleFrame = target.querySelector('[jacare-frame]')
    expect(staleFrame?.textContent).toBe('home')

    const liveFrame = document.createElement('div')
    liveFrame.setAttribute('jacare-frame', '')
    staleFrame?.replaceWith(liveFrame)

    await nav.go('/about')
    await flush()

    expect(About).toHaveBeenCalledTimes(1)
    expect(liveFrame.textContent).toBe('about')
    expect(target.querySelector('[jacare-frame]')?.textContent).toBe('about')
  })

  it('remounts when navigating to the current path again', async () => {
    window.history.pushState({}, '', '/page')
    let mounts = 0
    const Page = vi.fn((target: HTMLElement) => {
      mounts += 1
      target.textContent = `page-${mounts}`
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/page': Page,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    expect(target.textContent).toBe('page-1')
    expect(Page).toHaveBeenCalledTimes(1)

    await nav.go('/page')
    await flush()

    expect(Page).toHaveBeenCalledTimes(2)
    expect(target.textContent).toBe('page-2')
  })

  it('queues rapid navigations', async () => {
    window.history.pushState({}, '', '/')
    const order: string[] = []
    const Home = vi.fn((target: HTMLElement) => {
      order.push('home')
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      order.push('about')
      target.textContent = 'about'
      return () => {}
    })
    const Settings = vi.fn((target: HTMLElement) => {
      order.push('settings')
      target.textContent = 'settings'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/about': About,
        '/settings': Settings,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    const pending = Promise.all([
      nav.go('/about'),
      nav.go('/settings'),
      nav.go('/'),
    ])
    await pending
    await flush()

    expect(order).toEqual(['home', 'about', 'settings', 'home'])
    expect(target.textContent).toBe('home')
  })

  it('detects lazy loaders with explicit helper', async () => {
    const load = vi.fn(async () => ({
      mount: (target: HTMLElement) => {
        target.textContent = 'lazy'
        return () => {}
      },
    }))

    const nav = createNav({
      screens: {
        '/lazy': lazy(load),
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await nav.go('/lazy')
    await flush()

    expect(load).toHaveBeenCalledTimes(1)
    expect(target.textContent).toBe('lazy')
  })

  it('treats zero-arg functions as mounts, not loaders', async () => {
    window.history.pushState({}, '', '/')
    const Home = vi.fn(() => () => {})

    const nav = createNav({
      screens: {
        '/': Home as unknown as NavMount,
      },
      missing: (target) => {
        target.textContent = 'missing'
        return () => {}
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await nav.go('/')
    await flush()

    expect(Home).toHaveBeenCalled()
    expect(target.textContent).not.toBe('missing')
  })

  it('does not treat bare async factories as loaders without lazy()', () => {
    const bare = () => Promise.resolve({ mount: (() => () => {}) as NavMount })
    expect(isLoader(bare)).toBe(false)
    expect(isLoader(lazy(bare))).toBe(true)
  })

  it('handles subpath base for navigation and active links', async () => {
    window.history.pushState({}, '', '/core/')
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const About = vi.fn((target: HTMLElement) => {
      target.textContent = 'about'
      return () => {}
    })

    const nav = createNav({
      base: '/core',
      screens: {
        '/': Home,
        '/about': About,
      },
    })

    const tasksLink = document.createElement('a')
    tasksLink.setAttribute('jacare-go', '/')
    document.body.appendChild(tasksLink)

    const feedbackLink = document.createElement('a')
    feedbackLink.setAttribute('jacare-go', '/about?tab=feedback')
    document.body.appendChild(feedbackLink)

    const target = document.createElement('div')
    nav.attach(target)
    await flush()

    expect(tasksLink.classList.contains('jacare-here')).toBe(true)
    expect(normalizePath(window.location.pathname)).toBe('/core')

    await nav.go('/about?tab=feedback')
    await flush()

    expect(About).toHaveBeenCalledTimes(1)
    expect(normalizePath(window.location.pathname)).toBe('/core/about')
    expect(feedbackLink.classList.contains('jacare-here')).toBe(true)

    await nav.go('/core/about')
    await flush()
    expect(normalizePath(window.location.pathname)).toBe('/core/about')
    expect(About).toHaveBeenCalledTimes(2)

    tasksLink.remove()
    feedbackLink.remove()
  })

  it('mounts the missing screen for unknown paths', async () => {
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const NotFound = vi.fn((target: HTMLElement, ctx) => {
      target.textContent = `missing:${ctx.path}`
      return () => {}
    })

    const nav = createNav({
      layout: (target) => {
        target.innerHTML = '<div jacare-frame></div>'
        return () => {}
      },
      screens: {
        '/': Home,
      },
      missing: NotFound,
    })

    const target = document.createElement('div')
    window.history.pushState({}, '', '/nope')
    nav.attach(target)
    await flush()

    expect(NotFound).toHaveBeenCalledTimes(1)
    expect(target.querySelector('[jacare-frame]')?.textContent).toBe('missing:/nope')
  })

  it('reattach replaces a previous layout instead of duplicating it', async () => {
    window.history.pushState({}, '', '/')

    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const layout = vi.fn((target: HTMLElement) => {
      const shell = document.createElement('div')
      shell.className = 'shell'
      shell.innerHTML = '<main jacare-frame></main>'
      target.appendChild(shell)
      return () => shell.remove()
    })

    const nav = createNav({
      layout,
      screens: {
        '/': Home,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()
    nav.attach(target)
    await flush()

    expect(layout).toHaveBeenCalledTimes(2)
    expect(target.querySelectorAll('.shell')).toHaveLength(1)
    expect(target.querySelector('[jacare-frame]')?.textContent).toBe('home')
  })

  it('applies nav route title after screen mount', async () => {
    window.history.pushState({}, '', '/tasks')
    const previous = document.title
    const Tasks = vi.fn((target: HTMLElement) => {
      target.textContent = 'tasks'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/tasks': { use: Tasks, title: 'Jacaré · Tasks' },
      },
    })

    const target = document.createElement('div')
    const dispose = nav.attach(target)
    await flush()

    expect(document.title).toBe('Jacaré · Tasks')

    dispose()
    document.title = previous
    window.history.pushState({}, '', '/')
  })

  it('getRouteParam tracks active nav params for @route sugar', async () => {
    const { getRouteParam } = await import('../src/nav/route.js')
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })
    const Order = vi.fn((target: HTMLElement, ctx) => {
      target.textContent = `order:${ctx.params.id}`
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/orders/:id': Order,
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    const id = getRouteParam('id')
    expect(id()).toBeUndefined()

    await nav.go('/orders/42')
    await flush()
    expect(id()).toBe('42')
  })

  it('shows the load error message when a screen fails', async () => {
    window.history.pushState({}, '', '/')
    const Home = vi.fn((target: HTMLElement) => {
      target.textContent = 'home'
      return () => {}
    })

    const nav = createNav({
      screens: {
        '/': Home,
        '/broken': () => Promise.reject(new Error('process is not defined')),
      },
    })

    const target = document.createElement('div')
    nav.attach(target)
    await flush()
    expect(target.textContent).toBe('home')

    await nav.go('/broken')
    await flush()
    expect(target.textContent).toContain('Failed to load screen')
    expect(target.textContent).toContain('process is not defined')
  })

  it('#80 ignores stale lazy reject after a newer navigation', async () => {
    let rejectSlow!: (error: unknown) => void
    const slow = new Promise<never>((_resolve, reject) => {
      rejectSlow = reject
    })

    const nav = createNav({
      screens: {
        '/slow': lazy(() => slow),
        '/ok': (target: HTMLElement) => {
          target.textContent = 'ok'
          return () => {}
        },
      },
    })

    const target = document.createElement('div')
    nav.attach(target)

    void nav.go('/slow')
    await flush()
    await nav.go('/ok')
    await flush()
    expect(target.textContent).toBe('ok')

    rejectSlow(new Error('late failure'))
    await flush()
    await flush()

    expect(target.textContent).toBe('ok')
  })
})

async function flush(): Promise<void> {
  await Promise.resolve()
  await Promise.resolve()
}
