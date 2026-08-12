import { learning } from './bags/progress.js'
import { tx as pick } from './curriculum/helpers.js'

const UI = {
  brand: { en: 'Learning', 'pt-BR': 'Learning', es: 'Learning' },
  tagline: {
    en: 'Complete Jacaré path — same ground as the Lab, with XP',
    'pt-BR': 'Trilha completa do Jacaré — mesmo chão do Lab, com XP',
    es: 'Ruta completa de Jacaré — el mismo suelo del Lab, con XP',
  },
  xp: { en: 'XP', 'pt-BR': 'XP', es: 'XP' },
  streak: { en: 'Streak', 'pt-BR': 'Sequência', es: 'Racha' },
  home: { en: 'Path', 'pt-BR': 'Trilha', es: 'Ruta' },
  continue: { en: 'Continue', 'pt-BR': 'Continuar', es: 'Continuar' },
  locked: { en: 'Locked', 'pt-BR': 'Bloqueado', es: 'Bloqueado' },
  done: { en: 'Done', 'pt-BR': 'Feito', es: 'Hecho' },
  start: { en: 'Start', 'pt-BR': 'Começar', es: 'Empezar' },
  startCta: { en: 'START', 'pt-BR': 'COMEÇAR', es: 'EMPEZAR' },
  continueCta: { en: 'Continue here', 'pt-BR': 'Continuar aqui', es: 'Continuar aquí' },
  chapterOf: { en: 'Chapter {n}', 'pt-BR': 'Capítulo {n}', es: 'Capítulo {n}' },
  journeyProgress: {
    en: '{done} of {total} lessons',
    'pt-BR': '{done} de {total} lições',
    es: '{done} de {total} lecciones',
  },
  xpPlus: { en: '+{n} XP', 'pt-BR': '+{n} XP', es: '+{n} XP' },
  pathTitle: { en: 'Your journey', 'pt-BR': 'Sua jornada', es: 'Tu viaje' },
  unit: { en: 'Unit', 'pt-BR': 'Unidade', es: 'Unidad' },
  lesson: { en: 'Lesson', 'pt-BR': 'Lição', es: 'Lección' },
  tip: { en: 'Tip', 'pt-BR': 'Dica', es: 'Consejo' },
  check: { en: 'Check', 'pt-BR': 'Verificar', es: 'Comprobar' },
  nextQ: { en: 'Next question', 'pt-BR': 'Próxima pergunta', es: 'Siguiente pregunta' },
  finish: { en: 'Finish lesson', 'pt-BR': 'Concluir lição', es: 'Terminar lección' },
  correct: { en: 'Nice!', 'pt-BR': 'Boa!', es: '¡Bien!' },
  wrong: { en: 'Not quite — try again', 'pt-BR': 'Quase — tente de novo', es: 'Casi — inténtalo otra vez' },
  pick: { en: 'Pick an answer', 'pt-BR': 'Escolha uma resposta', es: 'Elige una respuesta' },
  progress: { en: '{done} / {total}', 'pt-BR': '{done} / {total}', es: '{done} / {total}' },
  stats: { en: 'Your stats', 'pt-BR': 'Seus números', es: 'Tus números' },
  reset: { en: 'Reset progress', 'pt-BR': 'Zerar progresso', es: 'Reiniciar progreso' },
  backHome: { en: 'Back to path', 'pt-BR': 'Voltar à trilha', es: 'Volver a la ruta' },
  backUnit: { en: 'Back to unit', 'pt-BR': 'Voltar à unidade', es: 'Volver a la unidad' },
  nextLesson: { en: 'Next lesson', 'pt-BR': 'Próxima lição', es: 'Siguiente lección' },
  codeSample: { en: 'Sample', 'pt-BR': 'Exemplo', es: 'Ejemplo' },
  qOf: { en: 'Question {n} of {total}', 'pt-BR': 'Pergunta {n} de {total}', es: 'Pregunta {n} de {total}' },
  locale: { en: 'Language', 'pt-BR': 'Idioma', es: 'Idioma' },
  notFound: { en: 'This screen is missing', 'pt-BR': 'Tela não encontrada', es: 'Pantalla no encontrada' },
  notFoundLead: {
    en: 'Go back to the learning path.',
    'pt-BR': 'Volte para a trilha de aprendizado.',
    es: 'Vuelve a la ruta de aprendizaje.',
  },
  labLink: { en: 'Lab', 'pt-BR': 'Lab', es: 'Lab' },
  coverage: {
    en: '{units} units · {lessons} lessons · {questions} questions · {xp} XP',
    'pt-BR': '{units} unidades · {lessons} lições · {questions} perguntas · {xp} XP',
    es: '{units} unidades · {lessons} lecciones · {questions} preguntas · {xp} XP',
  },
}

export const LOCALE_OPTIONS = [
  { id: 'en', label: 'EN' },
  { id: 'pt-BR', label: 'PT' },
  { id: 'es', label: 'ES' },
]

function interpolate(template, params) {
  if (!params || typeof params !== 'object') return template
  return template.replace(/\{(\w+)\}/g, (_, name) => {
    const value = params[name]
    return value == null ? `{${name}}` : String(value)
  })
}

/** UI chrome string. */
export function t(key, params) {
  const locale = learning.locale()
  const message = pick(UI[key], locale)
  return message == null ? String(key ?? '') : interpolate(message, params)
}

/** Localized field from curriculum (`L(...)` objects). */
export function tx(value) {
  return pick(value, learning.locale())
}
