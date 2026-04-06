import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getTaskDetailData, updateTaskState } from '../utils/taskDetailData'

export const TaskDetailView = () => {
  const { taskId = '' } = useParams()
  const [searchParams] = useSearchParams()
  const stageId = searchParams.get('etapa') || ''

  const task = useMemo(() => getTaskDetailData({ taskId, stageId }), [taskId, stageId])

  const [evidenceInput, setEvidenceInput] = useState('')
  const [noteInput, setNoteInput] = useState('')
  const [localTask, setLocalTask] = useState(task)

  if (!localTask) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            No encontramos esta tarea. Vuelve a la lista para seleccionar una valida.
            <div className="mt-3">
              <Link to="/tareas" className="btn btn-primary">
                Volver a tareas
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const syncTask = (patch) => {
    const updated = updateTaskState({ taskId: localTask.id, patch })
    setLocalTask((prev) => ({
      ...prev,
      ...updated,
      archivosVinculados: updated.evidencias || prev.archivosVinculados,
      notas: updated.notas || prev.notas,
    }))
  }

  const setInProgress = () => {
    syncTask({ estado: 'En progreso' })
    alert('Tarea marcada como en progreso.')
  }

  const setCompleted = () => {
    syncTask({ estado: 'Completada' })
    alert('Tarea marcada como completada.')
  }

  const addEvidence = () => {
    if (!evidenceInput.trim()) return
    const evidencias = [...localTask.archivosVinculados, evidenceInput.trim()]
    syncTask({ evidencias })
    setEvidenceInput('')
  }

  const addNote = () => {
    if (!noteInput.trim()) return
    const notas = [...localTask.notas, noteInput.trim()]
    syncTask({ notas })
    setNoteInput('')
  }

  const updateField = (field, value) => {
    syncTask({ [field]: value })
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <p className="text-muted mb-1">{localTask.negocio}</p>
            <h1 className="h3 fw-bold mb-2">{localTask.nombre}</h1>
            <p className="text-muted mb-4">Etapa: {localTask.stageName}</p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <label htmlFor="prioridad" className="form-label">
                  Prioridad
                </label>
                <select
                  id="prioridad"
                  className="form-select"
                  value={localTask.prioridad}
                  onChange={(e) => updateField('prioridad', e.target.value)}
                >
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
              </div>

              <div className="col-12 col-md-4">
                <label htmlFor="fechaObjetivo" className="form-label">
                  Fecha objetivo (opcional)
                </label>
                <input
                  id="fechaObjetivo"
                  type="date"
                  className="form-control"
                  value={localTask.fechaObjetivo}
                  onChange={(e) => updateField('fechaObjetivo', e.target.value)}
                />
              </div>

              <div className="col-12 col-md-4">
                <label htmlFor="estado" className="form-label">
                  Estado
                </label>
                <input id="estado" className="form-control" value={localTask.estado} readOnly />
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h6">Descripcion</h2>
              <p className="mb-0">{localTask.descripcion}</p>
            </div>

            <div className="mb-4">
              <h2 className="h6">Instrucciones</h2>
              <ul className="mb-0">
                {localTask.instrucciones.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h2 className="h6">Archivos vinculados / evidencias</h2>
              {localTask.archivosVinculados.length > 0 ? (
                <ul className="mb-3">
                  {localTask.archivosVinculados.map((evidence) => (
                    <li key={evidence}>{evidence}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">Aun no hay evidencias cargadas.</p>
              )}
              <div className="d-flex gap-2">
                <input
                  className="form-control"
                  value={evidenceInput}
                  onChange={(e) => setEvidenceInput(e.target.value)}
                  placeholder="URL o referencia de evidencia"
                />
                <button type="button" className="btn btn-outline-primary" onClick={addEvidence}>
                  Cargar evidencia
                </button>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h6">Notas</h2>
              {localTask.notas.length > 0 ? (
                <ul className="mb-3">
                  {localTask.notas.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No hay notas registradas.</p>
              )}
              <div className="d-flex gap-2">
                <input
                  className="form-control"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Agregar nota"
                />
                <button type="button" className="btn btn-outline-secondary" onClick={addNote}>
                  Agregar nota
                </button>
              </div>
            </div>

            <div className="alert alert-light border mb-4">
              <strong>Comentarios de equipo/admin:</strong> disponible en una siguiente version.
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button type="button" className="btn btn-outline-primary" onClick={setInProgress}>
                Marcar como en progreso
              </button>
              <button type="button" className="btn btn-primary" onClick={setCompleted}>
                Marcar como completada
              </button>
              <Link to={`/evidencia?taskId=${localTask.id}&etapa=${localTask.stageId}`} className="btn btn-outline-secondary">
                Ir a cargar evidencia
              </Link>
              <Link to={`/tareas?etapa=${localTask.stageId}`} className="btn btn-link">
                Volver a tareas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
