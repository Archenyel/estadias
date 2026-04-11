import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import api from '../api/axios'
import { roadmapStageTemplates } from '../data/roadmapCatalogs'

const WRITER_ROLES = new Set(['emprendedor', 'empresa'])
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
    role: user.role || 'emprendedor',
  }
}

const normalizeGoogleDriveLink = (url = '') => {
  const trimmed = String(url).trim()
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

const isGoogleDriveLink = (url = '') => {
  return /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\//i.test(String(url).trim())
}

const buildTaskOptions = () => {
  return Object.entries(roadmapStageTemplates).flatMap(([stageId, stage]) => {
    const tasks = stage?.tareas || []
    return tasks.map((taskName, index) => ({
      value: `${stageId}-${index + 1}`,
      label: `${stage.nombre} - Tarea ${index + 1}: ${taskName}`,
      stageId,
      stageName: stage.nombre,
    }))
  })
}

const taskOptions = buildTaskOptions()

const getStageName = (stageId) => {
  if (!stageId) return null
  return roadmapStageTemplates?.[stageId]?.nombre || stageId
}

export const EvidenceCreateView = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const user = getCurrentUser()
  const canWrite = WRITER_ROLES.has(user.role)

  const [documentName, setDocumentName] = useState('')
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0])
  const [stageId, setStageId] = useState(searchParams.get('etapa') || '')
  const [taskId, setTaskId] = useState(searchParams.get('taskId') || '')
  const [driveLink, setDriveLink] = useState('')
  const [optionalNote, setOptionalNote] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)
  const [saving, setSaving] = useState(false)

  const stageTasks = useMemo(() => {
    return taskOptions.filter((option) => !stageId || option.stageId === stageId)
  }, [stageId])

  if (!canWrite) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-warning">
            Esta pantalla solo esta disponible para emprendedor o empresa.
            <div className="mt-3">
              <Link to="/evidencia" className="btn btn-primary">
                Volver al expediente
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const handleLoad = () => {
    const normalized = normalizeGoogleDriveLink(driveLink)
    if (!isGoogleDriveLink(normalized)) {
      alert('Ingresa un enlace valido de Google Drive o Google Docs.')
      setIsLoaded(false)
      return
    }

    setDriveLink(normalized)
    setIsLoaded(true)
    alert('Enlace cargado correctamente. Ya puedes guardar el documento.')
  }

  const handleSave = async () => {
    if (!documentName.trim()) {
      alert('Ingresa el nombre del documento.')
      return
    }

    if (!isLoaded) {
      alert('Primero usa la accion Cargar para validar el enlace de Google Drive.')
      return
    }

    const selectedTask = taskOptions.find((item) => item.value === taskId)

    try {
      setSaving(true)
      await api.post('/evidence', {
        title: documentName.trim(),
        documentType,
        stageId: stageId || null,
        stageName: stageId ? getStageName(stageId) : null,
        taskId: taskId || null,
        taskName: selectedTask?.label || null,
        driveUrl: driveLink,
        note: optionalNote.trim() || null,
        milestoneLabel: null,
      })

      alert('Documento guardado en el expediente.')
      navigate('/evidencia')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo guardar el documento'
      alert(message)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    navigate('/evidencia')
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Subir evidencia / documento</h1>
            <p className="text-muted mb-4">
              Registra avances usando enlaces de Google Drive en lugar de archivos directos.
            </p>

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label htmlFor="documentName" className="form-label">
                  Nombre del documento
                </label>
                <input
                  id="documentName"
                  className="form-control"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  placeholder="Ej. Evidencia de validacion comercial"
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="documentType" className="form-label">
                  Tipo de documento
                </label>
                <select
                  id="documentType"
                  className="form-select"
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                >
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="stageId" className="form-label">
                  Etapa asociada
                </label>
                <select
                  id="stageId"
                  className="form-select"
                  value={stageId}
                  onChange={(e) => {
                    setStageId(e.target.value)
                    setTaskId('')
                  }}
                >
                  <option value="">Sin etapa asociada</option>
                  {Object.entries(roadmapStageTemplates).map(([id, stage]) => (
                    <option key={id} value={id}>
                      {stage.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="taskId" className="form-label">
                  Tarea asociada
                </label>
                <select
                  id="taskId"
                  className="form-select"
                  value={taskId}
                  onChange={(e) => setTaskId(e.target.value)}
                >
                  <option value="">Sin tarea asociada</option>
                  {stageTasks.map((task) => (
                    <option key={task.value} value={task.value}>
                      {task.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="driveLink" className="form-label">
                  Archivo (enlace Google Drive)
                </label>
                <input
                  id="driveLink"
                  className="form-control"
                  value={driveLink}
                  onChange={(e) => {
                    setDriveLink(e.target.value)
                    setIsLoaded(false)
                  }}
                  placeholder="https://drive.google.com/..."
                />
              </div>

              <div className="col-12">
                <label htmlFor="optionalNote" className="form-label">
                  Nota opcional
                </label>
                <textarea
                  id="optionalNote"
                  className="form-control"
                  rows="3"
                  value={optionalNote}
                  onChange={(e) => setOptionalNote(e.target.value)}
                  placeholder="Comentario adicional sobre el avance"
                />
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <button type="button" className="btn btn-outline-primary" onClick={handleLoad}>
                Cargar
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar'}
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
