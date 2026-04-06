import { roadmapStageTemplates } from '../data/roadmapCatalogs'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeLocalJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const safeDecode = (value = '') => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export const buildTaskId = (stageId, index) => `${stageId}-${index + 1}`

export const getTaskDetailData = ({ taskId, stageId }) => {
  const userProfile = getLocalJson('user-profile') || {}
  const businessProfile = getLocalJson('business-profile') || {}

  const taskStateMap = getLocalJson('task-states') || {}
  const decodedTaskId = safeDecode(taskId)

  const taskStage = roadmapStageTemplates[stageId]
  const taskNumber = Number(decodedTaskId.split('-').pop())
  const taskIndex = Number.isNaN(taskNumber) ? 0 : taskNumber - 1
  const taskName = taskStage?.tareas?.[taskIndex]

  if (!taskStage || !taskName) {
    return null
  }

  const current = taskStateMap[decodedTaskId] || {}

  return {
    id: decodedTaskId,
    stageId,
    stageName: taskStage.nombre,
    nombre: taskName,
    descripcion: `Tarea de la etapa ${taskStage.nombre} enfocada en avanzar resultados concretos del negocio.`,
    prioridad: current.prioridad || (taskIndex === 0 ? 'Alta' : 'Media'),
    fechaObjetivo: current.fechaObjetivo || '',
    estado: current.estado || 'Pendiente',
    instrucciones: [
      'Define un resultado claro y medible para esta tarea.',
      'Ejecuta la actividad principal y registra evidencia.',
      'Actualiza el estado al finalizar o cuando tengas avances.',
    ],
    archivosVinculados: current.evidencias || [],
    notas: current.notas || [],
    usuario: userProfile.nombre || 'Usuario',
    negocio: businessProfile.nombreNegocio || 'Tu negocio',
  }
}

export const updateTaskState = ({ taskId, patch }) => {
  const taskStateMap = getLocalJson('task-states') || {}
  const current = taskStateMap[taskId] || {}

  taskStateMap[taskId] = {
    ...current,
    ...patch,
  }

  writeLocalJson('task-states', taskStateMap)
  return taskStateMap[taskId]
}
