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

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-3">Tareas y pendientes</h1>
            {selectedStageName && (
              <p className="text-muted mb-3">Vista enfocada en la etapa: {selectedStageName}</p>
            )}

            {stageTasks.length > 0 && (
              <div className="mb-4">
                <h2 className="h6">Tareas de la etapa</h2>
                <ul className="mb-0">
                  {stageTasks.map((task, index) => {
                    const taskId = buildTaskId(stageId, index)
                    return (
                      <li key={taskId}>
                        <Link to={`/tareas/${taskId}?etapa=${stageId}`}>{task}</Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <h2 className="h6">Tareas prioritarias</h2>
                <ul className="mb-0">
                  {dashboardData.tareasPrioritarias.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Proximos pasos</h2>
                <ul className="mb-0">
                  {dashboardData.proximosPasos.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
