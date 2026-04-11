import { useMemo, useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { roadmapStageTemplates } from '../data/roadmapCatalogs'

const ALLOWED_ROLES = new Set(['emprendedor', 'empresa', 'admin', 'consultor'])

const DOCUMENT_TYPES = [
  'Acta',
  'Diagnostico',
  'Plan de trabajo',
  'Evidencia de avance',
  'Entregable',
  'Otro',
]

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const getCurrentUser = () => {
  const user = getLocalJson('user') || {}
  return {
    id: user.id ? String(user.id) : 'anon',
    role: user.role || 'emprendedor',
  }
}

const buildTaskOptions = () => {
  return Object.entries(roadmapStageTemplates).flatMap(([stageId, stage]) => {
    const tasks = stage?.tareas || []
    return tasks.map((taskName, index) => {
      const taskId = `${stageId}-${index + 1}`
      return {
        value: taskId,
        label: `${stage.nombre} - Tarea ${index + 1}: ${taskName}`,
        stageId,
        stageName: stage.nombre,
      }
    })
  })
}

const taskOptions = buildTaskOptions()

const getTaskLabel = (taskId) => {
  if (!taskId) return 'Sin tarea asociada'
  const found = taskOptions.find((item) => item.value === taskId)
  return found ? found.label : taskId
}

const getStageLabel = (stageId) => {
  if (!stageId) return 'Sin etapa asociada'
  return roadmapStageTemplates?.[stageId]?.nombre || stageId
}

export const EvidenceUploadView = () => {
  const user = getCurrentUser()
  const roleAllowed = ALLOWED_ROLES.has(user.role)

  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterType, setFilterType] = useState('Todos')

  const loadRecords = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/evidence')
      setRecords(data?.data || [])
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo cargar el expediente'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!roleAllowed) {
      setLoading(false)
      return
    }

    loadRecords()
  }, [roleAllowed])

  const handleDeleteRecord = async (recordId) => {
    const record = records.find((item) => item.id === recordId)
    if (!record) return

    const isOwner = String(record?.owner?.id) === String(user.id)
    if (!isOwner) {
      alert('Solo puedes eliminar evidencia propia.')
      return
    }

    const confirmed = window.confirm('Se eliminara este enlace del expediente. Deseas continuar?')
    if (!confirmed) return

    try {
      await api.delete(`/evidence/${recordId}`)
      await loadRecords()
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo eliminar la evidencia'
      alert(message)
    }
  }

  const filteredRecords = useMemo(() => {
    if (filterType === 'Todos') return records
    return records.filter((record) => record.documentType === filterType)
  }, [records, filterType])

  const relatedTasksCount = useMemo(() => {
    return new Set(records.filter((record) => Boolean(record.taskId)).map((record) => record.taskId)).size
  }, [records])

  const milestoneRecords = useMemo(() => {
    return records.filter((record) => Boolean(record.milestoneLabel))
  }, [records])

  if (!roleAllowed) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-warning">
            Tu rol actual no tiene acceso al expediente del emprendimiento.
            <div className="mt-3">
              <Link to="/app" className="btn btn-primary">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Expediente del emprendimiento</h1>
            <p className="text-muted mb-0">
              Centraliza documentos, avances e hitos usando enlaces de Google Drive.
            </p>
            <div className="mt-3">
              <Link to="/evidencia/subir" className="btn btn-primary">
                Subir evidencia / documento
              </Link>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Documentos enlazados</p>
              <p className="fw-semibold mb-0">{records.length}</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Hitos alcanzados</p>
              <p className="fw-semibold mb-0">{milestoneRecords.length}</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded h-100">
              <p className="text-muted mb-1">Tareas relacionadas</p>
              <p className="fw-semibold mb-0">{relatedTasksCount}</p>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5 mb-3">Subida de evidencias</h2>
            <p className="text-muted mb-3">
              Usa la pantalla de carga para registrar nombre, tipo, etapa, tarea, enlace de Google Drive y nota opcional.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/evidencia/subir" className="btn btn-primary">
                Ir a subir evidencia
              </Link>
              <Link to="/tareas" className="btn btn-outline-secondary">
                Ver tareas
              </Link>
              <Link to="/roadmap" className="btn btn-outline-secondary">
                Ver etapas
              </Link>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h2 className="h5 mb-0">Documentos del expediente</h2>
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="typeFilter" className="form-label mb-0">
                  Tipo
                </label>
                <select
                  id="typeFilter"
                  className="form-select"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="Todos">Todos</option>
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <p className="text-muted mb-0">Cargando expediente...</p>
            ) : filteredRecords.length === 0 ? (
              <p className="text-muted mb-0">Aun no hay documentos registrados en el expediente.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th scope="col">Documento</th>
                      <th scope="col">Tipo</th>
                      <th scope="col">Etapa/Tarea</th>
                      <th scope="col">Usuario</th>
                      <th scope="col">Fecha</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((record) => {
                      const isOwner = String(record?.owner?.id) === String(user.id)
                      const dateLabel = new Date(record.createdAt).toLocaleDateString('es-MX', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                      })

                      return (
                        <tr key={record.id}>
                          <td>
                            <strong>{record.title}</strong>
                            {record.note ? <div className="small text-muted mt-1">Nota: {record.note}</div> : null}
                          </td>
                          <td>{record.documentType}</td>
                          <td>
                            <div>{getStageLabel(record.stageId)}</div>
                            <small className="text-muted">{record.taskName || getTaskLabel(record.taskId)}</small>
                          </td>
                          <td>
                            <div>{record?.owner?.name || 'Usuario'}</div>
                            <small className="text-muted text-capitalize">{record?.owner?.role || 'sin rol'}</small>
                          </td>
                          <td>{dateLabel}</td>
                          <td>
                            <div className="d-flex flex-wrap gap-2">
                              <a href={record.driveUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary">
                                Ver
                              </a>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDeleteRecord(record.id)}
                                disabled={!isOwner}
                                title={isOwner ? 'Eliminar enlace propio' : 'Solo puedes eliminar evidencia propia'}
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <h2 className="h5 mb-3">Hitos alcanzados</h2>
            {milestoneRecords.length === 0 ? (
              <p className="text-muted mb-0">Aun no hay hitos registrados en el expediente.</p>
            ) : (
              <ul className="mb-0">
                {milestoneRecords.map((record) => (
                  <li key={record.id}>
                    {record.milestoneLabel}
                    {record.taskName ? ` - ${record.taskName}` : ''}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
