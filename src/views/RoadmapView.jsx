import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRoadmapData } from '../utils/roadmapData'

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
      <div className="col-12 col-lg-9">
        <div className="mb-4">
          <h1 className="h3 fw-bold mb-2">Roadmap general</h1>
          <p className="text-muted mb-0">
            {negocioNombre}: mapa de avance por etapas para perfil tipo {userType}.
          </p>
        </div>

        <div className="d-grid gap-3">
          {stages.map((stage, index) => (
            <article key={stage.id} className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                  <div>
                    <p className="text-muted mb-1">Etapa {index + 1}</p>
                    <h2 className="h5 mb-1">{stage.nombre}</h2>
                    <p className="mb-0 text-muted">{stage.descripcion}</p>
                  </div>
                  <span className="badge text-bg-light border">{stage.statusLabel}</span>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small text-muted">Progreso de etapa</span>
                    <span className="small fw-semibold">{stage.progreso}%</span>
                  </div>
                  <div className="progress" role="progressbar" aria-valuenow={stage.progreso} aria-valuemin="0" aria-valuemax="100">
                    <div className="progress-bar" style={{ width: `${stage.progreso}%` }} />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-12 col-md-6">
                    <h3 className="h6">Tareas pendientes</h3>
                    <ul className="mb-0">
                      {stage.tareasPendientes.length > 0 ? (
                        stage.tareasPendientes.map((task) => <li key={task}>{task}</li>)
                      ) : (
                        <li>Sin pendientes.</li>
                      )}
                    </ul>
                  </div>
                  <div className="col-12 col-md-6">
                    <h3 className="h6">Tareas completas</h3>
                    <ul className="mb-0">
                      {stage.tareasCompletas.length > 0 ? (
                        stage.tareasCompletas.map((task) => <li key={task}>{task}</li>)
                      ) : (
                        <li>Aun sin tareas completadas.</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="mb-3">
                  <h3 className="h6">Recursos relacionados</h3>
                  {stage.recursosRelacionados.length > 0 ? (
                    <ul className="mb-0">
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
