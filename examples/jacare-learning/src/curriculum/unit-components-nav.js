import { L, q } from './helpers.js'

export const unitComponents = {
  id: 'components',
  order: 6,
  title: L('Components', 'Componentes', 'Componentes'),
  blurb: L('Props, slots, contract, emit — Lab /components · /css', 'Props, slots, contract, emit — Lab /components · /css', 'Props, slots, contract, emit — Lab /components · /css'),
  lab: ['/components', '/css'],
  lessons: [
    {
      id: 'cmp-props',
      unitId: 'components',
      lab: '/components',
      xp: 12,
      title: L('Props & slots', 'Props e slots', 'Props y slots'),
      tip: L(':title=${t} passes props; <slot> projects children.', ':title=${t} passa props; <slot> projeta filhos.', ':title=${t} pasa props; <slot> proyecta hijos.'),
      code: `<!-- parent -->
<Card :title=\${name}>
  <p>Body</p>
</Card>

<!-- Card.jcr -->
export <view>
  <h2>\${title}</h2>
  <slot />
</view>`,
      questions: [
        q(L('Pass a prop with…', 'Passe uma prop com…', 'Pasa una prop con…'), [
          ['a', L(':name=${value}', ':name=${value}', ':name=${value}')],
          ['b', L('props.name = value', 'props.name = value', 'props.name = value')],
          ['c', L('useProps()', 'useProps()', 'useProps()')],
        ], 'a'),
        q(L('<slot> is for…', '<slot> serve para…', '<slot> sirve para…'), [
          ['a', L('Projecting children', 'Projetar filhos', 'Proyectar hijos')],
          ['b', L('HTTP sockets', 'Sockets HTTP', 'Sockets HTTP')],
          ['c', L('CSS grid only', 'Só CSS grid', 'Solo CSS grid')],
        ], 'a'),
        q(L('Pulse props often use…', 'Props pulse costumam usar…', 'Props pulse suelen usar…'), [
          ['a', L('contract pulses: true', 'contract pulses: true', 'contract pulses: true')],
          ['b', L('useState', 'useState', 'useState')],
          ['c', L('Vue.observable', 'Vue.observable', 'Vue.observable')],
        ], 'a'),
      ],
    },
    {
      id: 'cmp-contract',
      unitId: 'components',
      lab: '/components',
      xp: 12,
      title: L('export <contract>', 'export <contract>', 'export <contract>'),
      tip: L('jacare check validates parents against contracts.', 'jacare check valida pais contra contracts.', 'jacare check valida padres contra contracts.'),
      code: `export <contract>
  props: {
    title: { type: 'string', required: true },
    model: { model: true }
  }
  emits: ['save']
</contract>`,
      questions: [
        q(L('Contracts document…', 'Contracts documentam…', 'Contracts documentan…'), [
          ['a', L('props, pulses, slots, emits, links', 'props, pulses, slots, emits, links', 'props, pulses, slots, emits, links')],
          ['b', L('Only npm scripts', 'Só scripts npm', 'Solo scripts npm')],
          ['c', L('Docker compose', 'Docker compose', 'Docker compose')],
        ], 'a'),
        q(L('model: true props should use…', 'props model: true devem usar…', 'props model: true deben usar…'), [
          ['a', L('bind-name (not :name)', 'bind-name (não :name)', 'bind-name (no :name)')],
          ['b', L('v-model only', 'só v-model', 'solo v-model')],
          ['c', L('innerHTML', 'innerHTML', 'innerHTML')],
        ], 'a'),
        q(L('Unknown props in check…', 'Props desconhecidas no check…', 'Props desconocidas en check…'), [
          ['a', L('Fail validation', 'Falham a validação', 'Fallan la validación')],
          ['b', L('Are ignored forever', 'São ignoradas para sempre', 'Se ignoran para siempre')],
          ['c', L('Install packages', 'Instalam pacotes', 'Instalan paquetes')],
        ], 'a'),
      ],
    },
    {
      id: 'cmp-css',
      unitId: 'components',
      lab: '/css',
      xp: 10,
      title: L('Scoped CSS', 'CSS com escopo', 'CSS con alcance'),
      tip: L('export <style> is scoped to the module.', 'export <style> tem escopo do módulo.', 'export <style> tiene alcance del módulo.'),
      code: `export <style>
  .card { padding: 1rem; }
</style>`,
      questions: [
        q(L('Module styles are…', 'Estilos do módulo são…', 'Los estilos del módulo son…'), [
          ['a', L('Scoped by default', 'Com escopo por default', 'Con alcance por defecto')],
          ['b', L('Always global', 'Sempre globais', 'Siempre globales')],
          ['c', L('Only inline', 'Só inline', 'Solo inline')],
        ], 'a'),
        q(L('Jacaré prefers…', 'Jacaré prefere…', 'Jacaré prefiere…'), [
          ['a', L('<style> + normal CSS over CSS-in-JS runtime', '<style> + CSS normal a CSS-in-JS runtime', '<style> + CSS normal a CSS-in-JS runtime')],
          ['b', L('Styled-components only', 'Só styled-components', 'Solo styled-components')],
          ['c', L('No CSS at all', 'Nenhum CSS', 'Ningún CSS')],
        ], 'a'),
        q(L('Lab CSS lesson…', 'Lição CSS no Lab…', 'Lección CSS en el Lab…'), [
          ['a', L('/css', '/css', '/css')],
          ['b', L('/redux', '/redux', '/redux')],
          ['c', L('/webpack', '/webpack', '/webpack')],
        ], 'a'),
      ],
    },
  ],
}

