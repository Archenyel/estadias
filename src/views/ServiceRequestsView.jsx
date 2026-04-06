import { Link } from 'react-router-dom'
import { getServiceRequests, getStatusLabel } from '../utils/serviceRequestsData'

export const ServiceRequestsView = () => {
  const requests = getServiceRequests()

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-10">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Mis servicios / seguimiento de solicitudes</h1>
            <p className="text-muted mb-4">
              Revisa el estado de cada solicitud y la proxima accion esperada.
            </p>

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
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.nombreServicio}</td>
                      <td>{request.fechaSolicitud}</td>
                      <td>{getStatusLabel(request.estado)}</td>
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
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
