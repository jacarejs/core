import { lessonOrder, getLesson, getUnit, UNITS } from './curriculum/index.js'
import { learning } from './bags/progress.js'

const UNIT_FA = [
  'flag',
  'bolt',
  'share-nodes',
  'code',
  'code-branch',
  'cubes',
  'route',
  'list-check',
  'rocket',
]

function iconFor({ done, current, locked, isUnitEnd, unitIndex }) {
  if (done) return 'check'
  if (current) return 'play'
  if (locked) return 'lock'
  if (isUnitEnd) return 'trophy'
  return UNIT_FA[unitIndex % UNIT_FA.length] ?? 'circle'
}

function lessonIdOf(entry) {
  if (entry == null) return null
  if (typeof entry === 'string') return entry
  return entry.id ?? null
}

function buildNode(id, index, unit, unitIndex) {
  const lesson = getLesson(id)
  if (!lesson) return null
  const done = learning.isDone(id)
  const unlocked = learning.isUnlocked(id)
  const locked = !unlocked
  const firstId = lessonIdOf(unit?.lessons?.[0])
  const lastId = lessonIdOf(unit?.lessons?.[unit.lessons.length - 1])
  const isUnitStart = firstId === id
  const isUnitEnd = lastId === id
  return {
    id,
    index,
    lane: index % 2 === 0 ? 'left' : 'right',
    done,
    unlocked,
    locked,
    lesson,
    unit,
    unitIndex,
    isUnitStart,
    isUnitEnd,
    icon: iconFor({ done, current: false, locked, isUnitEnd, unitIndex }),
    xp: lesson.xp,
    href: `/lesson/${id}`,
  }
}

function markCurrent(nodes) {
  let currentSet = false
  return nodes.map((node) => {
    if (!node) return null
    const current = !currentSet && node.unlocked && !node.done
    if (current) currentSet = true
    return {
      ...node,
      current,
      icon: iconFor({
        done: node.done,
        current,
        locked: node.locked,
        isUnitEnd: node.isUnitEnd,
        unitIndex: node.unitIndex,
      }),
    }
  }).filter(Boolean)
}

export function pathNodes() {
  const order = lessonOrder()
  const raw = order.map((id, index) => {
    const lesson = getLesson(id)
    if (!lesson) return null
    const unit = getUnit(lesson.unitId)
    const unitIndex = Math.max(0, UNITS.findIndex((u) => u.id === lesson.unitId))
    return buildNode(id, index, unit, unitIndex)
  })
  return markCurrent(raw)
}

export function unitPathNodes(unitId) {
  const unit = getUnit(unitId)
  if (!unit) return []
  const unitIndex = Math.max(0, UNITS.findIndex((u) => u.id === unitId))
  const raw = unit.lessons.map((entry, index) => {
    const id = lessonIdOf(entry)
    return id ? buildNode(id, index, unit, unitIndex) : null
  })
  return markCurrent(raw)
}

export function pathChapters() {
  const nodes = pathNodes()
  const byUnit = new Map()
  for (const node of nodes) {
    const key = node.unit?.id ?? 'unknown'
    if (!byUnit.has(key)) {
      byUnit.set(key, {
        id: key,
        unit: node.unit,
        unitIndex: node.unitIndex,
        nodes: [],
      })
    }
    byUnit.get(key).nodes.push(node)
  }
  return [...byUnit.values()].map((chapter, chapterIndex) => {
    const done = chapter.nodes.filter((n) => n.done).length
    const total = chapter.nodes.length
    const active = chapter.nodes.some((n) => n.current || (n.unlocked && !n.done))
    const locked = chapter.nodes.every((n) => n.locked)
    return {
      ...chapter,
      chapterIndex,
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0,
      active,
      locked,
      complete: done === total && total > 0,
    }
  })
}

export function pathProgress() {
  const nodes = pathNodes()
  const total = nodes.length
  const done = nodes.filter((n) => n.done).length
  const current = nodes.find((n) => n.current) ?? null
  return {
    done,
    total,
    pct: total ? Math.round((done / total) * 100) : 0,
    current,
  }
}
