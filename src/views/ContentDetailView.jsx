import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getStageLabelByValue } from '../data/contentCatalog'
import { getPublicContentById } from '../utils/publicCatalogApi'
import {
  getContentProgress,
  getNextLesson,
  markContentCompleted,
  markContentStarted,
} from '../utils/contentProgressData'

export const ContentDetailView = () => {
  const navigate = useNavigate()
  const { contentId = '' } = useParams()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    const loadContent = async () => {
      const item = await getPublicContentById(contentId)
      setContent(item)
      setLoading(false)
    }

    loadContent()
  }, [contentId])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-info">Cargando contenido...</div>
        </div>
      </section>
    )
  }

  if (!content) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            No encontramos este recurso.
            <div className="mt-3">
              <Link to="/contenidos" className="btn btn-primary">
                Volver a biblioteca
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const progress = getContentProgress(content.id)
  const nextLesson = getNextLesson(content.id)

  const handleStartOrContinue = () => {
    markContentStarted(content.id)
  }

  const handleMarkCompleted = () => {
    markContentCompleted(content.id)
    alert('Contenido marcado como completado.')
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <p className="small text-muted text-uppercase mb-1">{content.tipo}</p>
            <h1 className="h3 fw-bold mb-2">{content.titulo}</h1>
            <p className="mb-4 text-muted">{content.descripcion}</p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="mb-1 text-muted">Categoria</p>
                  <p className="mb-0 fw-semibold">{content.tema}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="mb-1 text-muted">Etapa sugerida</p>
                  <p className="mb-0 fw-semibold">
                    {content.etapas.map((stage) => getStageLabelByValue(stage)).join(', ')}
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="mb-1 text-muted">Duracion</p>
                  <p className="mb-0 fw-semibold">{content.duracion}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h5">Modulos o lecciones</h2>
              <ul className="mb-0">
                {content.lecciones.map((lesson, index) => (
                  <li key={lesson.id}>
                    <Link to={`/contenidos/${content.id}/lecciones/${lesson.id}`}>
                      {index + 1}. {lesson.titulo}
                    </Link>{' '}
                    <span className="text-muted">({lesson.duracion})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h2 className="h5">Archivos o videos</h2>
              <ul className="mb-0">
                {content.materiales.map((file) => (
                  <li key={file.id}>
                    <a href={file.url}>Descargar {file.nombre}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h2 className="h6">Progreso</h2>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Avance del contenido</span>
                <span className="fw-semibold">{progress?.percentage || 0}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={progress?.percentage || 0} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{ width: `${progress?.percentage || 0}%` }} />
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <Link
                to={`/contenidos/${content.id}/lecciones/${nextLesson?.id || content.lecciones[0].id}`}
                onClick={handleStartOrContinue}
                className="btn btn-primary"
              >
                {progress?.started ? 'Continuar' : 'Iniciar'}
              </Link>
              <a href={content.materiales[0]?.url || '#'} className="btn btn-outline-primary">
                Descargar material
              </a>
              <button type="button" className="btn btn-outline-secondary" onClick={handleMarkCompleted}>
                Marcar como completado
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
