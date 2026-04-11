import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const toDateLabel = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Sin fecha'
  return date.toLocaleString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const AdminDashboardView = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const response = await api.get('/admin/dashboard')
        setData(response?.data?.data || null)
      } catch (requestError) {
        setData(null)
        setError(requestError?.response?.data?.message || 'No se pudo cargar el panel administrativo')
      } finally {
        setLoading(false)
      }
    }

    loadAdminData()
  }, [])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="alert alert-info">Cargando dashboard de administrador...</div>
        </div>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="alert alert-warning">{error || 'No hay datos para el dashboard administrativo.'}</div>
          <Link to="/app" className="btn btn-primary">Volver al inicio</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Dashboard de administrador</h1>
            <p className="text-muted mb-0">Control operativo general del MVP.</p>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-3">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Total de usuarios</p>
              <p className="fw-semibold mb-0">{data.totals.users}</p>
            </div>
          </div>
          <div className="col-12 col-md-3">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Usuarios nuevos (7 dias)</p>
              <p className="fw-semibold mb-0">{data.totals.newUsers}</p>
            </div>
          </div>
          <div className="col-12 col-md-3">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Servicios solicitados</p>
              <p className="fw-semibold mb-0">{data.totals.serviceRequested}</p>
            </div>
          </div>
          <div className="col-12 col-md-3">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Servicios activos</p>
              <p className="fw-semibold mb-0">{data.totals.serviceActive}</p>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4" id="usuarios">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Usuarios por pais</h2>
                {data.usersByCountry.length > 0 ? (
                  <ul className="mb-0">
                    {data.usersByCountry.map((item) => (
                      <li key={item.country}>{item.country}: {item.total}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin datos disponibles.</p>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Usuarios por etapa</h2>
                {data.usersByStage.length > 0 ? (
                  <ul className="mb-0">
                    {data.usersByStage.map((item) => (
                      <li key={item.stage}>{item.stage}: {item.total}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin datos disponibles.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4" id="contenidos">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Contenidos mas consultados</h2>
                {data.topContents.length > 0 ? (
                  <ul className="mb-0">
                    {data.topContents.map((item) => (
                      <li key={item.contentId}>{item.contentId}: {item.views} vistas</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Aun no hay consultas registradas.</p>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6" id="servicios">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Alertas operativas</h2>
                <ul className="mb-0">
                  {data.alerts.map((alert) => (
                    <li key={alert}>{alert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4" id="solicitudes">
          <div className="card-body p-4">
            <h2 className="h5">Actividad de usuarios</h2>
            {data.activity.length > 0 ? (
              <ul className="mb-0">
                {data.activity.map((item, index) => (
                  <li key={`${item.happenedAt}-${index}`}>
                    {toDateLabel(item.happenedAt)} - {item.userName} ({item.userRole}) - {item.detail}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted mb-0">Sin actividad reciente.</p>
            )}
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link to="/admin/usuarios" className="btn btn-outline-primary">Ir a usuarios</Link>
          <Link to="/admin/servicios" className="btn btn-outline-primary">Ir a servicios</Link>
          <Link to="/admin/contenidos" className="btn btn-outline-primary">Ir a contenidos</Link>
          <Link to="/admin/solicitudes-servicio" className="btn btn-primary">Revisar solicitudes</Link>
        </div>
      </div>
    </section>
  )
}
