import { L, q } from './helpers.js'

export const unitStart = {
  id: 'start',
  order: 1,
  title: L('Start', 'Início', 'Inicio'),
  blurb: L('Scaffold, module, language — Lab /quick-start · /module · /language', 'Scaffold, módulo, linguagem — Lab /quick-start · /module · /language', 'Scaffold, módulo, lenguaje — Lab /quick-start · /module · /language'),
  lab: ['/quick-start', '/module', '/language', '/typescript'],
  lessons: [
    {
      id: 'start-scaffold',
      unitId: 'start',
      lab: '/quick-start',
      xp: 10,
      title: L('Scaffold an app', 'Criar um app', 'Crear una app'),
      tip: L('npm create jacare@latest → jacare dev', 'npm create jacare@latest → jacare dev', 'npm create jacare@latest → jacare dev'),
      code: `npm create jacare@latest my-app
cd my-app && npm install
jacare dev`,
      questions: [
        q(L('What scaffolds a Jacaré app?', 'O que cria um app Jacaré?', '¿Qué crea una app Jacaré?'), [
          ['a', L('create-react-app', 'create-react-app', 'create-react-app')],
          ['b', L('npm create jacaré@latest / jacare new', 'npm create jacaré@latest / jacare new', 'npm create jacaré@latest / jacare new')],
          ['c', L('npx vue create', 'npx vue create', 'npx vue create')],
        ], 'b'),
        q(L('Default entry for Vite templates?', 'Entrada padrão dos templates Vite?', '¿Entrada por defecto de los templates Vite?'), [
          ['a', L('src/boot.js + .jcr screens', 'src/boot.js + telas .jcr', 'src/boot.js + pantallas .jcr')],
          ['b', L('main.tsx only', 'só main.tsx', 'solo main.tsx')],
          ['c', L('index.php', 'index.php', 'index.php')],
        ], 'a'),
        q(L('jacare check is for…', 'jacare check serve para…', 'jacare check sirve para…'), [
          ['a', L('Deploy to npm', 'Publicar no npm', 'Publicar en npm')],
          ['b', L('Validate .jcr + contracts', 'Validar .jcr + contracts', 'Validar .jcr + contracts')],
          ['c', L('Open Chrome', 'Abrir o Chrome', 'Abrir Chrome')],
        ], 'b'),
      ],
    },
    {
      id: 'start-module',
      unitId: 'start',
      lab: '/module',
      xp: 10,
      title: L('.jcr module shape', 'Formato do módulo .jcr', 'Forma del módulo .jcr'),
      tip: L('export <view> is the UI; script above is normal JS.', 'export <view> é a UI; o script acima é JS normal.', 'export <view> es la UI; el script arriba es JS normal.'),
      code: `import { pulse } from '@jacare/core'

const n = pulse(0)

export <view>
  <p>\${n}</p>
</view>

export <style>
  p { color: green; }
</style>`,
      questions: [
        q(L('Where does UI live?', 'Onde vive a UI?', '¿Dónde vive la UI?'), [
          ['a', L('export <view>', 'export <view>', 'export <view>')],
          ['b', L('render() in ReactDOM', 'render() no ReactDOM', 'render() en ReactDOM')],
          ['c', L('template.html only', 'só template.html', 'solo template.html')],
        ], 'a'),
        q(L('export <style> is…', 'export <style> é…', 'export <style> es…'), [
          ['a', L('Global CSS-in-JS runtime', 'CSS-in-JS global em runtime', 'CSS-in-JS global en runtime')],
          ['b', L('Scoped styles for the module', 'Estilos com escopo do módulo', 'Estilos con alcance del módulo')],
          ['c', L('A Tailwind plugin', 'Um plugin Tailwind', 'Un plugin Tailwind')],
        ], 'b'),
        q(L('Jacaré avoids…', 'O Jacaré evita…', 'Jacaré evita…'), [
          ['a', L('Signals', 'Signals', 'Signals')],
          ['b', L('A virtual DOM', 'Um virtual DOM', 'Un virtual DOM')],
          ['c', L('Templates', 'Templates', 'Templates')],
        ], 'b'),
      ],
    },
    {
      id: 'start-language',
      unitId: 'start',
      lab: '/language',
      xp: 12,
      title: L('Reserved words', 'Palavras reservadas', 'Palabras reservadas'),
      tip: L('Lab /language lists binds, directives, jacare-* attrs.', 'Lab /language lista binds, diretivas, attrs jacare-*.', 'Lab /language lista binds, directivas, attrs jacare-*.'),
      code: `#if ready
  <p>Go</p>
#end

#for items as item (item.id)
  <li>\${item.name}</li>
#end

<a jacare-go="/about" href="/about">About</a>`,
      questions: [
        q(L('How do you close #if?', 'Como fechar #if?', '¿Cómo cerrar #if?'), [
          ['a', L('</if>', '</if>', '</if>')],
          ['b', L('#end', '#end', '#end')],
          ['c', L('{/if}', '{/if}', '{/if}')],
        ], 'b'),
        q(L('jacare-go is for…', 'jacare-go serve para…', 'jacare-go sirve para…'), [
          ['a', L('Navigation inside createNav', 'Navegação no createNav', 'Navegación en createNav')],
          ['b', L('HTTP POST', 'HTTP POST', 'HTTP POST')],
          ['c', L('CSS modules', 'CSS modules', 'CSS modules')],
        ], 'a'),
        q(L('Contract block key for props?', 'Chave de contract para props?', '¿Clave de contract para props?'), [
          ['a', L('inputs', 'inputs', 'inputs')],
          ['b', L('props', 'props', 'props')],
          ['c', L('defineProps', 'defineProps', 'defineProps')],
        ], 'b'),
      ],
    },
    {
      id: 'start-typescript',
      unitId: 'start',
      lab: '/typescript',
      xp: 10,
      title: L('TypeScript in .jcr', 'TypeScript em .jcr', 'TypeScript en .jcr'),
      tip: L('// @jacare-ts enables checking — Lab /typescript', '// @jacare-ts ativa checagem — Lab /typescript', '// @jacare-ts activa la comprobación — Lab /typescript'),
      code: `// @jacare-ts
import { pulse } from '@jacare/core'

const count: ReturnType<typeof pulse<number>> = pulse(0)`,
      questions: [
        q(L('TS in .jcr is…', 'TS em .jcr é…', 'TS en .jcr es…'), [
          ['a', L('Required for every file', 'Obrigatório em todo arquivo', 'Obligatorio en todo archivo')],
          ['b', L('Opt-in with // @jacare-ts', 'Opt-in com // @jacare-ts', 'Opt-in con // @jacare-ts')],
          ['c', L('Impossible', 'Impossível', 'Imposible')],
        ], 'b'),
        q(L('Jacaré’s default language?', 'Linguagem padrão do Jacaré?', '¿Lenguaje por defecto de Jacaré?'), [
          ['a', L('Plain JS + .jcr', 'JS puro + .jcr', 'JS puro + .jcr')],
          ['b', L('Only TSX', 'Só TSX', 'Solo TSX')],
          ['c', L('Python', 'Python', 'Python')],
        ], 'a'),
        q(L('Types should…', 'Tipos devem…', 'Los tipos deben…'), [
          ['a', L('Replace the template', 'Substituir o template', 'Reemplazar el template')],
          ['b', L('Help without a second mental model', 'Ajudar sem segundo modelo mental', 'Ayudar sin un segundo modelo mental')],
          ['c', L('Force hooks', 'Forçar hooks', 'Forzar hooks')],
        ], 'b'),
      ],
    },
  ],
}
