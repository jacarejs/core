import { viewSnippet } from '../utils/snippet.js'

export const titleCode = `export const nav = createNav({
  layout: Shell,
  screens: {
    '/nav': {
      use: lazy(() => import('./pages/navigation.jcr')),
      title: 'Jacaré Lab · Navigation',
    },
    '/topic/:slug': {
      use: lazy(() => import('./pages/topic-param.jcr')),
      title: (ctx) => {
        const slug = ctx.params.slug
        return slug ? \`Topic · \${slug}\` : 'Jacaré Lab · Navigation'
      },
    },
  },
})

// Live title from the page (not nav):
import { effect, setNavTitle } from '@jacare/core'

effect(() => setNavTitle(\`Cart · \${total()} items\`))
// Prefer starting that effect in onActivate and disposing on leave.`

export const setupCode = `import { createNav, createRoute, lazy, screen } from '@jacare/core'
import Shell from './shell.jcr'
import Home from './pages/index.jcr'
import NotFound from './pages/not-found.jcr'

export const nav = createNav({
  base: '/',                 // optional — strip this prefix from URLs (GitHub Pages uses /core/lab)
  layout: Shell,             // persistent chrome; must contain jacare-frame
  screens: {
    '/': { use: screen(Home), title: 'Jacaré Lab' },
    '/nav': { use: lazy(() => import('./pages/navigation.jcr')), title: 'Jacaré Lab · Navigation' },
    '/topic/:slug': {
      use: lazy(() => import('./pages/topic-param.jcr')),
      title: (ctx) => \`Topic · \${ctx.params.slug}\`,
    },
  },
  missing: NotFound,         // unmatched paths
  beforeGo(to, from) {       // guard: return false | redirect path | void to continue
    // if (to.path === '/admin') return '/login'
  },
})

export const route = createRoute(nav.where)

// boot.js
nav.attach(document.getElementById('app'))`

export const urlActivatesCode = `// 1) Register the screen against a URL pattern
screens: {
  '/topic/:slug': {
    use: lazy(() => import('./pages/topic-param.jcr')),
    title: (ctx) => \`Topic · \${ctx.params.slug}\`,
  },
}

// 2) Boot once — the current URL picks the screen
nav.attach(document.getElementById('app'))

// 3) Share / bookmark / open-in-new-tab all work with real hrefs
<a jacare-go="/topic/alpha" href="/topic/alpha">alpha</a>

// 4) Read the active param from the URL (no router hook)
<p>\${@route/slug}</p>`

export const routeCode = viewSnippet(
  `import { createRoute, routeHref } from '@jacare/core'
import { nav } from './nav.js'

const route = createRoute(nav.where)

const pathLabel = derive(() => route.path())
const visitedSearch = route.search('visited')
const qSearch = route.search('q')
const guardSearch = route.search('guard')
const slugParam = route.param('slug')
const hashLabel = derive(() => nav.where().hash || '—')
const paramsJson = derive(() => JSON.stringify(nav.where().params))
const searchJson = derive(() => JSON.stringify(nav.where().search))

function simulate(path) {
  nav.go(path)
}`,
  `  <div class="stack">
    <div class="nav-live">
      <div class="nav-live-row"><span>path</span><code>\${pathLabel}</code></div>
      <div class="nav-live-row"><span>?visited</span><code>\${visitedSearch() ?? '—'}</code></div>
      <div class="nav-live-row"><span>?q</span><code>\${qSearch() ?? '—'}</code></div>
      <div class="nav-live-row"><span>?guard</span><code>\${guardSearch() ?? '—'}</code></div>
      <div class="nav-live-row"><span>params.slug</span><code>\${slugParam() ?? '—'}</code></div>
      <div class="nav-live-row"><span>hash</span><code>\${hashLabel}</code></div>
    </div>
    <div class="row">
      <button on-click=\${() => simulate('/nav')}>path → /nav</button>
      <button on-click=\${() => simulate('/nav?visited=1')}>?visited=1</button>
      <button on-click=\${() => simulate('/nav?q=jacare')}>?q=jacare</button>
      <button on-click=\${() => simulate('/topic/alpha')}>params.slug=alpha</button>
    </div>
  </div>`,
)

export const navApiCode = viewSnippet(
  `function goHelpers() {
  nav.go('/nav?visited=1')
}

function goFocus() {
  nav.go('/nav', { focus: true })
}

function swapHelpers() {
  nav.swap('/nav?visited=swap')
}

function undoHelpers() {
  nav.undo()
}

function warmForms() {
  nav.warm('/forms')
}`,
  `  <div class="stack">
    <h2 data-jacare-focus tabindex="-1" class="page-title" style="font-size:1.1rem;margin:0">Focus target</h2>
    <div class="row">
      <button type="button" class="btn" on-click=\${goHelpers}>nav.go</button>
      <button type="button" class="btn btn-outline" on-click=\${goFocus}>go + focus</button>
      <button type="button" class="btn btn-outline" on-click=\${swapHelpers}>nav.swap</button>
      <button type="button" class="btn btn-outline" on-click=\${undoHelpers}>nav.undo</button>
      <button type="button" class="btn btn-ghost" on-click=\${warmForms}>nav.warm('/forms')</button>
    </div>
    <p class="muted">Last action: \${lastAction}</p>
    <p class="muted">Current ?visited=: \${visitedSearch() ?? '—'}</p>
  </div>`,
)

