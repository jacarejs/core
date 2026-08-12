import { L, q } from './helpers.js'

export const unitTemplates = {
  id: 'templates',
  order: 4,
  title: L('Templates & bindings', 'Templates e binds', 'Templates y binds'),
  blurb: L('Text, attrs, bind-*, events — Lab /templates · /bindings · /events', 'Texto, attrs, bind-*, eventos — Lab /templates · /bindings · /events', 'Texto, attrs, bind-*, eventos — Lab /templates · /bindings · /events'),
  lab: ['/templates', '/bindings', '/events', '/binding-ir'],
  lessons: [
    {
      id: 'tpl-text',
      unitId: 'templates',
      lab: '/templates',
      xp: 10,
      title: L('Text & attributes', 'Texto e atributos', 'Texto y atributos'),
      tip: L('${expr} for text; :attr=${expr} for attributes.', '${expr} para texto; :attr=${expr} para atributos.', '${expr} para texto; :attr=${expr} para atributos.'),
      code: `<h1>\${title}</h1>
<a :href=\${url}>\${label}</a>
<p style---pct=\${pct}>Bar</p>`,
      questions: [
        q(L('Text interpolation uses…', 'Interpolação de texto usa…', 'La interpolación de texto usa…'), [
          ['a', L('${expr}', '${expr}', '${expr}')],
          ['b', L('{{expr}}', '{{expr}}', '{{expr}}')],
          ['c', L('v-text', 'v-text', 'v-text')],
        ], 'a'),
        q(L('style---pct sets…', 'style---pct define…', 'style---pct define…'), [
          ['a', L('A CSS custom property --pct', 'Uma custom property --pct', 'Una custom property --pct')],
          ['b', L('padding', 'padding', 'padding')],
          ['c', L('display:none', 'display:none', 'display:none')],
        ], 'a'),
        q(L('User-controlled href should use…', 'href controlado pelo user deve usar…', 'href controlado por el user debe usar…'), [
          ['a', L('safeUrl(...)', 'safeUrl(...)', 'safeUrl(...)')],
          ['b', L('innerHTML', 'innerHTML', 'innerHTML')],
          ['c', L('eval', 'eval', 'eval')],
        ], 'a'),
      ],
    },
    {
      id: 'tpl-bind',
      unitId: 'templates',
      lab: '/bindings',
      xp: 12,
      title: L('bind-value · class-*', 'bind-value · class-*', 'bind-value · class-*'),
      tip: L('Two-way with pulses; class-hot toggles class "hot".', 'Two-way com pulses; class-hot liga a classe "hot".', 'Two-way con pulses; class-hot activa la clase "hot".'),
      code: `<input bind-value=\${name} />
<button class-active=\${on} type="button">Go</button>`,
      questions: [
        q(L('bind-value is…', 'bind-value é…', 'bind-value es…'), [
          ['a', L('Two-way with a pulse', 'Two-way com um pulse', 'Two-way con un pulse')],
          ['b', L('One-way only', 'Só one-way', 'Solo one-way')],
          ['c', L('FormData exclusive', 'Exclusivo FormData', 'Exclusivo FormData')],
        ], 'a'),
        q(L('class-active=${on} means…', 'class-active=${on} significa…', 'class-active=${on} significa…'), [
          ['a', L('Toggle class active when on is truthy', 'Alterna active quando on é truthy', 'Alterna active cuando on es truthy')],
          ['b', L('Always add active', 'Sempre adiciona active', 'Siempre añade active')],
          ['c', L('Set aria-active', 'Define aria-active', 'Define aria-active')],
        ], 'a'),
        q(L('Binding IR / CPW is inspected with…', 'Binding IR / CPW inspeciona-se com…', 'Binding IR / CPW se inspecciona con…'), [
          ['a', L('jacare check --bindings', 'jacare check --bindings', 'jacare check --bindings')],
          ['b', L('eslint --fix', 'eslint --fix', 'eslint --fix')],
          ['c', L('curl localhost', 'curl localhost', 'curl localhost')],
        ], 'a'),
      ],
    },
    {
      id: 'tpl-events',
      unitId: 'templates',
      lab: '/events',
      xp: 10,
      title: L('Events on-*', 'Eventos on-*', 'Eventos on-*'),
      tip: L('on-click=${fn} or @click=${fn}. Prefer type="button".', 'on-click=${fn} ou @click=${fn}. Prefira type="button".', 'on-click=${fn} o @click=${fn}. Prefiere type="button".'),
      code: `<button type="button" on-click=\${save}>Save</button>
<input on-keydown=\${onKey} />`,
      questions: [
        q(L('on-click expects…', 'on-click espera…', 'on-click espera…'), [
          ['a', L('A function', 'Uma função', 'Una función')],
          ['b', L('A CSS selector', 'Um seletor CSS', 'Un selector CSS')],
          ['c', L('A string of HTML', 'Uma string HTML', 'Un string HTML')],
        ], 'a'),
        q(L('@click is…', '@click é…', '@click es…'), [
          ['a', L('An alias of on-click', 'Alias de on-click', 'Alias de on-click')],
          ['b', L('A Vue directive only', 'Só diretiva Vue', 'Solo directiva Vue')],
          ['c', L('Forbidden', 'Proibido', 'Prohibido')],
        ], 'a'),
        q(L('type="button" helps…', 'type="button" ajuda a…', 'type="button" ayuda a…'), [
          ['a', L('Avoid accidental form submit', 'Evitar submit acidental', 'Evitar submit accidental')],
          ['b', L('Enable SSR', 'Ativar SSR', 'Activar SSR')],
          ['c', L('Create a bag', 'Criar um bag', 'Crear un bag')],
        ], 'a'),
      ],
    },
  ],
}

