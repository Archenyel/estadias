import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRoadmapData } from '../utils/roadmapData'

const stageDecor = [
  { bg: '#dbeafe', border: '#60a5fa' },
  { bg: '#dcfce7', border: '#4ade80' },
  { bg: '#fef3c7', border: '#f59e0b' },
  { bg: '#ede9fe', border: '#8b5cf6' },
]

export const RoadmapView = () => {
  const [data, setData] = useState(null)

  useEffect(() => {
    const loadRoadmap = async () => {
      const roadmap = await getRoadmapData()
      setData(roadmap)
    }

    loadRoadmap()
  }, [])

  if (!data) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-info">Cargando roadmap...</div>
        </div>
      </section>
    )
  }

  const { negocioNombre, stages, userType } = data

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div
          className="card border-0 shadow-sm mb-4"
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #06b6d4 100%)',
            color: '#f8fafc',
          }}
        >
          <div className="card-body p-4 p-md-5">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
              <div>
                <p className="text-uppercase small mb-2" style={{ color: 'rgba(248, 250, 252, 0.75)' }}>Ruta de crecimiento</p>
                <h1 className="h2 fw-bold mb-2">Roadmap general</h1>
                <p className="mb-0" style={{ color: 'rgba(248, 250, 252, 0.9)' }}>
                  {negocioNombre}: mapa de avance por etapas para perfil tipo {userType}.
                </p>
              </div>
              <div className="text-end">
                <p className="mb-1 small text-uppercase" style={{ color: 'rgba(248, 250, 252, 0.75)' }}>Etapas visibles</p>
                <p className="h4 fw-bold mb-0">{stages.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="d-grid gap-4">
          {stages.map((stage, index) => (
            <article
              key={stage.id}
              className="card border-0 shadow-sm roadmap-stage-card"
              style={{ borderLeft: `8px solid ${stageDecor[index % stageDecor.length].border}` }}
            >
              <div
                className="card-body p-4"
                style={{ background: `linear-gradient(180deg, ${stageDecor[index % stageDecor.length].bg} 0%, #ffffff 34%)` }}
              >
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                  <div className="d-flex align-items-start gap-3">
                    <div className="roadmap-stage-index">{index + 1}</div>
                    <div>
                      <p className="text-muted mb-1 text-uppercase small">Etapa {index + 1}</p>
                      <h2 className="h4 mb-1 fw-bold">{stage.nombre}</h2>
                      <p className="mb-0 text-muted">{stage.descripcion}</p>
                    </div>
                  </div>
                  <span className="badge rounded-pill px-3 py-2 text-bg-light border roadmap-status-badge">
                    {stage.statusLabel}
                  </span>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small text-uppercase text-muted">Progreso de etapa</span>
                    <span className="small fw-semibold">{stage.progreso}%</span>
                  </div>
                  <div className="progress roadmap-progress" role="progressbar" aria-valuenow={stage.progreso} aria-valuemin="0" aria-valuemax="100">
                    <div className="progress-bar" style={{ width: `${stage.progreso}%` }} />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-12 col-md-6">
                    <div className="p-3 rounded-4 h-100 roadmap-subcard roadmap-subcard-pending">
                      <h3 className="h6 text-uppercase mb-3">Tareas pendientes</h3>
                      <ul className="mb-0 roadmap-list">
                      {stage.tareasPendientes.length > 0 ? (
                        stage.tareasPendientes.map((task) => <li key={task}>{task}</li>)
                      ) : (
                        <li>Sin pendientes.</li>
                      )}
                      </ul>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="p-3 rounded-4 h-100 roadmap-subcard roadmap-subcard-complete">
                      <h3 className="h6 text-uppercase mb-3">Tareas completas</h3>
                      <ul className="mb-0 roadmap-list">
                      {stage.tareasCompletas.length > 0 ? (
                        stage.tareasCompletas.map((task) => <li key={task}>{task}</li>)
                      ) : (
                        <li>Aun sin tareas completadas.</li>
                      )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mb-3 p-3 rounded-4 roadmap-subcard roadmap-subcard-resources">
                  <h3 className="h6 text-uppercase mb-3">Recursos relacionados</h3>
                  {stage.recursosRelacionados.length > 0 ? (
                    <ul className="mb-0 roadmap-list">
                      {stage.recursosRelacionados.map((resource) => (
                        <li key={resource}>{resource}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mb-0 text-muted">Sin recursos relacionados por ahora.</p>
                  )}
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <Link to={`/roadmap/etapas/${stage.id}`} className="btn btn-primary btn-sm">
                    Entrar a esta etapa
                  </Link>
                  <Link to={`/roadmap/etapas/${stage.id}`} className="btn btn-outline-primary btn-sm">
                    Ver detalle de tareas
                  </Link>
                  <Link to={`/roadmap/etapas/${stage.id}`} className="btn btn-outline-secondary btn-sm">
                    Ver recursos relacionados
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
