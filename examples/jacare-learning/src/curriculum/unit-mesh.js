import { L, q } from './helpers.js'

export const unitMesh = {
  id: 'mesh',
  order: 3,
  title: L('Pulse Mesh', 'Pulse Mesh', 'Pulse Mesh'),
  blurb: L('createBag + ${@bag/key} — Lab /bag', 'createBag + ${@bag/key} — Lab /bag', 'createBag + ${@bag/key} — Lab /bag'),
  lab: ['/bag'],
  lessons: [
    {
      id: 'mesh-bag',
      unitId: 'mesh',
      lab: '/bag',
      xp: 12,
      title: L('createBag', 'createBag', 'createBag'),
      tip: L('Bags share state across screens without providers.', 'Bags compartilham estado entre telas sem providers.', 'Bags comparten estado entre pantallas sin providers.'),
      code: `import { createBag, pulse, ripple } from '@jacare/core'

export const cart = createBag('cart', () => {
  const count = pulse(0)
  return {
    count,
    add: () => ripple(() => count.update((n) => n + 1)),
  }
})`,
      questions: [
        q(L('createBag is for…', 'createBag serve para…', 'createBag sirve para…'), [
          ['a', L('Shared reactive modules (Mesh)', 'Módulos reativos compartilhados (Mesh)', 'Módulos reactivos compartidos (Mesh)')],
          ['b', L('Pinia stores', 'Stores Pinia', 'Stores Pinia')],
          ['c', L('CSS modules', 'CSS modules', 'CSS modules')],
        ], 'a'),
        q(L('Do you need a Provider?', 'Precisa de Provider?', '¿Necesitas Provider?'), [
          ['a', L('Yes, always', 'Sim, sempre', 'Sí, siempre')],
          ['b', L('No — import the bag', 'Não — importe o bag', 'No — importa el bag')],
          ['c', L('Only with React', 'Só com React', 'Solo con React')],
        ], 'b'),
        q(L('ripple is used to…', 'ripple serve para…', 'ripple sirve para…'), [
          ['a', L('Batch writes from events', 'Agrupar writes a partir de eventos', 'Agrupar writes desde eventos')],
          ['b', L('Animate CSS', 'Animar CSS', 'Animar CSS')],
          ['c', L('Fetch HTTP', 'Fazer HTTP', 'Hacer HTTP')],
        ], 'a'),
      ],
    },
    {
      id: 'mesh-address',
      unitId: 'mesh',
      lab: '/bag',
      xp: 12,
      title: L('${@bag/key} address', 'Endereço ${@bag/key}', 'Dirección ${@bag/key}'),
      tip: L('Template sugar for getBag("bag")?.key', 'Sugar de template para getBag("bag")?.key', 'Sugar de template para getBag("bag")?.key'),
      code: `<p>Itens: \${@cart/count}</p>`,
      questions: [
        q(L('${@cart/count} reads…', '${@cart/count} lê…', '${@cart/count} lee…'), [
          ['a', L('cart bag’s count pulse', 'pulse count do bag cart', 'pulse count del bag cart')],
          ['b', L('sessionStorage', 'sessionStorage', 'sessionStorage')],
          ['c', L('A CSS variable', 'Uma variável CSS', 'Una variable CSS')],
        ], 'a'),
        q(L('Reserved bag ids include…', 'Ids de bag reservados incluem…', 'Ids de bag reservados incluyen…'), [
          ['a', L('route and search', 'route e search', 'route y search')],
          ['b', L('react and vue', 'react e vue', 'react y vue')],
          ['c', L('window and document', 'window e document', 'window y document')],
        ], 'a'),
        q(L('VS Code can…', 'O VS Code pode…', 'VS Code puede…'), [
          ['a', L('Hover Mesh addresses', 'Fazer hover em endereços Mesh', 'Hacer hover en direcciones Mesh')],
          ['b', L('Only lint Python', 'Só lintar Python', 'Solo lint de Python')],
          ['c', L('Replace createNav', 'Substituir createNav', 'Reemplazar createNav')],
        ], 'a'),
      ],
    },
    {
      id: 'mesh-links',
      unitId: 'mesh',
      lab: '/bag',
      xp: 12,
      title: L('Contract links', 'Links no contract', 'Links en el contract'),
      tip: L('links in export <contract> wire bags without imports.', 'links no export <contract> ligam bags sem imports.', 'links en export <contract> conectan bags sin imports.'),
      code: `export <contract>
  links: {
    cart: { bag: 'cart', mode: 'mirror' }
  }
</contract>`,
      questions: [
        q(L('Contract links connect…', 'links do contract conectam…', 'links del contract conectan…'), [
          ['a', L('Components to bags', 'Componentes a bags', 'Componentes a bags')],
          ['b', L('npm packages', 'pacotes npm', 'paquetes npm')],
          ['c', L('Docker networks', 'redes Docker', 'redes Docker')],
        ], 'a'),
        q(L('mode mirror means…', 'mode mirror significa…', 'mode mirror significa…'), [
          ['a', L('Two-way sync with the bag', 'Sync two-way com o bag', 'Sync bidireccional con el bag')],
          ['b', L('CSS reflection', 'Reflexo CSS', 'Reflexión CSS')],
          ['c', L('Delete the bag', 'Apagar o bag', 'Borrar el bag')],
        ], 'a'),
        q(L('Lab Mesh-in-30s is at…', 'Mesh em 30s no Lab está em…', 'Mesh en 30s en el Lab está en…'), [
          ['a', L('/bag (+ /bag/checkout)', '/bag (+ /bag/checkout)', '/bag (+ /bag/checkout)')],
          ['b', L('/ssr only', 'só /ssr', 'solo /ssr')],
          ['c', L('/ui only', 'só /ui', 'solo /ui')],
        ], 'a'),
      ],
    },
  ],
}
