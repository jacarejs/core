import { L, q } from './helpers.js'

export const unitReactivity = {
  id: 'reactivity',
  order: 2,
  title: L('Reactivity', 'Reatividade', 'Reactividad'),
  blurb: L('pulse · derive · effect · batch — Lab /reactivity', 'pulse · derive · effect · batch — Lab /reactivity', 'pulse · derive · effect · batch — Lab /reactivity'),
  lab: ['/reactivity'],
  lessons: [
    {
      id: 'rx-pulse',
      unitId: 'reactivity',
      lab: '/reactivity',
      xp: 12,
      title: L('pulse', 'pulse', 'pulse'),
      tip: L('Read with n(); write with n.set / n.update.', 'Leia com n(); escreva com n.set / n.update.', 'Lee con n(); escribe con n.set / n.update.'),
      code: `import { pulse } from '@jacare/core'
const n = pulse(0)
n.update((x) => x + 1)`,
      questions: [
        q(L('pulse(0) creates…', 'pulse(0) cria…', 'pulse(0) crea…'), [
          ['a', L('A Vue ref', 'Um ref Vue', 'Un ref de Vue')],
          ['b', L('A reactive cell read via n()', 'Célula reativa lida com n()', 'Celda reactiva leída con n()')],
          ['c', L('A Redux store', 'Um store Redux', 'Un store Redux')],
        ], 'b'),
        q(L('In the template, show n with…', 'No template, mostre n com…', 'En el template, muestra n con…'), [
          ['a', L('${n}', '${n}', '${n}')],
          ['b', L('usePulse(n)', 'usePulse(n)', 'usePulse(n)')],
          ['c', L('<Pulse value={n} />', '<Pulse value={n} />', '<Pulse value={n} />')],
        ], 'a'),
        q(L('signal is…', 'signal é…', 'signal es…'), [
          ['a', L('Forbidden', 'Proibido', 'Prohibido')],
          ['b', L('Alias of pulse (prefer pulse in docs)', 'Alias de pulse (prefira pulse na doc)', 'Alias de pulse (prefiere pulse en docs)')],
          ['c', L('A browser API only', 'Só API do browser', 'Solo API del navegador')],
        ], 'b'),
      ],
    },
    {
      id: 'rx-derive',
      unitId: 'reactivity',
      lab: '/reactivity',
      xp: 12,
      title: L('derive / computed', 'derive / computed', 'derive / computed'),
      tip: L('Re-runs only when dependencies change.', 'Só recalcula quando as deps mudam.', 'Solo recalcula cuando cambian las deps.'),
      code: `const n = pulse(2)
const doubled = derive(() => n() * 2)`,
      questions: [
        q(L('derive is for…', 'derive serve para…', 'derive sirve para…'), [
          ['a', L('HTTP cache', 'Cache HTTP', 'Caché HTTP')],
          ['b', L('Values computed from pulses', 'Valores calculados a partir de pulses', 'Valores calculados desde pulses')],
          ['c', L('CSS variables', 'Variáveis CSS', 'Variables CSS')],
        ], 'b'),
        q(L('If n is 2, doubled is…', 'Se n é 2, doubled é…', 'Si n es 2, doubled es…'), [
          ['a', L('2', '2', '2')],
          ['b', L('4', '4', '4')],
          ['c', L('undefined', 'undefined', 'undefined')],
        ], 'b'),
        q(L('computed is…', 'computed é…', 'computed es…'), [
          ['a', L('Alias of derive', 'Alias de derive', 'Alias de derive')],
          ['b', L('A React hook', 'Um hook React', 'Un hook React')],
          ['c', L('Only for SSR', 'Só para SSR', 'Solo para SSR')],
        ], 'a'),
      ],
    },
    {
      id: 'rx-effect',
      unitId: 'reactivity',
      lab: '/reactivity',
      xp: 12,
      title: L('effect', 'effect', 'effect'),
      tip: L('Side effects — not rendering. Prefer templates for UI.', 'Efeitos colaterais — não render. UI no template.', 'Efectos — no render. UI en el template.'),
      code: `effect(() => {
  console.log('n is', n())
})`,
      questions: [
        q(L('effect runs when…', 'effect roda quando…', 'effect corre cuando…'), [
          ['a', L('Tracked pulses change', 'Pulses rastreados mudam', 'Cambian pulses rastreados')],
          ['b', L('Every animation frame', 'A cada frame', 'Cada frame')],
          ['c', L('Only on unmount', 'Só no unmount', 'Solo en unmount')],
        ], 'a'),
        q(L('Reading n() inside effect…', 'Ler n() no effect…', 'Leer n() en el effect…'), [
          ['a', L('Subscribes to n', 'Inscreve em n', 'Se suscribe a n')],
          ['b', L('Deletes n', 'Apaga n', 'Borra n')],
          ['c', L('Freezes n forever', 'Congela n', 'Congela n')],
        ], 'a'),
        q(L('Prefer effect for…', 'Prefira effect para…', 'Prefiere effect para…'), [
          ['a', L('JSX trees', 'Árvores JSX', 'Árboles JSX')],
          ['b', L('Logs, storage, imperative DOM', 'Logs, storage, DOM imperativo', 'Logs, storage, DOM imperativo')],
          ['c', L('Replacing #if', 'Substituir #if', 'Reemplazar #if')],
        ], 'b'),
      ],
    },
    {
      id: 'rx-batch',
      unitId: 'reactivity',
      lab: '/reactivity',
      xp: 12,
      title: L('batch · Patience · untrack', 'batch · Patience · untrack', 'batch · Patience · untrack'),
      tip: L('Schedule is sync by default; Patience is opt-in.', 'Schedule é sync por default; Patience é opt-in.', 'El schedule es sync por defecto; Patience es opt-in.'),
      code: `import { batch, ripple, enablePatience, untrack } from '@jacare/core'

batch(() => {
  a.set(1)
  b.set(2)
})`,
      questions: [
        q(L('Default schedule is…', 'Schedule padrão é…', 'El schedule por defecto es…'), [
          ['a', L('Async microtasks always', 'Sempre microtasks async', 'Siempre microtasks async')],
          ['b', L('Synchronous', 'Síncrono', 'Síncrono')],
          ['c', L('RequestAnimationFrame only', 'Só rAF', 'Solo rAF')],
        ], 'b'),
        q(L('enablePatience()…', 'enablePatience()…', 'enablePatience()…'), [
          ['a', L('Is opt-in coalescing', 'É coalescência opt-in', 'Es coalescencia opt-in')],
          ['b', L('Is required for every app', 'É obrigatório em todo app', 'Es obligatorio en toda app')],
          ['c', L('Deletes pulses', 'Apaga pulses', 'Borra pulses')],
        ], 'a'),
        q(L('Public priority lanes are…', 'Lanes públicas de prioridade são…', 'Las lanes públicas de prioridad son…'), [
          ['a', L('The main API', 'A API principal', 'La API principal')],
          ['b', L('Not exposed to authors (internal only)', 'Não expostas ao autor (só interno)', 'No expuestas al autor (solo interno)')],
          ['c', L('Required for Mesh', 'Obrigatórias para Mesh', 'Obligatorias para Mesh')],
        ], 'b'),
      ],
    },
  ],
}
