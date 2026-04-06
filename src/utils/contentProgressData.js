import { getContentById } from '../data/contentCatalog'

const STORAGE_KEY = 'content-progress'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const saveLocalJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const buildProgressSnapshot = (content, record = {}) => {
  const totalLessons = content.lecciones.length
  const seenLessons = record.vistas || []
  const seenCount = seenLessons.length

  return {
    started: Boolean(record.started) || seenCount > 0,
    completed: Boolean(record.completed),
    seenLessons,
    seenCount,
    totalLessons,
    percentage: totalLessons > 0 ? Math.round((seenCount / totalLessons) * 100) : 0,
  }
}

export const getContentProgress = (contentId) => {
  const content = getContentById(contentId)
  if (!content) return null

  const map = getLocalJson(STORAGE_KEY)
  const record = map[contentId] || {}

  return buildProgressSnapshot(content, record)
}

export const markContentStarted = (contentId) => {
  const map = getLocalJson(STORAGE_KEY)
  const current = map[contentId] || {}

  map[contentId] = {
    ...current,
    started: true,
  }

  saveLocalJson(STORAGE_KEY, map)
  return getContentProgress(contentId)
}

export const markLessonSeen = (contentId, lessonId) => {
  const map = getLocalJson(STORAGE_KEY)
  const current = map[contentId] || {}
  const vistas = current.vistas || []

  map[contentId] = {
    ...current,
    started: true,
    vistas: vistas.includes(lessonId) ? vistas : [...vistas, lessonId],
  }

  saveLocalJson(STORAGE_KEY, map)
  return getContentProgress(contentId)
}

export const markContentCompleted = (contentId) => {
  const content = getContentById(contentId)
  if (!content) return null

  const map = getLocalJson(STORAGE_KEY)
  map[contentId] = {
    ...(map[contentId] || {}),
    started: true,
    completed: true,
    vistas: content.lecciones.map((lesson) => lesson.id),
  }

  saveLocalJson(STORAGE_KEY, map)
  return getContentProgress(contentId)
}

export const getNextLesson = (contentId) => {
  const content = getContentById(contentId)
  const progress = getContentProgress(contentId)
  if (!content || !progress) return null

  return content.lecciones.find((lesson) => !progress.seenLessons.includes(lesson.id)) || content.lecciones[0]
}
