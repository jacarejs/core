import { unitStart } from './unit-start.js'
import { unitReactivity } from './unit-reactivity.js'
import { unitMesh } from './unit-mesh.js'
import { unitTemplates, unitFlow } from './unit-templates-flow.js'
import { unitComponents, unitNav } from './unit-components-nav.js'
import { unitForms, unitAdvanced } from './unit-forms-advanced.js'
import { EXTRA_QUESTIONS } from './extra-questions.js'
import { tx } from './helpers.js'

export { tx, L, q } from './helpers.js'

export const UNITS = [
  unitStart,
  unitReactivity,
  unitMesh,
  unitTemplates,
  unitFlow,
  unitComponents,
  unitNav,
  unitForms,
  unitAdvanced,
].map((unit) => ({
  ...unit,
  lessons: unit.lessons.map((lesson) => ({
    ...lesson,
    questions: [...(lesson.questions ?? []), ...(EXTRA_QUESTIONS[lesson.id] ?? [])],
  })),
}))

export const LESSONS = Object.fromEntries(
  UNITS.flatMap((unit) => unit.lessons.map((lesson) => [lesson.id, lesson])),
)

/** Lab lesson paths covered by Learning (for honesty vs Lab). */
export const LAB_COVERAGE = [
  '/quick-start',
  '/module',
  '/language',
  '/typescript',
  '/reactivity',
  '/bag',
  '/templates',
  '/bindings',
  '/events',
  '/binding-ir',
  '/if',
  '/case',
  '/for',
  '/components',
  '/css',
  '/nav',
  '/forms',
  '/lifecycle',
  '/why',
  '/debug',
  '/ssr',
  '/island',
  '/tooling',
  '/helpers',
  '/i18n',
  '/ui',
  '/cookbook',
  '/playground',
]

export function getUnit(unitId) {
  return UNITS.find((u) => u.id === unitId) ?? null
}

export function getLesson(lessonId) {
  return LESSONS[lessonId] ?? null
}

export function lessonOrder() {
  return UNITS.flatMap((u) => u.lessons.map((l) => l.id))
}

export function previousLessonId(lessonId) {
  const order = lessonOrder()
  const i = order.indexOf(lessonId)
  return i > 0 ? order[i - 1] : null
}

export function nextLessonId(lessonId) {
  const order = lessonOrder()
  const i = order.indexOf(lessonId)
  return i >= 0 && i < order.length - 1 ? order[i + 1] : null
}

export function curriculumStats() {
  const lessons = lessonOrder().length
  const questions = Object.values(LESSONS).reduce((n, l) => n + (l.questions?.length ?? 0), 0)
  const xp = Object.values(LESSONS).reduce((n, l) => n + (l.xp ?? 0), 0)
  return { units: UNITS.length, lessons, questions, xp, labPaths: LAB_COVERAGE.length }
}

export function localizedTitle(lessonOrUnit, locale) {
  return tx(lessonOrUnit.title, locale)
}
