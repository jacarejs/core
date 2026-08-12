import { createBag, pulse, ripple } from '@jacare/core'
import { UNITS, previousLessonId, LESSONS } from '../curriculum/index.js'

const STORAGE_KEY = 'jacare-learning:v2'
const LEGACY_KEYS = ['jacare-learning:v1']

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
    for (const key of LEGACY_KEYS) {
      const legacy = localStorage.getItem(key)
      if (!legacy) continue
      const parsed = JSON.parse(legacy)
      localStorage.setItem(STORAGE_KEY, legacy)
      return parsed
    }
    return null
  } catch {
    return null
  }
}

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

export const learning = createBag('learning', () => {
  const saved = load()
  const xp = pulse(typeof saved?.xp === 'number' ? saved.xp : 0)
  const completed = pulse(
    saved?.completed && typeof saved.completed === 'object' ? { ...saved.completed } : {},
  )
  const locale = pulse(
    saved?.locale === 'pt-BR' || saved?.locale === 'es' || saved?.locale === 'en'
      ? saved.locale
      : 'en',
  )
  const streak = pulse(typeof saved?.streak === 'number' ? saved.streak : 0)
  const xpPulse = pulse(false)
  const xpBurst = pulse(0)
  const xpGain = pulse(0)
  let celebrateTimer = null

  function persist() {
    save({
      xp: xp(),
      completed: completed(),
      locale: locale(),
      streak: streak(),
    })
  }

  function celebrate(amount) {
    const gained = Number(amount)
    if (!Number.isFinite(gained) || gained <= 0) return
    if (celebrateTimer) clearTimeout(celebrateTimer)
    ripple(() => {
      xpGain.set(gained)
      xpBurst.update((n) => n + 1)
      xpPulse.set(true)
    })
    celebrateTimer = setTimeout(() => {
      ripple(() => {
        xpPulse.set(false)
        xpGain.set(0)
      })
    }, 2800)
  }

  function isDone(lessonId) {
    return !!completed()[lessonId]
  }

  function isUnlocked(lessonId) {
    const prev = previousLessonId(lessonId)
    if (!prev) return true
    return isDone(prev)
  }

  function unitProgress(unitId) {
    const unit = UNITS.find((u) => u.id === unitId)
    if (!unit) return { done: 0, total: 0 }
    const ids = unit.lessons.map((entry) => (typeof entry === 'string' ? entry : entry?.id)).filter(Boolean)
    const done = ids.filter((id) => isDone(id)).length
    return { done, total: ids.length }
  }

  function completeLesson(lessonId) {
    const lesson = LESSONS[lessonId]
    if (!lesson || isDone(lessonId)) return false
    const gained = lesson.xp ?? 10
    ripple(() => {
      completed.update((map) => ({ ...map, [lessonId]: true }))
      xp.update((n) => n + gained)
      streak.update((n) => n + 1)
      persist()
    })
    celebrate(gained)
    return true
  }

  function setLocale(next) {
    if (next !== 'en' && next !== 'pt-BR' && next !== 'es') return
    ripple(() => {
      locale.set(next)
      persist()
    })
  }

  function resetProgress() {
    ripple(() => {
      xp.set(0)
      completed.set({})
      streak.set(0)
      xpPulse.set(false)
      xpGain.set(0)
      persist()
    })
  }

  return {
    xp,
    completed,
    locale,
    streak,
    xpPulse,
    xpBurst,
    xpGain,
    isDone,
    isUnlocked,
    unitProgress,
    completeLesson,
    setLocale,
    resetProgress,
    celebrate,
    persist,
  }
})
