import { Link } from 'react-router-dom'
import { getDashboardData } from '../utils/dashboardData'

export const DashboardView = () => {
  const data = getDashboardData()

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-1">Hola, {data.usuarioNombre}</h1>
            <p className="text-muted mb-4">{data.negocioNombre}</p>

            <div className="alert alert-primary" role="alert">
              <strong>Donde estoy:</strong> Etapa {data.etapaActual} ({data.nivelMadurez}).
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">Porcentaje de avance general</span>
                <span>{data.progresoGeneral}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={data.progresoGeneral} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{ width: `${data.progresoGeneral}%` }} />
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h5">Tareas prioritarias</h2>
                <ul className="mb-0">
                  {data.tareasPrioritarias.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h5">Proximos pasos</h2>
                <ul className="mb-0">
                  {data.proximosPasos.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h5">Que me recomiendan hacer ahora</h2>
              <ul className="mb-0">
                {data.recomendaciones.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Contenidos recomendados</h2>
                <ul className="mb-0">
                  {data.contenidosRecomendados.map((content) => (
                    <li key={content}>{content}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Servicios recomendados</h2>
                <ul className="mb-0">
                  {data.serviciosRecomendados.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Sesiones proximas</h2>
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
                <h2 className="h6">Alertas y pendientes</h2>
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
                Cargar evidencia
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