export const unitFlow = {
  id: 'flow',
  order: 5,
  title: L('Control flow', 'Fluxo de controle', 'Flujo de control'),
  blurb: L('#if · #case · #for — Lab /if · /case · /for', '#if · #case · #for — Lab /if · /case · /for', '#if · #case · #for — Lab /if · /case · /for'),
  lab: ['/if', '/case', '/for'],
  lessons: [
    {
      id: 'flow-if',
      unitId: 'flow',
      lab: '/if',
      xp: 12,
      title: L('#if / #elif / #else', '#if / #elif / #else', '#if / #elif / #else'),
      tip: L('Close with #end. jacare-when can gate whole screens.', 'Feche com #end. jacare-when pode filtrar telas.', 'Cierra con #end. jacare-when puede filtrar pantallas.'),
      code: `#if state() === 'loading'
  <p>Loading…</p>
#elif state() === 'error'
  <p>Error</p>
#else
  <p>Ready</p>
#end`,
      questions: [
        q(L('#if shows the block when…', '#if mostra o bloco quando…', '#if muestra el bloque cuando…'), [
          ['a', L('The expression is truthy', 'A expressão é truthy', 'La expresión es truthy')],
          ['b', L('Always', 'Sempre', 'Siempre')],
          ['c', L('Only on SSR', 'Só no SSR', 'Solo en SSR')],
        ], 'a'),
        q(L('Closing token is…', 'Token de fechamento é…', 'El token de cierre es…'), [
          ['a', L('#end', '#end', '#end')],
          ['b', L('/#if', '/#if', '/#if')],
          ['c', L('</if>', '</if>', '</if>')],
        ], 'a'),
        q(L('jacare-when is for…', 'jacare-when serve para…', 'jacare-when sirve para…'), [
          ['a', L('Conditional screen visibility / gates', 'Visibilidade condicional de tela', 'Visibilidad condicional de pantalla')],
          ['b', L('Cron jobs', 'Cron jobs', 'Cron jobs')],
          ['c', L('npm scripts', 'scripts npm', 'scripts npm')],
        ], 'a'),
      ],
    },
    {
      id: 'flow-case',
      unitId: 'flow',
      lab: '/case',
      xp: 10,
      title: L('#case / #when', '#case / #when', '#case / #when'),
      tip: L('Match a value without long #elif chains.', 'Combine um valor sem cadeias longas de #elif.', 'Empareja un valor sin cadenas largas de #elif.'),
      code: `#case status()
  #when 'ok'
    <p>OK</p>
  #when 'err'
    <p>Err</p>
  #else
    <p>…</p>
#end`,
      questions: [
        q(L('#case is best for…', '#case é melhor para…', '#case es mejor para…'), [
          ['a', L('Matching discrete values', 'Combinar valores discretos', 'Emparejar valores discretos')],
          ['b', L('HTTP streaming', 'Streaming HTTP', 'Streaming HTTP')],
          ['c', L('Replacing createNav', 'Substituir createNav', 'Reemplazar createNav')],
        ], 'a'),
        q(L('#when branches are…', 'ramos #when são…', 'ramas #when son…'), [
          ['a', L('Arms of the case', 'Braços do case', 'Brazos del case')],
          ['b', L('CSS media queries', 'Media queries CSS', 'Media queries CSS')],
          ['c', L('npm workspaces', 'workspaces npm', 'workspaces npm')],
        ], 'a'),
        q(L('Lab lesson path…', 'Rota no Lab…', 'Ruta en el Lab…'), [
          ['a', L('/case', '/case', '/case')],
          ['b', L('/redux', '/redux', '/redux')],
          ['c', L('/hooks', '/hooks', '/hooks')],
        ], 'a'),
      ],
    },
    {
      id: 'flow-for',
      unitId: 'flow',
      lab: '/for',
      xp: 12,
      title: L('#for keyed lists', '#for listas com chave', '#for listas con clave'),
      tip: L('Always pass a stable key: (item.id).', 'Sempre passe chave estável: (item.id).', 'Siempre pasa clave estable: (item.id).'),
      code: `#for items as item (item.id)
  <li>\${item.name}</li>
#end`,
      questions: [
        q(L('#for needs…', '#for precisa de…', '#for necesita…'), [
          ['a', L('A stable key expression', 'Uma expressão de chave estável', 'Una expresión de clave estable')],
          ['b', L('React.createElement', 'React.createElement', 'React.createElement')],
          ['c', L('No key ever', 'Nunca chave', 'Nunca clave')],
        ], 'a'),
        q(L('Windowed #for is…', '#for windowed é…', '#for windowed es…'), [
          ['a', L('A silo / P3 — not required for Learning', 'Silo / P3 — não exigido no Learning', 'Silo / P3 — no requerido en Learning')],
          ['b', L('The default', 'O default', 'El default')],
          ['c', L('Required for Mesh', 'Obrigatório para Mesh', 'Obligatorio para Mesh')],
        ], 'a'),
        q(L('Duplicate keys can…', 'Chaves duplicadas podem…', 'Claves duplicadas pueden…'), [
          ['a', L('Orphan DOM nodes', 'Órfãos no DOM', 'Huérfanos en el DOM')],
          ['b', L('Speed up SSR', 'Acelerar SSR', 'Acelerar SSR')],
          ['c', L('Create bags', 'Criar bags', 'Crear bags')],
        ], 'a'),
      ],
    },
  ],
}