export const unitNav = {
  id: 'nav',
  order: 7,
  title: L('Navigation', 'Navegação', 'Navegación'),
  blurb: L('URL activates screens — Lab /nav', 'A URL ativa telas — Lab /nav', 'La URL activa pantallas — Lab /nav'),
  lab: ['/nav'],
  lessons: [
    {
      id: 'nav-create',
      unitId: 'nav',
      lab: '/nav',
      xp: 12,
      title: L('createNav', 'createNav', 'createNav'),
      tip: L('You do not mount routes by hand — open the URL.', 'Você não monta rotas à mão — abra a URL.', 'No montas rutas a mano — abre la URL.'),
      code: `createNav({
  layout: Shell,
  screens: {
    '/': { use: screen(Home) },
    '/about': { use: lazy(() => import('./about.jcr')) },
  },
})`,
      questions: [
        q(L('createNav maps…', 'createNav mapeia…', 'createNav mapea…'), [
          ['a', L('Paths to screens', 'Caminhos para telas', 'Rutas a pantallas')],
          ['b', L('Redux actions', 'Actions Redux', 'Actions Redux')],
          ['c', L('Only CSS', 'Só CSS', 'Solo CSS')],
        ], 'a'),
        q(L('lazy(() => import())…', 'lazy(() => import())…', 'lazy(() => import())…'), [
          ['a', L('Code-splits a screen', 'Faz code-split da tela', 'Hace code-split de la pantalla')],
          ['b', L('Deletes the module', 'Apaga o módulo', 'Borra el módulo')],
          ['c', L('Forces SSR', 'Força SSR', 'Fuerza SSR')],
        ], 'a'),
        q(L('layout Shell wraps…', 'layout Shell envolve…', 'layout Shell envuelve…'), [
          ['a', L('Every screen (chrome + jacare-frame)', 'Toda tela (chrome + jacare-frame)', 'Toda pantalla (chrome + jacare-frame)')],
          ['b', L('Only 404', 'Só 404', 'Solo 404')],
          ['c', L('npm publish', 'npm publish', 'npm publish')],
        ], 'a'),
      ],
    },
    {
      id: 'nav-go',
      unitId: 'nav',
      lab: '/nav',
      xp: 12,
      title: L('jacare-go · @route', 'jacare-go · @route', 'jacare-go · @route'),
      tip: L('${@route/id} → getRouteParam("id")', '${@route/id} → getRouteParam("id")', '${@route/id} → getRouteParam("id")'),
      code: `<a jacare-go="/item/7" href="/item/7">Item</a>
<main jacare-frame></main>
<p>\${@route/id}</p>`,
      questions: [
        q(L('jacare-go…', 'jacare-go…', 'jacare-go…'), [
          ['a', L('Navigates inside createNav', 'Navega no createNav', 'Navega en createNav')],
          ['b', L('Full reload only', 'Só reload completo', 'Solo reload completo')],
          ['c', L('Opens mailto', 'Abre mailto', 'Abre mailto')],
        ], 'a'),
        q(L('jacare-frame is where…', 'jacare-frame é onde…', 'jacare-frame es donde…'), [
          ['a', L('The active screen mounts', 'A tela ativa monta', 'Monta la pantalla activa')],
          ['b', L('Bags publish', 'Bags publicam', 'Bags publican')],
          ['c', L('Vite configs live', 'Ficam configs Vite', 'Viven configs Vite')],
        ], 'a'),
        q(L('${@route/id} needs…', '${@route/id} precisa de…', '${@route/id} necesita…'), [
          ['a', L('Attached nav with that param', 'Nav anexado com esse param', 'Nav adjunto con ese param')],
          ['b', L('useParams()', 'useParams()', 'useParams()')],
          ['c', L('A Mesh bag named route', 'Bag Mesh chamado route', 'Bag Mesh llamado route')],
        ], 'a'),
      ],
    },
    {
      id: 'nav-search',
      unitId: 'nav',
      lab: '/nav',
      xp: 12,
      title: L('@search · routeHref', '@search · routeHref', '@search · routeHref'),
      tip: L('One form: ${@search/q} or route.search("q").', 'Uma forma: ${@search/q} ou route.search("q").', 'Una forma: ${@search/q} o route.search("q").'),
      code: `<p>\${@search/q}</p>
<!-- getRouteSearch('q') -->
routeHref('/item/:id', { id: '7' }, { tab: 'specs' })`,
      questions: [
        q(L('${@search/q} reads…', '${@search/q} lê…', '${@search/q} lee…'), [
          ['a', L('?q= from the URL', '?q= da URL', '?q= de la URL')],
          ['b', L('A file on disk', 'Arquivo no disco', 'Archivo en disco')],
          ['c', L('process.env', 'process.env', 'process.env')],
        ], 'a'),
        q(L('Under the hood…', 'Por baixo…', 'Por debajo…'), [
          ['a', L('getRouteSearch("q")', 'getRouteSearch("q")', 'getRouteSearch("q")')],
          ['b', L('getBag("search")', 'getBag("search")', 'getBag("search")')],
          ['c', L('localStorage.q', 'localStorage.q', 'localStorage.q')],
        ], 'a'),
        q(L('jacare check --routes…', 'jacare check --routes…', 'jacare check --routes…'), [
          ['a', L('Checks static jacare-go vs screens', 'Checa jacare-go estático vs screens', 'Chequea jacare-go estático vs screens')],
          ['b', L('Publishes npm', 'Publica npm', 'Publica npm')],
          ['c', L('Starts Patience', 'Inicia Patience', 'Inicia Patience')],
        ], 'a'),
      ],
    },
  ],
}
