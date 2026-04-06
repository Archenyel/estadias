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

export const getRoadmapData = () => {
  const userProfile = getLocalJson('user-profile') || {}
  const businessProfile = getLocalJson('business-profile') || {}

  const userType = (businessProfile.tipoUsuario || userProfile.tipoUsuario || 'emprendedor').toLowerCase()
  const stageIds = roadmapByUserType[userType] || roadmapByUserType.emprendedor

  const currentStageId = stageFromBusinessPhase[businessProfile.etapaActual] || 'idea'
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
    }
  })

  return {
    userType,
    negocioNombre: businessProfile.nombreNegocio || 'Tu negocio',
    stages,
  }
}
