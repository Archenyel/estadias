import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import api from '../api/axios'
import { getStatusBadgeClass, getStatusLabel } from '../utils/serviceRequestsData'

export const ServiceRequestDetailView = () => {
  const navigate = useNavigate()
  const { requestId = '' } = useParams()
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') || 'detalle'
  const [request, setRequest] = useState(null)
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

    const loadRequest = async () => {
      try {
        const { data } = await api.get(`/service-requests/${requestId}`)
        setRequest(data?.data || null)
      } catch (requestError) {
        setRequest(null)
        setError(requestError?.response?.data?.message || 'No se pudo cargar el detalle de la solicitud.')
      } finally {
        setLoading(false)
      }
    }

    loadRequest()
  }, [navigate, requestId])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="alert alert-info">Cargando detalle de solicitud...</div>
        </div>
      </section>
    )
  }

  if (!request) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            {error || 'No se encontro la solicitud seleccionada.'}
            <div className="mt-3">
              <Link className="btn btn-primary" to="/mis-servicios">
                Volver a servicios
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
            <h1 className="h3 fw-bold mb-1">Detalle de servicio solicitado</h1>
            <p className="text-muted mb-4">{request.nombreServicio}</p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Estado</p>
                  <p className="mb-0">
                    <span className={`badge rounded-pill ${getStatusBadgeClass(request.estado)}`}>
                      {getStatusLabel(request.estado)}
                    </span>
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Consultor asignado</p>
                  <p className="mb-0 fw-semibold">{request.consultorAsignado || 'Pendiente de asignacion'}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Proxima accion</p>
                  <p className="mb-0 fw-semibold">{request.proximaAccion}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h6">Notas clave</h2>
              <ul className="mb-0">
                {request.notasClave.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h2 className="h6">Fechas importantes</h2>
              <ul className="mb-0">
                {request.fechasImportantes.map((item) => (
                  <li key={`${item.etiqueta}-${item.fecha}`}>
                    {item.etiqueta}: {item.fecha}
                  </li>
                ))}
              </ul>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Entregables</h2>
                {request.entregables.length > 0 ? (
                  <ul className="mb-0">
                    {request.entregables.map((deliverable) => (
                      <li key={deliverable.id}>
                        <a href={deliverable.url}>Descargar {deliverable.nombre}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Aun no hay entregables disponibles.</p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <div id="sesiones" />
                <h2 className="h6">Sesiones asociadas</h2>
                {request.sesionesAsociadas.length > 0 ? (
                  <ul className="mb-0">
                    {request.sesionesAsociadas.map((session) => (
                      <li key={session.id}>
                        {session.fecha} - {session.tema}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">No hay sesiones asociadas por ahora.</p>
                )}
              </div>
            </div>

            {tab === 'historial' && (
              <div className="mb-4">
                <h2 className="h6">Historial</h2>
                <ul className="mb-0">
                  {request.historial.map((item) => (
                    <li key={`${item.fecha}-${item.estado}`}>
                      {item.fecha} - {getStatusLabel(item.estado)}: {item.detalle}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="alert alert-light border mb-4">
              <strong>Agregar comentario:</strong> disponible en version futura.
            </div>

            <div className="d-flex flex-wrap gap-2">
              <a href="#sesiones" className="btn btn-outline-primary">
                Ver sesiones
              </a>
              <a href={request.entregables[0]?.url || '#'} className="btn btn-outline-secondary">
                Descargar entregables
              </a>
              <Link className="btn btn-link" to={`/mis-servicios/${request.id}?tab=historial`}>
                Ver historial
              </Link>
              <Link className="btn btn-link" to="/mis-servicios">
                Volver al listado
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
