import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const statusOptions = ['solicitado', 'en revision', 'asignado', 'en proceso', 'finalizado']
const priorityOptions = ['baja', 'media', 'alta']

const statusBadgeClass = {
  solicitado: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
  'en revision': 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  asignado: 'bg-info-subtle text-info-emphasis border border-info-subtle',
  'en proceso': 'bg-primary-subtle text-primary-emphasis border border-primary-subtle',
  finalizado: 'bg-success-subtle text-success-emphasis border border-success-subtle'
}

export const AdminServiceRequestsView = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [items, setItems] = useState([])

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [internalNote, setInternalNote] = useState({})

  const fetchRequests = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/admin/service-requests', {
        params: {
          search: search || undefined,
          status: status || undefined,
          priority: priority || undefined
        }
      })

      setItems(data?.data || [])
      setError('')
    } catch (requestError) {
      setItems([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar la gestion de solicitudes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const quickUpdate = async (requestId, patch) => {
    try {
      await api.patch(`/admin/service-requests/${requestId}`, patch)
      await fetchRequests()
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar la solicitud')
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-11">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Gestion de solicitudes de servicio</h1>
            <p className="text-muted mb-0">Opera solicitudes entrantes y su seguimiento administrativo.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="searchInput">Buscar</label>
                <input id="searchInput" className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Usuario, correo o servicio" />
              </div>
              <div className="col-12 col-md-3">
                <label className="form-label" htmlFor="statusFilter">Estado</label>
                <select id="statusFilter" className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">Todos</option>
                  {statusOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-3">
                <label className="form-label" htmlFor="priorityFilter">Prioridad</label>
                <select id="priorityFilter" className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="">Todas</option>
                  {priorityOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <button type="button" className="btn btn-primary" onClick={fetchRequests}>Buscar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => { setSearch(''); setStatus(''); setPriority(''); }}>Limpiar</button>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            {loading ? (
              <div className="alert alert-info mb-0">Cargando solicitudes...</div>
            ) : error ? (
              <div className="alert alert-warning mb-0">{error}</div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Usuario</th>
                      <th>Empresa</th>
                      <th>Servicio solicitado</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Prioridad</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length > 0 ? items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div>{item.user.name}</div>
                          <small className="text-muted">{item.user.email}</small>
                        </td>
                        <td>{item.user.company || 'Sin empresa'}</td>
                        <td>{item.serviceName}</td>
                        <td>{new Date(item.createdAt).toLocaleDateString('es-MX')}</td>
                        <td>
                          <span className={`badge rounded-pill ${statusBadgeClass[item.status] || statusBadgeClass.solicitado}`}>{item.status}</span>
                        </td>
                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={item.priority || 'media'}
                            onChange={(e) => quickUpdate(item.id, { priority: e.target.value })}
                          >
                            {priorityOptions.map((priorityItem) => (
                              <option key={priorityItem} value={priorityItem}>{priorityItem}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className="d-flex flex-column gap-2">
                            <Link to={`/admin/solicitudes-servicio/${item.id}`} className="btn btn-sm btn-outline-primary">
                              Abrir detalle
                            </Link>
                            <select
                              className="form-select form-select-sm"
                              value={item.status}
                              onChange={(e) => quickUpdate(item.id, { status: e.target.value })}
                            >
                              {statusOptions.map((statusItem) => (
                                <option key={statusItem} value={statusItem}>{statusItem}</option>
                              ))}
                            </select>
                            <div className="input-group input-group-sm">
                              <input
                                className="form-control"
                                placeholder="Nota interna"
                                value={internalNote[item.id] || ''}
                                onChange={(e) => setInternalNote((prev) => ({ ...prev, [item.id]: e.target.value }))}
                              />
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => {
                                  const noteValue = internalNote[item.id]?.trim()
                                  if (!noteValue) return
                                  quickUpdate(item.id, { internalNote: noteValue })
                                  setInternalNote((prev) => ({ ...prev, [item.id]: '' }))
                                }}
                              >
                                Agregar nota
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="7" className="text-center text-muted py-4">No hay solicitudes para los filtros seleccionados.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