export const linksCode = viewSnippet(
  `import { routeHref } from '@jacare/core'
import { appHref } from './app-base.js'

const topics = [
  { slug: 'alpha', label: 'alpha' },
  { slug: 'beta', label: 'beta' },
  { slug: 'gamma', label: 'gamma' },
]

function topicHref(slug) {
  return routeHref('/topic/:slug', { slug })
}`,
  `  <div class="stack">
    <div class="row">
      #for topics as topic (topic.slug)
        <a
          class="btn btn-outline"
          jacare-go=\${topicHref(topic.slug)}
          href=\${appHref(topicHref(topic.slug))}
        >
          Topic: \${topic.label}
        </a>
      #end
    </div>
    <p class="muted">routeHref('/topic/:slug', { slug: 'alpha' }) → /topic/alpha · also safe with multiple tokens (/a/:idea/:id)</p>
  </div>`,
)

export const queryCode = viewSnippet(
  `const draftQuery = pulse('')
const qSearch = route.search('q')

function applyQuery() {
  const value = draftQuery().trim()
  const next = value ? '/nav?q=' + encodeURIComponent(value) : '/nav'
  nav.go(next)
}

function clearQuery() {
  draftQuery.set('')
  nav.swap('/nav')
}`,
  `  <div class="stack">
    <div class="row">
      <input class="input" bind-value=\${draftQuery} placeholder="Search query" />
      <button type="button" class="btn" on-click=\${applyQuery}>Apply ?q=</button>
      <button type="button" class="btn btn-outline" on-click=\${clearQuery}>Clear</button>
    </div>
    <p class="muted">Live search: \${qSearch() ?? '—'}</p>
  </div>`,
)

export const guardCode = viewSnippet(
  `// nav.js
beforeGo(to) {
  if (to.path === '/nav' && sessionStorage.getItem('jacare-lab:guard') === '1') {
    sessionStorage.removeItem('jacare-lab:guard')
    return '/nav?guard=blocked' // redirect
  }
  // return false to cancel; void / undefined continues
}

function armGuard() {
  sessionStorage.setItem('jacare-lab:guard', '1')
  nav.go('/nav')
}`,
  `  <div class="stack">
    <button type="button" class="btn" on-click=\${armGuard}>Arm guard + nav.go('/nav')</button>
    #if guardSearch() === 'blocked'
      <p class="nav-alert">Guard fired — redirected to /nav?guard=blocked.</p>
    #else
      <p class="muted">Arm the flag, then navigate. beforeGo can return a new path to redirect.</p>
    #end
  </div>`,
)

export const warmOnHoverCode = viewSnippet(
  `const prefetchTargets = [
  { path: '/css', label: 'Scoped CSS' },
  { path: '/forms', label: 'Forms' },
  { path: '/playground', label: 'Playground' },
]
const warmed = pulse([])
const warmedLabel = derive(() => (warmed().length > 0 ? warmed().join(', ') : 'none yet'))

function warmOnHover(path) {
  nav.warm(path)
  if (!warmed().includes(path)) warmed.update((list) => [...list, path])
}`,
  `  <div class="stack">
    <div class="row">
      #for prefetchTargets as item (item.path)
        <a
          class="btn btn-outline"
          jacare-go=\${item.path}
          href=\${appHref(item.path)}
          on-pointerenter=\${() => warmOnHover(item.path)}
        >
          \${item.label}
        </a>
      #end
    </div>
    <p class="muted">Warmed so far: \${warmedLabel}</p>
  </div>`,
)

export const useCasesCode = `// 1) Entity URL
screens: {
  '/item/:id': {
    use: lazy(() => import('./pages/item.jcr')),
    title: (ctx) => \`Item · \${ctx.params.id}\`,
  },
}
<a jacare-go=\${routeHref('/item/:id', { id })} href=…>Open</a>

// 2) Filters in the query string
const q = route.search('q')
nav.go(value ? \`/shop?q=\${encodeURIComponent(value)}\` : '/shop')
nav.swap(routeHref('/about', {}, { tab: 'bio' })) // tabs — no extra history

// 3) Auth gate
beforeGo(to) {
  if (to.path.startsWith('/app') && !authed()) return '/login'
  if (to.path === '/blocked') return false
}

// 4) Prefetch
<a jacare-go="/forms" on-pointerenter=\${() => nav.warm('/forms')}>Forms</a>

// 5) Subpath deploy
createNav({ base: '/core/lab', layout: Shell, screens: { … } })

// 6) Live title
effect(() => setNavTitle(\`Cart · \${total()} items\`))`

export const shellCode = viewSnippet(
  `import { createNav, lazy, screen } from '@jacare/core'
import Shell from './shell.jcr'
import Home from './pages/index.jcr'

export const nav = createNav({
  layout: Shell,
  screens: {
    '/': screen(Home),
    '/nav': lazy(() => import('./pages/navigation.jcr')),
    '/topic/:slug': lazy(() => import('./pages/topic-param.jcr')),
  },
})`,
  `  <!-- shell.jcr -->
  <aside class="sidebar">…lesson links with jacare-go…</aside>
  <main class="main" jacare-frame></main>`,
)
