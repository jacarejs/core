import { L, q } from './helpers.js'

export const unitForms = {
  id: 'forms',
  order: 8,
  title: L('Forms', 'Forms', 'Forms'),
  blurb: L('createForm · validate · dispose — Lab /forms', 'createForm · validate · dispose — Lab /forms', 'createForm · validate · dispose — Lab /forms'),
  lab: ['/forms'],
  lessons: [
    {
      id: 'forms-create',
      unitId: 'forms',
      lab: '/forms',
      xp: 12,
      title: L('createForm', 'createForm', 'createForm'),
      tip: L('Fields are pulses; bind-value=${form.fields.email}', 'Fields são pulses; bind-value=${form.fields.email}', 'Fields son pulses; bind-value=${form.fields.email}'),
      code: `const form = createForm({
  initial: { email: '' },
  validate(v) {
    if (!v.email.includes('@')) return { email: 'Invalid' }
  },
})`,
      questions: [
        q(L('createForm gives you…', 'createForm dá…', 'createForm da…'), [
          ['a', L('fields, errors, handleSubmit, dispose', 'fields, errors, handleSubmit, dispose', 'fields, errors, handleSubmit, dispose')],
          ['b', L('useFormState', 'useFormState', 'useFormState')],
          ['c', L('Redux Form', 'Redux Form', 'Redux Form')],
        ], 'a'),
        q(L('Number inputs keep…', 'inputs number mantêm…', 'inputs number mantienen…'), [
          ['a', L('Number pulses (not stringified)', 'pulses number (não string)', 'pulses number (no string)')],
          ['b', L('Always strings', 'Sempre strings', 'Siempre strings')],
          ['c', L('BigInt only', 'Só BigInt', 'Solo BigInt')],
        ], 'a'),
        q(L('Destructuring handleSubmit…', 'Desestruturar handleSubmit…', 'Desestructurar handleSubmit…'), [
          ['a', L('Is safe (no this binding footgun)', 'É seguro (sem footgun de this)', 'Es seguro (sin footgun de this)')],
          ['b', L('Always breaks', 'Sempre quebra', 'Siempre rompe')],
          ['c', L('Requires Vue', 'Exige Vue', 'Exige Vue')],
        ], 'a'),
      ],
    },
    {
      id: 'forms-submit',
      unitId: 'forms',
      lab: '/forms',
      xp: 12,
      title: L('Submit & errors', 'Submit e erros', 'Submit y errores'),
      tip: L('Show errors with role="alert" for a11y.', 'Mostre erros com role="alert" para a11y.', 'Muestra errores con role="alert" para a11y.'),
      code: `<form on-submit=\${form.handleSubmit(save)}>
  <input bind-value=\${form.fields.email} />
  <p role="alert">\${() => form.errors().email ?? ''}</p>
</form>`,
      questions: [
        q(L('handleSubmit wraps…', 'handleSubmit envolve…', 'handleSubmit envuelve…'), [
          ['a', L('Validate then your save fn', 'Validar depois sua fn save', 'Validar luego tu fn save')],
          ['b', L('fetch polyfill', 'polyfill de fetch', 'polyfill de fetch')],
          ['c', L('Vite HMR', 'Vite HMR', 'Vite HMR')],
        ], 'a'),
        q(L('form.errors() is…', 'form.errors() é…', 'form.errors() es…'), [
          ['a', L('A reactive map of field messages', 'Mapa reativo de mensagens', 'Mapa reactivo de mensajes')],
          ['b', L('A CSS class', 'Uma classe CSS', 'Una clase CSS')],
          ['c', L('process.exit', 'process.exit', 'process.exit')],
        ], 'a'),
        q(L('Iris cares about…', 'Iris se importa com…', 'Iris se preocupa por…'), [
          ['a', L('Keyboard, focus, ARIA on forms', 'Teclado, foco, ARIA em forms', 'Teclado, foco, ARIA en forms')],
          ['b', L('Only bundle size', 'Só tamanho do bundle', 'Solo tamaño del bundle')],
          ['c', L('Rust rewrites', 'Rewrites em Rust', 'Rewrites en Rust')],
        ], 'a'),
      ],
    },
    {
      id: 'forms-dispose',
      unitId: 'forms',
      lab: '/forms',
      xp: 10,
      title: L('dispose', 'dispose', 'dispose'),
      tip: L('Dynamic forms must call form.dispose().', 'Forms dinâmicos devem chamar form.dispose().', 'Forms dinámicos deben llamar form.dispose().'),
      code: `onUnmount(() => form.dispose())`,
      questions: [
        q(L('dispose stops…', 'dispose para…', 'dispose detiene…'), [
          ['a', L('Field effects / form computeds', 'Effects de field / computeds do form', 'Effects de field / computeds del form')],
          ['b', L('The whole browser', 'O browser inteiro', 'Todo el navegador')],
          ['c', L('npm install', 'npm install', 'npm install')],
        ], 'a'),
        q(L('Skip dispose on dynamic forms →', 'Pular dispose em forms dinâmicos →', 'Saltar dispose en forms dinámicos →'), [
          ['a', L('Leaks', 'Vazamentos', 'Fugas')],
          ['b', L('Faster HMR', 'HMR mais rápido', 'HMR más rápido')],
          ['c', L('Better SEO', 'SEO melhor', 'Mejor SEO')],
        ], 'a'),
        q(L('Lab forms lesson…', 'Lição forms no Lab…', 'Lección forms en el Lab…'), [
          ['a', L('/forms', '/forms', '/forms')],
          ['b', L('/webpack', '/webpack', '/webpack')],
          ['c', L('/docker', '/docker', '/docker')],
        ], 'a'),
      ],
    },
  ],
}

