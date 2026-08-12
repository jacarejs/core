import { L, q } from './helpers.js'

/** Extra questions appended per lesson (keeps unit files lean). */
export const EXTRA_QUESTIONS = {
  'start-scaffold': [
    q(L('After scaffold, local server is usually…', 'Depois do scaffold, o server local costuma ser…', 'Después del scaffold, el server local suele ser…'), [
      ['a', L('jacare dev / Vite', 'jacare dev / Vite', 'jacare dev / Vite')],
      ['b', L('php -S only', 'só php -S', 'solo php -S')],
      ['c', L('docker compose up mysql', 'docker compose up mysql', 'docker compose up mysql')],
    ], 'a'),
    q(L('create jacare@latest gives you…', 'create jacare@latest te dá…', 'create jacare@latest te da…'), [
      ['a', L('A blank C Makefile', 'Um Makefile C vazio', 'Un Makefile C vacío')],
      ['b', L('A starter with boot + routes', 'Um starter com boot + rotas', 'Un starter con boot + rutas')],
      ['c', L('Only a README', 'Só um README', 'Solo un README')],
    ], 'b'),
  ],
  'start-module': [
    q(L('Script above export <view> is…', 'O script acima de export <view> é…', 'El script encima de export <view> es…'), [
      ['a', L('Normal JS/TS module code', 'Código JS/TS normal do módulo', 'Código JS/TS normal del módulo')],
      ['b', L('Forbidden', 'Proibido', 'Prohibido')],
      ['c', L('Only CSS', 'Só CSS', 'Solo CSS')],
    ], 'a'),
    q(L('One .jcr file typically exports…', 'Um .jcr costuma exportar…', 'Un .jcr suele exportar…'), [
      ['a', L('view (+ optional style/contract)', 'view (+ style/contract opcional)', 'view (+ style/contract opcional)')],
      ['b', L('Twelve React roots', 'Doze roots React', 'Doce roots React')],
      ['c', L('A SQL schema', 'Um schema SQL', 'Un schema SQL')],
    ], 'a'),
  ],
  'start-language': [
    q(L('#for needs a closing…', '#for precisa fechar com…', '#for necesita cerrar con…'), [
      ['a', L('#end', '#end', '#end')],
      ['b', L('</for>', '</for>', '</for>')],
      ['c', L('{/each}', '{/each}', '{/each}')],
    ], 'a'),
    q(L('Mesh address sugar looks like…', 'Sugar de endereço Mesh parece…', 'El sugar de dirección Mesh parece…'), [
      ['a', L('@bag/key', '@bag/key', '@bag/key')],
      ['b', L('@@redux', '@@redux', '@@redux')],
      ['c', L('#bag.key', '#bag.key', '#bag.key')],
    ], 'a'),
  ],
  'start-typescript': [
    q(L('Without // @jacare-ts, .jcr is…', 'Sem // @jacare-ts, .jcr é…', 'Sin // @jacare-ts, .jcr es…'), [
      ['a', L('Still valid plain JS', 'Ainda JS válido', 'Sigue siendo JS válido')],
      ['b', L('Rejected by Vite', 'Rejeitado pelo Vite', 'Rechazado por Vite')],
      ['c', L('Compiled as Python', 'Compilado como Python', 'Compilado como Python')],
    ], 'a'),
    q(L('pulse<number> helps…', 'pulse<number> ajuda a…', 'pulse<number> ayuda a…'), [
      ['a', L('Type the signal value', 'Tipar o valor do signal', 'Tipar el valor del signal')],
      ['b', L('Skip the template', 'Pular o template', 'Saltar el template')],
      ['c', L('Disable reactivity', 'Desligar reatividade', 'Apagar reactividad')],
    ], 'a'),
  ],
  'rx-pulse': [
    q(L('Reading pulse() inside a template…', 'Ler pulse() no template…', 'Leer pulse() en el template…'), [
      ['a', L('Tracks dependencies', 'Rastreia dependências', 'Rastrea dependencias')],
      ['b', L('Clones the DOM tree', 'Clona a árvore DOM', 'Clona el árbol DOM')],
      ['c', L('Writes to disk', 'Grava no disco', 'Escribe en disco')],
    ], 'a'),
    q(L('pulse(0) initial value is…', 'O valor inicial de pulse(0) é…', 'El valor inicial de pulse(0) es…'), [
      ['a', L('0', '0', '0')],
      ['b', L('undefined always', 'sempre undefined', 'siempre undefined')],
      ['c', L('a Promise', 'uma Promise', 'una Promise')],
    ], 'a'),
  ],
  'rx-derive': [
    q(L('derive recomputes when…', 'derive recalcula quando…', 'derive recalcula cuando…'), [
      ['a', L('Its dependencies change', 'Suas dependências mudam', 'Sus dependencias cambian')],
      ['b', L('You press F5 only', 'Só ao apertar F5', 'Solo al pulsar F5')],
      ['c', L('CSS loads', 'O CSS carrega', 'Carga el CSS')],
    ], 'a'),
    q(L('Prefer derive over…', 'Prefira derive em vez de…', 'Prefiere derive en vez de…'), [
      ['a', L('Duplicating derived state in another pulse', 'Duplicar estado derivado noutro pulse', 'Duplicar estado derivado en otro pulse')],
      ['b', L('Reading pulses', 'Ler pulses', 'Leer pulses')],
      ['c', L('Templates', 'Templates', 'Templates')],
    ], 'a'),
  ],
  'rx-effect': [
    q(L('effect cleanup runs…', 'O cleanup do effect roda…', 'El cleanup del effect corre…'), [
      ['a', L('Before re-run / on dispose', 'Antes de re-rodar / no dispose', 'Antes de re-ejecutar / al dispose')],
      ['b', L('Only on server boot', 'Só no boot do server', 'Solo al arrancar el server')],
      ['c', L('Never', 'Nunca', 'Nunca')],
    ], 'a'),
    q(L('Effects are for…', 'Effects servem para…', 'Los effects sirven para…'), [
      ['a', L('Side effects (not rendering HTML)', 'Efeitos colaterais (não renderizar HTML)', 'Efectos secundarios (no renderizar HTML)')],
      ['b', L('Replacing #for', 'Substituir #for', 'Reemplazar #for')],
      ['c', L('Compiling CSS', 'Compilar CSS', 'Compilar CSS')],
    ], 'a'),
  ],
  'rx-batch': [
    q(L('ripple is the bag-friendly…', 'ripple é o … amigável a bags', 'ripple es el … amigable con bags'), [
      ['a', L('batch wrapper', 'wrapper de batch', 'wrapper de batch')],
      ['b', L('HTTP client', 'cliente HTTP', 'cliente HTTP')],
      ['c', L('CSS reset', 'CSS reset', 'CSS reset')],
    ], 'a'),
    q(L('Without batch, two sets may…', 'Sem batch, dois sets podem…', 'Sin batch, dos sets pueden…'), [
      ['a', L('Flush twice', 'Disparar duas vezes', 'Disparar dos veces')],
      ['b', L('Delete the bag', 'Apagar o bag', 'Borrar el bag')],
      ['c', L('Skip the compiler', 'Pular o compiler', 'Saltar el compiler')],
    ], 'a'),
  ],
  'mesh-bag': [
    q(L('createBag factory runs…', 'A factory do createBag roda…', 'La factory de createBag corre…'), [
      ['a', L('Lazily on first property access', 'Preguiçosa no 1º acesso a propriedade', 'Perezosa en el 1º acceso a propiedad')],
      ['b', L('Every animation frame', 'Em todo frame de animação', 'En cada frame de animación')],
      ['c', L('Only in SSR', 'Só no SSR', 'Solo en SSR')],
    ], 'a'),
    q(L('Bag ids should be…', 'Ids de bag devem ser…', 'Los ids de bag deben ser…'), [
      ['a', L('Stable unique strings', 'Strings estáveis e únicas', 'Strings estables y únicas')],
      ['b', L('Random each render', 'Aleatórias a cada render', 'Aleatorias en cada render')],
      ['c', L('Empty', 'Vazias', 'Vacías')],
    ], 'a'),
  ],
  'mesh-address': [
    q(L('${@cart/total} binds…', '${@cart/total} liga…', '${@cart/total} liga…'), [
      ['a', L('A published bag cell', 'Uma cell publicada do bag', 'Una cell publicada del bag')],
      ['b', L('window.location only', 'só window.location', 'solo window.location')],
      ['c', L('localStorage keys', 'chaves do localStorage', 'claves de localStorage')],
    ], 'a'),
    q(L('getBag(id) returns…', 'getBag(id) retorna…', 'getBag(id) devuelve…'), [
      ['a', L('The bag handle / undefined', 'O handle do bag / undefined', 'El handle del bag / undefined')],
      ['b', L('A CSS class', 'Uma classe CSS', 'Una clase CSS')],
      ['c', L('Always null', 'Sempre null', 'Siempre null')],
    ], 'a'),
  ],
  'mesh-links': [
    q(L('export <contract> links wire…', 'links no export <contract> ligam…', 'links en export <contract> conectan…'), [
      ['a', L('Bag ports without importing the bag', 'Ports do bag sem importar o bag', 'Ports del bag sin importar el bag')],
      ['b', L('Only npm packages', 'Só pacotes npm', 'Solo paquetes npm')],
      ['c', L('SQL foreign keys', 'FKs de SQL', 'FKs de SQL')],
    ], 'a'),
    q(L('link mode: read means…', 'mode: read significa…', 'mode: read significa…'), [
      ['a', L('Consume a bag cell', 'Consumir uma cell do bag', 'Consumir una cell del bag')],
      ['b', L('Delete the bag', 'Apagar o bag', 'Borrar el bag')],
      ['c', L('Force SSR off', 'Forçar SSR off', 'Forzar SSR off')],
    ], 'a'),
  ],
  'tpl-text': [
    q(L('${expr} in text nodes…', '${expr} em nós de texto…', '${expr} en nodos de texto…'), [
      ['a', L('Updates when reactive deps change', 'Atualiza quando deps reativas mudam', 'Actualiza cuando cambian deps reactivas')],
      ['b', L('Is compile-time only', 'É só compile-time', 'Es solo compile-time')],
      ['c', L('Requires innerHTML', 'Exige innerHTML', 'Exige innerHTML')],
    ], 'a'),
    q(L('Arrow ${() => x} is useful to…', 'Arrow ${() => x} serve para…', 'Arrow ${() => x} sirve para…'), [
      ['a', L('Capture loop locals', 'Capturar locals do loop', 'Capturar locals del loop')],
      ['b', L('Disable the compiler', 'Desligar o compiler', 'Apagar el compiler')],
      ['c', L('Load images', 'Carregar imagens', 'Cargar imágenes')],
    ], 'a'),
  ],
  'tpl-bind': [
    q(L('class-active=${cond} toggles…', 'class-active=${cond} alterna…', 'class-active=${cond} alterna…'), [
      ['a', L('The CSS class "active"', 'A classe CSS "active"', 'La clase CSS "active"')],
      ['b', L('The whole document', 'O documento inteiro', 'Todo el documento')],
      ['c', L('npm scripts', 'scripts npm', 'scripts npm')],
    ], 'a'),
    q(L(':href=${url} is a…', ':href=${url} é um…', ':href=${url} es un…'), [
      ['a', L('Dynamic attribute binding', 'Bind dinâmico de atributo', 'Bind dinámico de atributo')],
      ['b', L('Static string only', 'Só string estática', 'Solo string estática')],
      ['c', L('Router plugin', 'Plugin de router', 'Plugin de router')],
    ], 'a'),
  ],
  'tpl-events': [
    q(L('on-click=${handler} passes…', 'on-click=${handler} passa…', 'on-click=${handler} pasa…'), [
      ['a', L('A function to call on click', 'Uma função a chamar no click', 'Una función a llamar al click')],
      ['b', L('A CSS selector', 'Um seletor CSS', 'Un selector CSS')],
      ['c', L('A bag id string only', 'Só uma string de bag id', 'Solo un string de bag id')],
    ], 'a'),
    q(L('Event handlers should…', 'Handlers de evento devem…', 'Los handlers de evento deben…'), [
      ['a', L('Update state via pulse/ripple', 'Atualizar estado via pulse/ripple', 'Actualizar estado vía pulse/ripple')],
      ['b', L('Mutate the template AST', 'Mutar o AST do template', 'Mutar el AST del template')],
      ['c', L('Block the compiler', 'Bloquear o compiler', 'Bloquear el compiler')],
    ], 'a'),
  ],
  'flow-if': [
    q(L('#elif chains after…', '#elif encadeia depois de…', '#elif encadena después de…'), [
      ['a', L('#if', '#if', '#if')],
      ['b', L('#for only', 'só #for', 'solo #for')],
      ['c', L('export <style>', 'export <style>', 'export <style>')],
    ], 'a'),
    q(L('A truthy pulse function without () in #if is…', 'Uma função pulse truthy sem () no #if é…', 'Una función pulse truthy sin () en #if es…'), [
      ['a', L('A common footgun — call it', 'Uma armadilha comum — chame-a', 'Una trampa común — llámala')],
      ['b', L('Required syntax', 'Sintaxe obrigatória', 'Sintaxis obligatoria')],
      ['c', L('Impossible', 'Impossível', 'Imposible')],
    ], 'a'),
  ],
  'flow-case': [
    q(L('#case compares with…', '#case compara com…', '#case compara con…'), [
      ['a', L('Object.is-style matching', 'Matching estilo Object.is', 'Matching estilo Object.is')],
      ['b', L('Regex only', 'Só regex', 'Solo regex')],
      ['c', L('SQL LIKE', 'SQL LIKE', 'SQL LIKE')],
    ], 'a'),
    q(L('#case ends with…', '#case fecha com…', '#case cierra con…'), [
      ['a', L('#end', '#end', '#end')],
      ['b', L('</switch>', '</switch>', '</switch>')],
      ['c', L('#stop', '#stop', '#stop')],
    ], 'a'),
  ],
  'flow-for': [
    q(L('Keyed #for helps…', '#for com key ajuda a…', '#for con key ayuda a…'), [
      ['a', L('Stable list reconciliation', 'Reconciliar listas com estabilidade', 'Reconciliar listas con estabilidad')],
      ['b', L('Skip reactivity', 'Pular reatividade', 'Saltar reactividad')],
      ['c', L('Hide the bag', 'Esconder o bag', 'Ocultar el bag')],
    ], 'a'),
    q(L('#for source should return…', 'A source do #for deve retornar…', 'La source del #for debe devolver…'), [
      ['a', L('An iterable / array', 'Um iterável / array', 'Un iterable / array')],
      ['b', L('A CSS rule', 'Uma regra CSS', 'Una regla CSS')],
      ['c', L('A boolean only', 'Só um boolean', 'Solo un boolean')],
    ], 'a'),
  ],
  'cmp-props': [
    q(L('Component props arrive as…', 'Props do component chegam como…', 'Props del component llegan como…'), [
      ['a', L('Declared contract inputs', 'Inputs do contract', 'Inputs del contract')],
      ['b', L('window globals', 'globals de window', 'globals de window')],
      ['c', L('CSS variables only', 'só CSS variables', 'solo CSS variables')],
    ], 'a'),
    q(L('Passing :title=${x} sets…', 'Passar :title=${x} define…', 'Pasar :title=${x} define…'), [
      ['a', L('A dynamic prop', 'Uma prop dinâmica', 'Una prop dinámica')],
      ['b', L('The document title always', 'Sempre o title do document', 'Siempre el title del document')],
      ['c', L('npm name', 'nome npm', 'nombre npm')],
    ], 'a'),
  ],
  'cmp-contract': [
    q(L('export <contract> documents…', 'export <contract> documenta…', 'export <contract> documenta…'), [
      ['a', L('props / pulses / links', 'props / pulses / links', 'props / pulses / links')],
      ['b', L('Only webpack loaders', 'Só loaders webpack', 'Solo loaders webpack')],
      ['c', L('Docker ports', 'Portas Docker', 'Puertos Docker')],
    ], 'a'),
    q(L('Contract checks run via…', 'Checagens de contract rodam via…', 'Chequeos de contract corren vía…'), [
      ['a', L('jacare check / tooling', 'jacare check / tooling', 'jacare check / tooling')],
      ['b', L('Manual notepad', 'Bloco de notas manual', 'Bloc de notas manual')],
      ['c', L('CSS lint only', 'só CSS lint', 'solo CSS lint')],
    ], 'a'),
  ],
  'cmp-css': [
    q(L('export <style> scopes to…', 'export <style> tem escopo no…', 'export <style> tiene alcance en…'), [
      ['a', L('That module', 'Aquele módulo', 'Ese módulo')],
      ['b', L('Every site on the internet', 'Todo site na internet', 'Todo sitio en internet')],
      ['c', L('Only print media', 'Só media print', 'Solo media print')],
    ], 'a'),
    q(L('Prefer tokens from…', 'Prefira tokens de…', 'Prefiere tokens de…'), [
      ['a', L('Shared theme / Lab palette', 'Tema compartilhado / paleta Lab', 'Tema compartido / paleta Lab')],
      ['b', L('Random hex each click', 'Hex aleatório a cada click', 'Hex aleatorio en cada click')],
      ['c', L('Inline <font> tags', 'Tags <font> inline', 'Tags <font> inline')],
    ], 'a'),
  ],
  'nav-create': [
    q(L('createNav wires…', 'createNav conecta…', 'createNav conecta…'), [
      ['a', L('Routes + shell frame', 'Rotas + frame do shell', 'Rutas + frame del shell')],
      ['b', L('Only WebSockets', 'Só WebSockets', 'Solo WebSockets')],
      ['c', L('SQL migrations', 'Migrations SQL', 'Migrations SQL')],
    ], 'a'),
    q(L('lazy(() => import()) delays…', 'lazy(() => import()) atrasa…', 'lazy(() => import()) atrasa…'), [
      ['a', L('Loading the screen module', 'Carregar o módulo da tela', 'Cargar el módulo de la pantalla')],
      ['b', L('CSS forever', 'CSS para sempre', 'CSS para siempre')],
      ['c', L('createBag', 'createBag', 'createBag')],
    ], 'a'),
  ],
  'nav-go': [
    q(L('jacare-go="/x" navigates…', 'jacare-go="/x" navega…', 'jacare-go="/x" navega…'), [
      ['a', L('Inside the Jacaré nav', 'Dentro do nav Jacaré', 'Dentro del nav Jacaré')],
      ['b', L('To Google always', 'Sempre pro Google', 'Siempre a Google')],
      ['c', L('Only offline', 'Só offline', 'Solo offline')],
    ], 'a'),
    q(L('createRoute reads…', 'createRoute lê…', 'createRoute lee…'), [
      ['a', L('Active path params', 'Params do path ativo', 'Params del path activo')],
      ['b', L('GPU shaders', 'Shaders da GPU', 'Shaders de la GPU')],
      ['c', L('npm lockfiles', 'lockfiles npm', 'lockfiles npm')],
    ], 'a'),
  ],
  'nav-search': [
    q(L('@search/key is for…', '@search/key serve para…', '@search/key sirve para…'), [
      ['a', L('Query string values', 'Valores da query string', 'Valores del query string')],
      ['b', L('Bag mesh cells', 'Cells do mesh de bags', 'Cells del mesh de bags')],
      ['c', L('Font files', 'Arquivos de fonte', 'Archivos de fuente')],
    ], 'a'),
    q(L('Search updates should…', 'Updates de search devem…', 'Updates de search deben…'), [
      ['a', L('Stay reactive to the URL', 'Ficar reativos à URL', 'Quedar reactivos a la URL')],
      ['b', L('Ignore the address bar', 'Ignorar a barra de endereço', 'Ignorar la barra de dirección')],
      ['c', L('Clear localStorage', 'Limpar localStorage', 'Limpiar localStorage')],
    ], 'a'),
  ],
  'forms-create': [
    q(L('createForm tracks…', 'createForm rastreia…', 'createForm rastrea…'), [
      ['a', L('Field values + submit state', 'Valores de campos + estado de submit', 'Valores de campos + estado de submit')],
      ['b', L('Only canvas pixels', 'Só pixels de canvas', 'Solo píxeles de canvas')],
      ['c', L('Docker volumes', 'Volumes Docker', 'Volúmenes Docker')],
    ], 'a'),
    q(L('bind-value connects…', 'bind-value conecta…', 'bind-value conecta…'), [
      ['a', L('Input ↔ pulse/form field', 'Input ↔ pulse/campo do form', 'Input ↔ pulse/campo del form')],
      ['b', L('Two CSS files', 'Dois arquivos CSS', 'Dos archivos CSS')],
      ['c', L('Git remotes', 'Remotes git', 'Remotes git')],
    ], 'a'),
  ],
  'forms-submit': [
    q(L('onSubmit should…', 'onSubmit deve…', 'onSubmit debe…'), [
      ['a', L('Validate then act', 'Validar e agir', 'Validar y actuar')],
      ['b', L('Delete the route map', 'Apagar o mapa de rotas', 'Borrar el mapa de rutas')],
      ['c', L('Disable pulses forever', 'Desligar pulses para sempre', 'Apagar pulses para siempre')],
    ], 'a'),
    q(L('Prevent double submit with…', 'Evite double submit com…', 'Evita double submit con…'), [
      ['a', L('Busy / disabled state', 'Estado busy / disabled', 'Estado busy / disabled')],
      ['b', L('More #for loops', 'Mais #for', 'Más #for')],
      ['c', L('Removing #end', 'Removendo #end', 'Quitando #end')],
    ], 'a'),
  ],
  'forms-dispose': [
    q(L('Dispose cleans…', 'Dispose limpa…', 'Dispose limpia…'), [
      ['a', L('Subscriptions / listeners', 'Subscriptions / listeners', 'Subscriptions / listeners')],
      ['b', L('The npm registry', 'O registry npm', 'El registry npm')],
      ['c', L('Syne font files', 'Arquivos da fonte Syne', 'Archivos de la fuente Syne')],
    ], 'a'),
    q(L('Leave a form screen without dispose and you may…', 'Sair da tela sem dispose pode…', 'Salir de la pantalla sin dispose puede…'), [
      ['a', L('Leak listeners', 'Vazar listeners', 'Filtrar listeners')],
      ['b', L('Speed up Vite', 'Acelerar o Vite', 'Acelerar Vite')],
      ['c', L('Auto-publish bags', 'Publicar bags sozinho', 'Publicar bags solo')],
    ], 'a'),
  ],
  'adv-lifecycle': [
    q(L('createLifecycle hooks into…', 'createLifecycle encaixa em…', 'createLifecycle encaja en…'), [
      ['a', L('Mount / update / dispose moments', 'Momentos mount / update / dispose', 'Momentos mount / update / dispose')],
      ['b', L('Only CSS print', 'Só CSS print', 'Solo CSS print')],
      ['c', L('npm pack', 'npm pack', 'npm pack')],
    ], 'a'),
    q(L('registerScope is useful for…', 'registerScope serve para…', 'registerScope sirve para…'), [
      ['a', L('DevTools / shared context', 'DevTools / contexto compartilhado', 'DevTools / contexto compartido')],
      ['b', L('Replacing Vite', 'Substituir o Vite', 'Reemplazar Vite')],
      ['c', L('Hiding #if', 'Esconder #if', 'Ocultar #if')],
    ], 'a'),
  ],
  'adv-why': [
    q(L('why() helps debug…', 'why() ajuda a debugar…', 'why() ayuda a debuguear…'), [
      ['a', L('Why a pulse updated', 'Por que um pulse atualizou', 'Por qué un pulse actualizó')],
      ['b', L('DNS only', 'Só DNS', 'Solo DNS')],
      ['c', L('Font kerning', 'Kerning de fonte', 'Kerning de fuente')],
    ], 'a'),
    q(L('Prefer why over…', 'Prefira why em vez de…', 'Prefiere why en vez de…'), [
      ['a', L('Blind console.log spam', 'Spam cego de console.log', 'Spam ciego de console.log')],
      ['b', L('Reading the docs', 'Ler a docs', 'Leer la docs')],
      ['c', L('Using pulses', 'Usar pulses', 'Usar pulses')],
    ], 'a'),
  ],
  'adv-ssr': [
    q(L('resume attaches…', 'resume anexa…', 'resume anexa…'), [
      ['a', L('Listeners to server HTML', 'Listeners ao HTML do server', 'Listeners al HTML del server')],
      ['b', L('A second Vite', 'Um segundo Vite', 'Un segundo Vite')],
      ['c', L('Docker Swarm', 'Docker Swarm', 'Docker Swarm')],
    ], 'a'),
    q(L('Honest SSR docs admit…', 'Docs honestas de SSR admitem…', 'Docs honestas de SSR admiten…'), [
      ['a', L('What resume does and does not cover', 'O que resume cobre e o que não', 'Qué cubre resume y qué no')],
      ['b', L('Infinite free hosting', 'Hosting infinito grátis', 'Hosting infinito gratis')],
      ['c', L('No hydration ever', 'Nunca há hydration', 'Nunca hay hydration')],
    ], 'a'),
  ],
  'adv-island': [
    q(L('mountIsland embeds Jacaré into…', 'mountIsland embute Jacaré em…', 'mountIsland embebe Jacaré en…'), [
      ['a', L('A host app / foreign DOM node', 'Um app host / nó DOM externo', 'Una app host / nodo DOM externo')],
      ['b', L('Only WebGL', 'Só WebGL', 'Solo WebGL')],
      ['c', L('Excel macros', 'Macros do Excel', 'Macros de Excel')],
    ], 'a'),
    q(L('island.update refreshes…', 'island.update atualiza…', 'island.update actualiza…'), [
      ['a', L('Props without full remount', 'Props sem remount completo', 'Props sin remount completo')],
      ['b', L('The OS kernel', 'O kernel do OS', 'El kernel del OS')],
      ['c', L('npm cache only', 'só cache npm', 'solo cache npm')],
    ], 'a'),
  ],
  'adv-tooling': [
    q(L('jacare check validates…', 'jacare check valida…', 'jacare check valida…'), [
      ['a', L('.jcr + contracts', '.jcr + contracts', '.jcr + contracts')],
      ['b', L('Only JPEG EXIF', 'Só EXIF de JPEG', 'Solo EXIF de JPEG')],
      ['c', L('Bank passwords', 'Senhas de banco', 'Contraseñas de banco')],
    ], 'a'),
    q(L('Lookout / DevTools show…', 'Lookout / DevTools mostram…', 'Lookout / DevTools muestran…'), [
      ['a', L('Pulses, mesh, DOM binds', 'Pulses, mesh, binds DOM', 'Pulses, mesh, binds DOM')],
      ['b', L('Your iCloud photos', 'Suas fotos do iCloud', 'Tus fotos de iCloud')],
      ['c', L('GPU temperatures only', 'só temperaturas da GPU', 'solo temperaturas de la GPU')],
    ], 'a'),
  ],
  'adv-i18n-ui': [
    q(L('createI18n locale can…', 'O locale do createI18n pode…', 'El locale de createI18n puede…'), [
      ['a', L('Persist (e.g. localStorage)', 'Persistir (ex.: localStorage)', 'Persistir (p. ej. localStorage)')],
      ['b', L('Replace Vite', 'Substituir o Vite', 'Reemplazar Vite')],
      ['c', L('Disable #end', 'Desligar #end', 'Apagar #end')],
    ], 'a'),
    q(L('@jacare/ui pieces are…', 'Peças @jacare/ui são…', 'Piezas @jacare/ui son…'), [
      ['a', L('Reusable UI building blocks', 'Blocos de UI reutilizáveis', 'Bloques de UI reutilizables')],
      ['b', L('Database drivers', 'Drivers de banco', 'Drivers de base de datos')],
      ['c', L('Mandatory for every app', 'Obrigatórias em todo app', 'Obligatorias en toda app')],
    ], 'a'),
  ],
}
