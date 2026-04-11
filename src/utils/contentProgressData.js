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

const getCurrentUserKey = () => {
  try {
    const raw = localStorage.getItem('user')
    const user = raw ? JSON.parse(raw) : null
    return user?.id ? String(user.id) : 'anon'
  } catch {
    return 'anon'
  }
}

const isLegacyProgressShape = (map) => {
  const values = Object.values(map || {})
  if (!values.length) return false

  return values.some(
    (item) =>
      item &&
      typeof item === 'object' &&
      (Object.prototype.hasOwnProperty.call(item, 'started') ||
        Object.prototype.hasOwnProperty.call(item, 'completed') ||
        Object.prototype.hasOwnProperty.call(item, 'vistas'))
  )
}

const getScopedProgress = () => {
  const rawMap = getLocalJson(STORAGE_KEY)
  const userKey = getCurrentUserKey()

  if (isLegacyProgressShape(rawMap)) {
    return {
      rootMap: { anon: rawMap },
      userKey,
      userMap: userKey === 'anon' ? rawMap : {}
    }
  }

  const userMap = rawMap[userKey] || {}

  return {
    rootMap: rawMap,
    userKey,
    userMap
  }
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

  const { userMap } = getScopedProgress()
  const record = userMap[contentId] || {}

  return buildProgressSnapshot(content, record)
}

export const markContentStarted = (contentId) => {
  const { rootMap, userKey, userMap } = getScopedProgress()
  const current = userMap[contentId] || {}

  const nextUserMap = {
    ...userMap,
    [contentId]: {
    ...current,
    started: true,
    }
  }

  saveLocalJson(STORAGE_KEY, {
    ...rootMap,
    [userKey]: nextUserMap
  })
  return getContentProgress(contentId)
}

export const markLessonSeen = (contentId, lessonId) => {
  const { rootMap, userKey, userMap } = getScopedProgress()
  const current = userMap[contentId] || {}
  const vistas = current.vistas || []

  const nextUserMap = {
    ...userMap,
    [contentId]: {
      ...current,
      started: true,
      vistas: vistas.includes(lessonId) ? vistas : [...vistas, lessonId],
    }
  }

  saveLocalJson(STORAGE_KEY, {
    ...rootMap,
    [userKey]: nextUserMap
  })
  return getContentProgress(contentId)
}

export const markContentCompleted = (contentId) => {
  const content = getContentById(contentId)
  if (!content) return null

  const { rootMap, userKey, userMap } = getScopedProgress()
  const nextUserMap = {
    ...userMap,
    [contentId]: {
      ...(userMap[contentId] || {}),
      started: true,
      completed: true,
      vistas: content.lecciones.map((lesson) => lesson.id),
    }
  }

  saveLocalJson(STORAGE_KEY, {
    ...rootMap,
    [userKey]: nextUserMap
  })
  return getContentProgress(contentId)
}

export const getNextLesson = (contentId) => {
  const content = getContentById(contentId)
  const progress = getContentProgress(contentId)
  if (!content || !progress) return null

  return content.lecciones.find((lesson) => !progress.seenLessons.includes(lesson.id)) || content.lecciones[0]
}
