import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api/axios'

const statusOptions = ['solicitado', 'en revision', 'asignado', 'en proceso', 'finalizado']
const priorityOptions = ['baja', 'media', 'alta']

const toDate = (value) => {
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

export const AdminServiceRequestDetailView = () => {
  const { requestId = '' } = useParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('solicitado')
  const [priority, setPriority] = useState('media')
  const [nextAction, setNextAction] = useState('')
  const [internalNote, setInternalNote] = useState('')

  const loadDetail = async () => {
    try {
      setLoading(true)
      const { data: response } = await api.get(`/admin/service-requests/${requestId}`)
      const payload = response?.data
      setData(payload)
      setStatus(payload?.status || 'solicitado')
      setPriority(payload?.priority || 'media')
      setNextAction(payload?.nextAction || '')
      setError('')
    } catch (requestError) {
      setData(null)
      setError(requestError?.response?.data?.message || 'No se pudo cargar el detalle de la solicitud')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDetail()
  }, [requestId])

  const handleUpdate = async () => {
    try {
      await api.patch(`/admin/service-requests/${requestId}`, {
        status,
        priority,
        nextAction,
        internalNote: internalNote.trim() || null
      })

      setInternalNote('')
      await loadDetail()
      alert('Solicitud actualizada correctamente.')
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar la solicitud')
    }
  }

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="alert alert-info">Cargando detalle de solicitud...</div>
        </div>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="alert alert-warning">{error || 'No se encontro la solicitud.'}</div>
          <Link to="/admin/solicitudes-servicio" className="btn btn-primary">Volver a solicitudes</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Detalle de solicitud de servicio en admin</h1>
            <p className="text-muted mb-0">Gestion puntual de solicitud, historial y observaciones internas.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5">Datos del solicitante</h2>
            <ul className="mb-0">
              <li>Usuario: {data.user.name}</li>
              <li>Correo: {data.user.email}</li>
              <li>Empresa: {data.user.company || 'Sin empresa registrada'}</li>
              <li>Etapa del negocio: {data.user.stage || 'Sin etapa'}</li>
            </ul>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5">Necesidad expresada</h2>
            <p><strong>Objetivo:</strong> {data.objective}</p>
            <p><strong>Necesidad:</strong> {data.needDescription}</p>
            <p><strong>Servicio:</strong> {data.serviceName}</p>
            <p className="mb-0"><strong>Modalidad deseada:</strong> {data.desiredMode}</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5">Gestion de solicitud</h2>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label className="form-label">Estado</label>
                <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  {statusOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label">Prioridad</label>
                <select className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                  {priorityOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label">Vincular a seguimiento</label>
                <input className="form-control" value={nextAction} onChange={(e) => setNextAction(e.target.value)} placeholder="Proxima accion" />
              </div>
              <div className="col-12">
                <label className="form-label">Dejar observaciones (nota interna)</label>
                <textarea className="form-control" rows="2" value={internalNote} onChange={(e) => setInternalNote(e.target.value)} placeholder="Observacion interna para equipo admin" />
              </div>
            </div>
            <div className="mt-3 d-flex gap-2 flex-wrap">
              <button type="button" className="btn btn-primary" onClick={handleUpdate}>Guardar cambios</button>
              <Link to="/admin/solicitudes-servicio" className="btn btn-link">Volver al listado</Link>
            </div>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Historial</h2>
                {data.history.length > 0 ? (
                  <ul className="mb-0">
                    {data.history.map((item, idx) => (
                      <li key={`${item.fecha}-${idx}`}>{item.fecha} - {item.estado}: {item.detalle}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin historial.</p>
                )}
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Notas internas</h2>
                {data.internalNotes.length > 0 ? (
                  <ul className="mb-0">
                    {data.internalNotes.map((item, idx) => (
                      <li key={`${item.fecha}-${idx}`}>{toDate(item.fecha)} - {item.nota}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">No hay notas internas.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
