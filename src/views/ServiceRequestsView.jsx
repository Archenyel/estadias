import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { getStatusBadgeClass, getStatusLabel } from '../utils/serviceRequestsData'

export const ServiceRequestsView = () => {
  const navigate = useNavigate()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
      return
    }

    const loadRequests = async () => {
      try {
        const { data } = await api.get('/service-requests')
        setRequests(data?.data || [])
      } catch (requestError) {
        setRequests([])
        setError(requestError?.response?.data?.message || 'No se pudieron cargar tus solicitudes.')
      } finally {
        setLoading(false)
      }
    }

    loadRequests()
  }, [navigate])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="alert alert-info">Cargando solicitudes...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-10">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Mis servicios / seguimiento de solicitudes</h1>
            <p className="text-muted mb-4">
              Revisa el estado de cada solicitud y la proxima accion esperada.
            </p>

            {error && <div className="alert alert-warning">{error}</div>}

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Servicio</th>
                    <th>Fecha de solicitud</th>
                    <th>Estado</th>
                    <th>Consultor asignado</th>
                    <th>Proxima accion</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.length > 0 ? (
                    requests.map((request) => (
                      <tr key={request.id}>
                        <td>{request.nombreServicio}</td>
                        <td>{request.fechaSolicitud}</td>
                        <td>
                          <span className={`badge rounded-pill ${getStatusBadgeClass(request.estado)}`}>
                            {getStatusLabel(request.estado)}
                          </span>
                        </td>
                        <td>{request.consultorAsignado || 'Pendiente'}</td>
                        <td>{request.proximaAccion}</td>
                        <td>
                          <div className="d-flex gap-2 flex-wrap">
                            <Link className="btn btn-sm btn-primary" to={`/mis-servicios/${request.id}`}>
                              Abrir detalle
                            </Link>
                            <Link className="btn btn-sm btn-outline-secondary" to={`/mis-servicios/${request.id}?tab=historial`}>
                              Ver historial
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        Aun no tienes solicitudes registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
