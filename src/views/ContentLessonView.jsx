import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'
import { getPublicContentById } from '../utils/publicCatalogApi'
import { getContentProgress, getNextLesson, markLessonSeen } from '../utils/contentProgressData'

export const ContentLessonView = () => {
  const navigate = useNavigate()
  const { contentId = '', lessonId = '' } = useParams()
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

  useEffect(() => {
    if (!content?.id || !lessonId) return

    api.post('/activity/content-view', {
      contentSlug: content.id,
      lessonId,
    }).catch(() => {
      // No bloquea la experiencia de usuario si falla el tracking.
    })
  }, [content?.id, lessonId])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-info">Cargando leccion...</div>
        </div>
      </section>
    )
  }

  if (!content) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">Contenido no encontrado.</div>
        </div>
      </section>
    )
  }

  const lesson = content.lecciones.find((item) => item.id === lessonId)
  if (!lesson) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">Leccion no encontrada.</div>
        </div>
      </section>
    )
  }

  const progress = getContentProgress(content.id)
  const nextLesson = getNextLesson(content.id)

  const markAsSeen = () => {
    markLessonSeen(content.id, lesson.id)
    alert('Leccion marcada como vista.')
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <p className="text-muted mb-1">{content.titulo}</p>
            <h1 className="h4 fw-bold mb-2">{lesson.titulo}</h1>
            <p className="text-muted mb-4">{lesson.descripcion}</p>

            <div className="mb-4">
              {lesson.tipo === 'video' && lesson.videoUrl && (
                <div className="ratio ratio-16x9">
                  <iframe src={lesson.videoUrl} title={lesson.titulo} allowFullScreen />
                </div>
              )}

              {lesson.tipo === 'pdf' && (
                <div>
                  <p>Revisa el documento PDF de esta leccion.</p>
                  <a href={lesson.pdfUrl || '#'} className="btn btn-outline-primary btn-sm">
                    Abrir PDF
                  </a>
                </div>
              )}

              {lesson.tipo === 'texto' && (
                <div className="alert alert-light border mb-0">{lesson.contenidoTexto}</div>
              )}

              {lesson.tipo === 'checklist' && (
                <ul className="mb-0">
                  {(lesson.checklist || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mb-4">
              <h2 className="h6">Recursos descargables</h2>
              <ul className="mb-0">
                {content.materiales.map((file) => (
                  <li key={file.id}>
                    <a href={file.url}>Descargar {file.nombre}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Avance del curso</span>
                <span className="fw-semibold">{progress?.percentage || 0}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={progress?.percentage || 0} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{ width: `${progress?.percentage || 0}%` }} />
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button type="button" className="btn btn-outline-primary" onClick={markAsSeen}>
                Marcar como visto
              </button>
              <a href={content.materiales[0]?.url || '#'} className="btn btn-outline-secondary">
                Descargar material
              </a>
              <Link
                to={`/contenidos/${content.id}/lecciones/${nextLesson?.id || lesson.id}`}
                className="btn btn-primary"
              >
                Siguiente
              </Link>
              <Link to={`/contenidos/${content.id}`} className="btn btn-link">
                Regresar al curso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
