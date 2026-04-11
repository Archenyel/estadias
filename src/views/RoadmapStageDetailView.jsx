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
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4 roadmap-detail-hero">
          <div className="card-body p-4 p-md-5">
            <div className="d-flex flex-wrap justify-content-between gap-3 align-items-start">
              <div>
                <p className="text-uppercase small mb-1" style={{ color: 'rgba(15, 23, 42, 0.55)' }}>Detalle de etapa</p>
                <h1 className="h2 fw-bold mb-2">{stage.nombre}</h1>
                <p className="text-muted mb-0">{stage.descripcion}</p>
              </div>
              <div className="text-end">
                <div className="badge rounded-pill text-bg-light border px-3 py-2 mb-2">{tasks.length} tareas</div>
                <div className="badge rounded-pill text-bg-light border px-3 py-2">{relatedContents.length} contenidos / {relatedServices.length} servicios</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <span className="small text-uppercase text-muted">Progreso del usuario en esta etapa</span>
                <span className="small fw-semibold">{stageProgress}%</span>
              </div>
              <div className="progress roadmap-progress roadmap-progress-lg" role="progressbar" aria-valuenow={stageProgress} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{ width: `${stageProgress}%` }} />
              </div>
            </div>

            <div className="mb-4 p-4 rounded-4 roadmap-detail-block roadmap-detail-goal">
              <h2 className="h5 text-uppercase mb-2">Objetivo de la etapa</h2>
              <p className="mb-0">{stage.descripcion}</p>
            </div>

            <div className="mb-4 p-4 rounded-4 roadmap-detail-block roadmap-detail-tasks">
              <h2 className="h5 text-uppercase mb-3">Lista de tareas</h2>
              <div className="list-group list-group-flush">
                {tasks.map((task) => (
                  <div key={task.id} className="list-group-item d-flex justify-content-between align-items-center gap-2 flex-wrap roadmap-task-item">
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
                  </div>
                ))}
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-lg-6">
                <div className="p-4 rounded-4 roadmap-detail-block roadmap-detail-resources h-100">
                  <h2 className="h5 text-uppercase mb-3">Recursos sugeridos</h2>
              {relatedContents.length > 0 ? (
                    <ul className="mb-3 roadmap-list">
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
              </div>

              <div className="col-12 col-lg-6">
                <div className="p-4 rounded-4 roadmap-detail-block roadmap-detail-evidence h-100">
                  <h2 className="h5 text-uppercase mb-3">Evidencias requeridas</h2>
                  <ul className="mb-3 roadmap-list">
                    {evidenceRequirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link to={`/evidencia?etapa=${stageId}`} className="btn btn-outline-secondary btn-sm">
                    Subir evidencia
                  </Link>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-4 roadmap-detail-block roadmap-detail-services mb-4">
              <h2 className="h5 text-uppercase mb-3">Servicios asociados</h2>
              {relatedServices.length > 0 ? (
                <ul className="mb-3 roadmap-list">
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
