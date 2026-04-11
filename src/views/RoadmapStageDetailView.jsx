import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { contentCatalog } from '../data/contentCatalog'
import { roadmapStageTemplates } from '../data/roadmapCatalogs'
import { serviceCatalog } from '../data/serviceCatalog'
import { buildTaskId, updateTaskState } from '../utils/taskDetailData'

const readTaskStateMap = () => {
  try {
    const raw = localStorage.getItem('task-states')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const normalizeTaskStatus = (value) => {
  if (!value) return 'Pendiente'
  return value
}

const getEvidenceRequirements = (tasks = []) => {
  return tasks.map((task) => `Evidencia de ejecucion: ${task}`)
}

export const RoadmapStageDetailView = () => {
  const { stageId = '' } = useParams()
  const stage = roadmapStageTemplates[stageId]
  const [taskStateMap, setTaskStateMap] = useState(readTaskStateMap())

  const tasks = useMemo(() => {
    if (!stage) return []

    return stage.tareas.map((taskName, index) => {
      const taskId = buildTaskId(stageId, index)
      const savedState = taskStateMap[taskId] || {}
      const status = normalizeTaskStatus(savedState.estado)

      return {
        id: taskId,
        name: taskName,
        status,
        isCompleted: status === 'Completada'
      }
    })
  }, [stage, stageId, taskStateMap])

  const stageProgress = useMemo(() => {
    if (!tasks.length) return 0
    const completed = tasks.filter((task) => task.isCompleted).length
    return Math.round((completed / tasks.length) * 100)
  }, [tasks])

  const relatedContents = useMemo(
    () => contentCatalog.filter((item) => item.etapas.includes(stageId)),
    [stageId]
  )

  const relatedServices = useMemo(
    () => serviceCatalog.filter((item) => item.etapas.includes(stageId)),
    [stageId]
  )

  const evidenceRequirements = useMemo(() => getEvidenceRequirements(stage?.tareas || []), [stage])

  const markTaskCompleted = (task) => {
    updateTaskState({
      taskId: task.id,
      patch: {
        estado: 'Completada'
      }
    })

    setTaskStateMap(readTaskStateMap())
  }

  if (!stage) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-warning">
            Etapa no encontrada en el roadmap.
            <div className="mt-3">
              <Link to="/roadmap" className="btn btn-primary">
                Volver al roadmap
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <p className="text-muted mb-1">Detalle de etapa</p>
            <h1 className="h3 fw-bold mb-2">{stage.nombre}</h1>
            <p className="text-muted mb-4">{stage.descripcion}</p>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <span className="small text-muted">Progreso del usuario en esta etapa</span>
                <span className="small fw-semibold">{stageProgress}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={stageProgress} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{ width: `${stageProgress}%` }} />
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h5">Objetivo de la etapa</h2>
              <p className="mb-0">{stage.descripcion}</p>
            </div>

            <div className="mb-4">
              <h2 className="h5">Lista de tareas</h2>
              <ul className="list-group">
                {tasks.map((task) => (
                  <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center gap-2 flex-wrap">
                    <div>
                      <p className="mb-1 fw-semibold">{task.name}</p>
                      <p className="mb-0 small text-muted">Estado: {task.status}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-success"
                      onClick={() => markTaskCompleted(task)}
                      disabled={task.isCompleted}
                    >
                      {task.isCompleted ? 'Completada' : 'Marcar como completada'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h2 className="h5">Recursos sugeridos</h2>
              {relatedContents.length > 0 ? (
                <ul className="mb-3">
                  {relatedContents.map((resource) => (
                    <li key={resource.id}>{resource.titulo}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted mb-3">No hay recursos sugeridos para esta etapa aun.</p>
              )}
              <Link to={`/contenidos?etapa=${stageId}`} className="btn btn-outline-primary btn-sm">
                Abrir recursos relacionados
              </Link>
            </div>

            <div className="mb-4">
              <h2 className="h5">Evidencias requeridas</h2>
              <ul className="mb-3">
                {evidenceRequirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to={`/evidencia?etapa=${stageId}`} className="btn btn-outline-secondary btn-sm">
                Subir evidencia
              </Link>
            </div>

            <div className="mb-4">
              <h2 className="h5">Servicios asociados</h2>
              {relatedServices.length > 0 ? (
                <ul className="mb-3">
                  {relatedServices.map((service) => (
                    <li key={service.id}>{service.nombre}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted mb-3">No hay servicios asociados para esta etapa aun.</p>
              )}
              <div className="d-flex flex-wrap gap-2">
                <Link to={`/servicios?etapa=${stageId}`} className="btn btn-outline-primary btn-sm">
                  Solicitar servicio relacionado
                </Link>
                <Link to={`/tareas?etapa=${stageId}`} className="btn btn-primary btn-sm">
                  Ver detalle de tareas
                </Link>
              </div>
            </div>

            <Link to="/roadmap" className="btn btn-link px-0">
              Volver al roadmap general
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