export const unitAdvanced = {
  id: 'advanced',
  order: 9,
  title: L('Advanced', 'Avançado', 'Avanzado'),
  blurb: L('lifecycle · why · SSR · island · tooling — Lab paths', 'lifecycle · why · SSR · island · tooling — rotas Lab', 'lifecycle · why · SSR · island · tooling — rutas Lab'),
  lab: ['/lifecycle', '/why', '/debug', '/ssr', '/island', '/tooling', '/helpers', '/i18n', '/ui', '/cookbook', '/playground'],
  lessons: [
    {
      id: 'adv-lifecycle',
      unitId: 'advanced',
      lab: '/lifecycle',
      xp: 12,
      title: L('Lifecycle & scope', 'Lifecycle e scope', 'Lifecycle y scope'),
      tip: L('createLifecycle · registerScope — Lab /lifecycle', 'createLifecycle · registerScope — Lab /lifecycle', 'createLifecycle · registerScope — Lab /lifecycle'),
      code: `import { createLifecycle, registerScope } from '@jacare/core'`,
      questions: [
        q(L('Lifecycle helpers manage…', 'Helpers de lifecycle gerem…', 'Helpers de lifecycle gestionan…'), [
          ['a', L('Mount / dispose ownership', 'Donos de mount / dispose', 'Dueños de mount / dispose')],
          ['b', L('npm versions', 'versões npm', 'versiones npm')],
          ['c', L('DNS', 'DNS', 'DNS')],
        ], 'a'),
        q(L('registerScope is for…', 'registerScope serve para…', 'registerScope sirve para…'), [
          ['a', L('Scoping reactive ownership', 'Escopo de ownership reativo', 'Alcance de ownership reactivo')],
          ['b', L('CSS @scope only', 'Só CSS @scope', 'Solo CSS @scope')],
          ['c', L('Chrome permissions', 'Permissões Chrome', 'Permisos Chrome')],
        ], 'a'),
        q(L('Lab path…', 'Rota Lab…', 'Ruta Lab…'), [
          ['a', L('/lifecycle', '/lifecycle', '/lifecycle')],
          ['b', L('/jquery', '/jquery', '/jquery')],
          ['c', L('/angular-js', '/angular-js', '/angular-js')],
        ], 'a'),
      ],
    },
    {
      id: 'adv-why',
      unitId: 'advanced',
      lab: '/why',
      xp: 12,
      title: L('why() · debug', 'why() · debug', 'why() · debug'),
      tip: L('$why, Why card, jacare why file:line — Lab /why · /debug', '$why, Why card, jacare why file:line — Lab /why · /debug', '$why, Why card, jacare why file:line — Lab /why · /debug'),
      code: `import { why } from '@jacare/core'
// or CLI: jacare why src/App.jcr:12
export <view>
  <debug />
</view>`,
      questions: [
        q(L('why() answers…', 'why() responde…', 'why() responde…'), [
          ['a', L('What caused this update / binding', 'O que causou este update / binding', 'Qué causó este update / binding')],
          ['b', L('npm audit', 'npm audit', 'npm audit')],
          ['c', L('Weather', 'Clima', 'Clima')],
        ], 'a'),
        q(L('<debug> shows…', '<debug> mostra…', '<debug> muestra…'), [
          ['a', L('An inspector for the view', 'Um inspetor da view', 'Un inspector de la view')],
          ['b', L('Production analytics', 'Analytics de produção', 'Analytics de producción')],
          ['c', L('Docker logs', 'Logs Docker', 'Logs Docker')],
        ], 'a'),
        q(L('jacare why file:line…', 'jacare why file:line…', 'jacare why file:line…'), [
          ['a', L('Prints Binding IR sites for that line', 'Imprime sites Binding IR da linha', 'Imprime sitios Binding IR de la línea')],
          ['b', L('Deletes the file', 'Apaga o arquivo', 'Borra el archivo')],
          ['c', L('Opens Twitter', 'Abre o Twitter', 'Abre Twitter')],
        ], 'a'),
      ],
    },
    {
      id: 'adv-ssr',
      unitId: 'advanced',
      lab: '/ssr',
      xp: 12,
      title: L('SSR · resume · bake', 'SSR · resume · bake', 'SSR · resume · bake'),
      tip: L('Honest contract: render/resume; jacare bake for HTML-by-URL.', 'Contrato honesto: render/resume; jacare bake para HTML-por-URL.', 'Contrato honesto: render/resume; jacare bake para HTML-por-URL.'),
      code: `import { render, resume } from '@jacare/core'
// CLI: jacare bake  → dist-bake/`,
      questions: [
        q(L('render() produces…', 'render() produz…', 'render() produce…'), [
          ['a', L('HTML (+ binding state for resume)', 'HTML (+ estado de binding para resume)', 'HTML (+ estado de binding para resume)')],
          ['b', L('A .ipa file', 'Um arquivo .ipa', 'Un archivo .ipa')],
          ['c', L('WebAssembly only', 'Só WebAssembly', 'Solo WebAssembly')],
        ], 'a'),
        q(L('jacare bake…', 'jacare bake…', 'jacare bake…'), [
          ['a', L('Writes static HTML per bake.routes', 'Escreve HTML estático por bake.routes', 'Escribe HTML estático por bake.routes')],
          ['b', L('Compiles Rust', 'Compila Rust', 'Compila Rust')],
          ['c', L('Starts DevTools', 'Inicia DevTools', 'Inicia DevTools')],
        ], 'a'),
        q(L('Lab /ssr should be…', 'Lab /ssr deve ser…', 'Lab /ssr debe ser…'), [
          ['a', L('Honest about what resume covers', 'Honesto sobre o que resume cobre', 'Honesto sobre lo que resume cubre')],
          ['b', L('A fake hydrate always', 'Sempre um hydrate falso', 'Siempre un hydrate falso')],
          ['c', L('Removed', 'Removido', 'Eliminado')],
        ], 'a'),
      ],
    },
    {
      id: 'adv-island',
      unitId: 'advanced',
      lab: '/island',
      xp: 12,
      title: L('Islands', 'Islands', 'Islands'),
      tip: L('mountIsland kit exists; Custom Elements E* stay silo.', 'kit mountIsland existe; Custom Elements E* ficam silo.', 'kit mountIsland existe; Custom Elements E* quedan silo.'),
      code: `import { mountIsland } from '@jacare/core/island'
mountIsland(el, Counter, { start: 1 })`,
      questions: [
        q(L('mountIsland is for…', 'mountIsland serve para…', 'mountIsland sirve para…'), [
          ['a', L('Embedding Jacaré widgets in other hosts', 'Embutir widgets Jacaré em outros hosts', 'Embutir widgets Jacaré en otros hosts')],
          ['b', L('Replacing createNav', 'Substituir createNav', 'Reemplazar createNav')],
          ['c', L('npm publish order', 'ordem de publish npm', 'orden de publish npm')],
        ], 'a'),
        q(L('Island Custom Elements…', 'Custom Elements de Island…', 'Custom Elements de Island…'), [
          ['a', L('Remain a silo for now', 'Continuam silo por agora', 'Siguen siendo silo por ahora')],
          ['b', L('Are mandatory', 'São obrigatórios', 'Son obligatorios')],
          ['c', L('Delete bags', 'Apagam bags', 'Borran bags')],
        ], 'a'),
        q(L('Live props use…', 'Props vivas usam…', 'Props vivas usan…'), [
          ['a', L('island.update(...)', 'island.update(...)', 'island.update(...)')],
          ['b', L('document.write', 'document.write', 'document.write')],
          ['c', L('location.reload always', 'sempre location.reload', 'siempre location.reload')],
        ], 'a'),
      ],
    },
    {
      id: 'adv-tooling',
      unitId: 'advanced',
      lab: '/tooling',
      xp: 12,
      title: L('Tooling', 'Tooling', 'Tooling'),
      tip: L('CLI · Vite · DevTools · VS Code — Lab /tooling · /helpers', 'CLI · Vite · DevTools · VS Code — Lab /tooling · /helpers', 'CLI · Vite · DevTools · VS Code — Lab /tooling · /helpers'),
      code: `jacare check
jacare check --bindings
jacare check --routes
jacare bake`,
      questions: [
        q(L('Vite plugin compiles…', 'Plugin Vite compila…', 'Plugin Vite compila…'), [
          ['a', L('.jcr on the fly', '.jcr on the fly', '.jcr on the fly')],
          ['b', L('Only Markdown', 'Só Markdown', 'Solo Markdown')],
          ['c', L('Java classfiles', 'classfiles Java', 'classfiles Java')],
        ], 'a'),
        q(L('@jacare/meta is…', '@jacare/meta é…', '@jacare/meta es…'), [
          ['a', L('Optional file-based routes', 'File routes opcionais', 'File routes opcionales')],
          ['b', L('The only allowed router', 'O único router permitido', 'El único router permitido')],
          ['c', L('A CSS framework', 'Um framework CSS', 'Un framework CSS')],
        ], 'a'),
        q(L('Import catalog lives in…', 'Catálogo de imports está em…', 'El catálogo de imports está en…'), [
          ['a', L('Lab /helpers (+ api.md §20)', 'Lab /helpers (+ api.md §20)', 'Lab /helpers (+ api.md §20)')],
          ['b', L('/docker only', 'só /docker', 'solo /docker')],
          ['c', L('/reddit', '/reddit', '/reddit')],
        ], 'a'),
      ],
    },
    {
      id: 'adv-i18n-ui',
      unitId: 'advanced',
      lab: '/i18n',
      xp: 10,
      title: L('i18n · @jacare/ui', 'i18n · @jacare/ui', 'i18n · @jacare/ui'),
      tip: L('Lab chrome uses createI18n — Learning teaches the idea with a small t().', 'Lab usa createI18n — Learning ensina a ideia com t() leve.', 'Lab usa createI18n — Learning enseña la idea con t() ligera.'),
      code: `import { createI18n } from '@jacare/ui/i18n'
createI18n({ locale: 'en', messages })`,
      questions: [
        q(L('Lab locales include…', 'Locales do Lab incluem…', 'Locales del Lab incluyen…'), [
          ['a', L('en · pt-BR · es', 'en · pt-BR · es', 'en · pt-BR · es')],
          ['b', L('Only Klingon', 'Só Klingon', 'Solo Klingon')],
          ['c', L('Binary', 'Binário', 'Binario')],
        ], 'a'),
        q(L('@jacare/ui is…', '@jacare/ui é…', '@jacare/ui es…'), [
          ['a', L('A companion kit (separate package)', 'Kit companheiro (pacote separado)', 'Kit compañero (paquete separado)')],
          ['b', L('Inside @jacare/core always', 'Sempre dentro de @jacare/core', 'Siempre dentro de @jacare/core')],
          ['c', L('Forbidden', 'Proibido', 'Prohibido')],
        ], 'a'),
        q(L('Playground / Studio…', 'Playground / Studio…', 'Playground / Studio…'), [
          ['a', L('Use new Function — only paste trusted code', 'Usam new Function — só cole código confiável', 'Usan new Function — solo pega código de confianza')],
          ['b', L('Are production sandboxes for strangers', 'São sandboxes de produção para estranhos', 'Son sandboxes de producción para extraños')],
          ['c', L('Replace jacare check', 'Substituem jacare check', 'Reemplazan jacare check')],
        ], 'a'),
      ],
    },
  ],
}
