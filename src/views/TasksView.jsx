import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getDashboardData } from '../utils/dashboardData'
import { roadmapStageTemplates } from '../data/roadmapCatalogs'
import { buildTaskId } from '../utils/taskDetailData'

export const TasksView = () => {
  const [searchParams] = useSearchParams()
  const stageId = searchParams.get('etapa')
  const [dashboardData, setDashboardData] = useState({
    tareasPrioritarias: [],
    proximosPasos: []
  })

  useEffect(() => {
    const loadDashboard = async () => {
      const nextData = await getDashboardData()
      setDashboardData({
        tareasPrioritarias: nextData.tareasPrioritarias || [],
        proximosPasos: nextData.proximosPasos || []
      })
    }

    loadDashboard()
  }, [])

  const selectedStageName = useMemo(() => {
    if (!stageId || !roadmapStageTemplates[stageId]) return null
    return roadmapStageTemplates[stageId].nombre
  }, [stageId])

  const stageTasks = useMemo(() => {
    if (!stageId || !roadmapStageTemplates[stageId]) return []
    return roadmapStageTemplates[stageId].tareas
  }, [stageId])

  const stageAccent = selectedStageName ? '#1d4ed8' : '#0f766e'

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div
          className="card border-0 shadow-sm mb-4"
          style={{
            background: `linear-gradient(135deg, ${stageAccent} 0%, #1e293b 100%)`,
            color: '#f8fafc',
          }}
        >
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Tareas y pendientes</h1>
            <p className="mb-0" style={{ color: 'rgba(248, 250, 252, 0.9)' }}>
              Organiza tu ejecucion semanal, da seguimiento a avances y abre cada tarea para registrar evidencia.
            </p>
          </div>
        </div>

        {selectedStageName && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <h2 className="h5 fw-bold mb-0">Etapa activa: {selectedStageName}</h2>
                <span className="badge rounded-pill" style={{ backgroundColor: '#dbeafe', color: '#1e3a8a' }}>
                  {stageTasks.length} tareas
                </span>
              </div>

              {stageTasks.length > 0 && (
                <div className="row g-3">
                  {stageTasks.map((task, index) => {
                    const taskId = buildTaskId(stageId, index)
                    return (
                      <div className="col-12 col-md-6" key={taskId}>
                        <Link
                          to={`/tareas/${taskId}?etapa=${stageId}`}
                          className="btn w-100 text-start d-flex align-items-center justify-content-between"
                          style={{
                            minHeight: '64px',
                            borderRadius: '12px',
                            border: '1px solid #cbd5e1',
                            backgroundColor: '#ffffff',
                            color: '#0f172a',
                          }}
                        >
                          <span className="fw-semibold">{task}</span>
                          <span style={{ color: '#2563eb' }}>Abrir</span>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h6 fw-bold mb-3">Tareas prioritarias</h2>
                {dashboardData.tareasPrioritarias.length > 0 ? (
                  <ul className="mb-0">
                    {dashboardData.tareasPrioritarias.map((item) => (
                      <li key={item} className="mb-2">{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">No hay tareas prioritarias por ahora.</p>
                )}
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h6 fw-bold mb-3">Proximos pasos</h2>
                {dashboardData.proximosPasos.length > 0 ? (
                  <ul className="mb-0">
                    {dashboardData.proximosPasos.map((item) => (
                      <li key={item} className="mb-2">{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin proximos pasos definidos aun.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
