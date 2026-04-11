import api from '../api/axios'
import { roadmapByUserType, roadmapStageTemplates } from '../data/roadmapCatalogs'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const stageFromBusinessPhase = {
  Descubrimiento: 'idea',
  Validacion: 'validacion',
  Crecimiento: 'comercializacion',
  Consolidacion: 'escalamiento',
}

const statusLabel = {
  completada: 'Completada',
  enProgreso: 'En progreso',
  pendiente: 'Pendiente',
}

export const getRoadmapData = async () => {
  const sessionUser = getLocalJson('user') || {}

  let profile = null
  let diagnosticResult = null

  try {
    const [profileResponse, diagnosticResponse] = await Promise.all([
      api.get('/profile'),
      api.get('/diagnostic/result')
    ])
    profile = profileResponse?.data?.data || null
    diagnosticResult = diagnosticResponse?.data?.data || null
  } catch {
    try {
      const profileFallback = await api.get('/profile')
      profile = profileFallback?.data?.data || null
    } catch {
      profile = null
    }

    try {
      const diagnosticFallback = await api.get('/diagnostic/result')
      diagnosticResult = diagnosticFallback?.data?.data || null
    } catch {
      diagnosticResult = null
    }
  }

  const userType = (sessionUser?.role || 'emprendedor').toLowerCase()
  const stageIds = roadmapByUserType[userType] || roadmapByUserType.emprendedor

  const businessCurrentStage = profile?.business?.currentStage
  const diagnosticStage = diagnosticResult?.stageDetected
  const currentStageId =
    stageFromBusinessPhase[businessCurrentStage] ||
    stageFromBusinessPhase[diagnosticStage] ||
    'idea'
  const currentIndex = Math.max(stageIds.indexOf(currentStageId), 0)

  const stages = stageIds.map((stageId, index) => {
    const base = roadmapStageTemplates[stageId]
    let status = 'pendiente'
    let progreso = 0

    if (index < currentIndex) {
      status = 'completada'
      progreso = 100
    } else if (index === currentIndex) {
      status = 'enProgreso'
      progreso = 45
    }

    const splitIndex = status === 'completada' ? base.tareas.length : status === 'enProgreso' ? 1 : 0

    return {
      ...base,
      status,
      statusLabel: statusLabel[status],
      progreso,
      tareasCompletas: base.tareas.slice(0, splitIndex),
      tareasPendientes: base.tareas.slice(splitIndex),
      recursosRelacionados: base.recursos || [],
    }
  })

  return {
    userType,
    negocioNombre: profile?.business?.businessName || diagnosticResult?.businessName || 'Tu negocio',
    stages,
  }
}
