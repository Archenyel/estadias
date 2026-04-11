import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardData } from '../utils/dashboardData'

const sectionThemes = {
  priority: {
    title: 'Tareas y proximos pasos',
    border: '#bfdbfe',
    background: '#eff6ff',
  },
  pending: {
    title: 'Pendientes y recomendaciones',
    border: '#fde68a',
    background: '#fffbeb',
  },
  recommendations: {
    title: 'Contenidos y servicios sugeridos',
    border: '#bbf7d0',
    background: '#f0fdf4',
  },
  activity: {
    title: 'Agenda y alertas',
    border: '#fecaca',
    background: '#fef2f2',
  },
}

export const DashboardView = () => {
  const [data, setData] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      const nextData = await getDashboardData()
      setData(nextData)
    }

    loadData()
  }, [])

  if (!data) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-info">Cargando panel...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div
          className="card border-0 shadow-sm mb-4"
          style={{
            background: 'linear-gradient(130deg, #0f172a 0%, #1d4ed8 55%, #0ea5e9 100%)',
            color: '#f8fafc',
          }}
        >
          <div className="card-body p-4 p-md-5">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <div>
                <h1 className="h3 fw-bold mb-1">Hola, {data.usuarioNombre}</h1>
                <p className="mb-0" style={{ color: 'rgba(248, 250, 252, 0.9)' }}>{data.negocioNombre}</p>
              </div>
              <span className="badge text-bg-light px-3 py-2">Nivel {data.nivelMadurez}</span>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge px-3 py-2" style={{ backgroundColor: 'rgba(15, 23, 42, 0.35)' }}>Etapa: {data.etapaActual}</span>
              <span className="badge px-3 py-2" style={{ backgroundColor: 'rgba(15, 23, 42, 0.35)' }}>Progreso: {data.progresoGeneral}%</span>
            </div>

            <div>
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">Avance general</span>
                <span className="fw-semibold">{data.progresoGeneral}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={data.progresoGeneral} aria-valuemin="0" aria-valuemax="100" style={{ height: '12px' }}>
                <div className="progress-bar" style={{ width: `${data.progresoGeneral}%`, backgroundColor: '#34d399' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#ecfeff' }}>
              <div className="card-body">
                <p className="text-uppercase small text-muted mb-1">Tareas activas</p>
                <p className="display-6 fw-bold mb-0">{data.metricasResumen.tareasActivas}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#fef9c3' }}>
              <div className="card-body">
                <p className="text-uppercase small text-muted mb-1">Solicitudes activas</p>
                <p className="display-6 fw-bold mb-0">{data.metricasResumen.solicitudesActivas}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#fee2e2' }}>
              <div className="card-body">
                <p className="text-uppercase small text-muted mb-1">Alertas abiertas</p>
                <p className="display-6 fw-bold mb-0">{data.metricasResumen.alertasActivas}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-3" style={{ borderLeft: `6px solid ${sectionThemes.priority.border}`, backgroundColor: sectionThemes.priority.background }}>
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">{sectionThemes.priority.title}</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Tareas prioritarias</h3>
                <ul className="mb-0">
                  {data.tareasPrioritarias.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Proximos pasos</h3>
                <ul className="mb-0">
                  {data.proximosPasos.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-3" style={{ borderLeft: `6px solid ${sectionThemes.pending.border}`, backgroundColor: sectionThemes.pending.background }}>
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">{sectionThemes.pending.title}</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Que tengo pendiente</h3>
                <ul className="mb-0">
                  {data.pendientesResumen.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Que me recomiendan hacer ahora</h3>
                {data.recomendaciones.length > 0 ? (
                  <ul className="mb-0">
                    {data.recomendaciones.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mb-0 text-muted">Completa tu diagnostico para recibir recomendaciones inmediatas.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-3" style={{ borderLeft: `6px solid ${sectionThemes.recommendations.border}`, backgroundColor: sectionThemes.recommendations.background }}>
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">{sectionThemes.recommendations.title}</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Contenidos recomendados</h3>
                {data.contenidosRecomendados.length > 0 ? (
                  <ul className="mb-0">
                    {data.contenidosRecomendados.map((content) => (
                      <li key={content}>{content}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mb-0 text-muted">Sin contenidos sugeridos por ahora.</p>
                )}
              </div>
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Servicios recomendados</h3>
                {data.serviciosRecomendados.length > 0 ? (
                  <ul className="mb-0">
                    {data.serviciosRecomendados.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mb-0 text-muted">Sin servicios sugeridos por ahora.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: `6px solid ${sectionThemes.activity.border}`, backgroundColor: sectionThemes.activity.background }}>
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">{sectionThemes.activity.title}</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Sesiones proximas</h3>
                {data.sesionesProximas.length > 0 ? (
                  <ul className="mb-0">
                    {data.sesionesProximas.map((session) => (
                      <li key={`${session.fecha}-${session.tema}`}>
                        {session.fecha} - {session.tema}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">No tienes sesiones programadas por ahora.</p>
                )}
              </div>
              <div className="col-12 col-md-6">
                <h3 className="h6 text-uppercase text-muted">Alertas y pendientes</h3>
                {data.alertas.length > 0 ? (
                  <ul className="mb-0">
                    {data.alertas.map((alert) => (
                      <li key={alert}>{alert}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">No tienes alertas pendientes.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <h2 className="h6 text-uppercase text-muted mb-3">Accesos rapidos</h2>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/roadmap" className="btn btn-primary">
                Ir al roadmap
              </Link>
              <Link to="/tareas" className="btn btn-outline-primary">
                Abrir tareas
              </Link>
              <Link to="/servicios" className="btn btn-outline-primary">
                Ver servicios
              </Link>
              <Link to="/mis-servicios" className="btn btn-outline-primary">
                Mis servicios
              </Link>
              <Link to="/contenidos" className="btn btn-outline-primary">
                Ver contenidos
              </Link>
              <Link to="/evidencia" className="btn btn-outline-secondary">
                Expediente del emprendimiento
              </Link>
              <Link to="/perfil" className="btn btn-outline-secondary">
                Editar perfil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
