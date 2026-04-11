import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { contentCategories, contentStageTags } from '../data/contentCatalog'
import { getPublicContents } from '../utils/publicCatalogApi'

const contentTypeLabels = {
  curso: 'Cursos',
  plantilla: 'Plantillas',
  guia: 'Guias',
  descargable: 'Materiales descargables'
}

export const ContentsView = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const stageFromQuery = searchParams.get('etapa') || ''
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [contents, setContents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStage, setSelectedStage] = useState(stageFromQuery)

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    const loadContents = async () => {
      try {
        setLoading(true)
        const items = await getPublicContents()
        setContents(items)
        setError('')
      } catch (requestError) {
        setContents([])
        setError(requestError?.response?.data?.message || 'No se pudo cargar la biblioteca de contenidos')
      } finally {
        setLoading(false)
      }
    }

    loadContents()
  }, [])

  const filteredContents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    return contents.filter((item) => {
      const matchesTerm =
        term.length === 0 ||
        item.titulo.toLowerCase().includes(term) ||
        item.descripcion.toLowerCase().includes(term)
      const matchesCategory = !selectedCategory || item.tema === selectedCategory
      const matchesStage = !selectedStage || item.etapas.includes(selectedStage)

      return matchesTerm && matchesCategory && matchesStage
    })
  }, [searchTerm, selectedCategory, selectedStage, contents])

  const selectedStageLabel = useMemo(() => {
    const current = contentStageTags.find((stage) => stage.value === selectedStage)
    return current ? current.label : null
  }, [selectedStage])

  const typeCounts = useMemo(() => {
    return filteredContents.reduce(
      (acc, item) => {
        acc[item.tipo] = (acc[item.tipo] || 0) + 1
        return acc
      },
      {
        curso: 0,
        plantilla: 0,
        guia: 0,
        descargable: 0
      }
    )
  }, [filteredContents])

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Biblioteca de contenidos</h1>
            <p className="text-muted mb-3">
              Explora cursos, plantillas, guias y materiales descargables.
            </p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-5">
                <label htmlFor="buscadorContenido" className="form-label">
                  Buscador
                </label>
                <input
                  id="buscadorContenido"
                  className="form-control"
                  placeholder="Buscar por titulo o descripcion"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="col-12 col-md-4">
                <label htmlFor="filtroTema" className="form-label">
                  Filtro por tema
                </label>
                <select
                  id="filtroTema"
                  className="form-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">Todos los temas</option>
                  {contentCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-3">
                <label htmlFor="filtroEtapa" className="form-label">
                  Filtro por etapa
                </label>
                <select
                  id="filtroEtapa"
                  className="form-select"
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                >
                  <option value="">Todas las etapas</option>
                  {contentStageTags.map((stage) => (
                    <option key={stage.value} value={stage.value}>
                      {stage.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedStageLabel && (
              <p className="small text-muted">Filtrando por etapa: {selectedStageLabel}</p>
            )}

            <div className="row g-2 mb-4">
              {Object.entries(contentTypeLabels).map(([type, label]) => (
                <div className="col-12 col-sm-6 col-lg-3" key={type}>
                  <div className="border rounded p-2 h-100">
                    <p className="small text-muted mb-1">{label}</p>
                    <p className="mb-0 fw-semibold">{typeCounts[type]}</p>
                  </div>
                </div>
              ))}
            </div>

            {loading ? (
              <div className="alert alert-info border mb-0">Cargando biblioteca de contenidos...</div>
            ) : error ? (
              <div className="alert alert-warning border mb-0">{error}</div>
            ) : (
              <div className="row g-3">
              {filteredContents.length > 0 ? (
                filteredContents.map((item) => (
                  <div className="col-12 col-md-6" key={item.id}>
                    <article className="border rounded p-3 h-100">
                      <p className="small text-muted mb-1 text-uppercase">{item.tipo}</p>
                      <h2 className="h6 mb-1">{item.titulo}</h2>
                      <p className="small text-muted mb-2">Tema: {item.tema}</p>
                      <p className="small text-muted mb-2">Duracion: {item.duracion}</p>
                      <p className="mb-3">{item.descripcion}</p>
                      <div className="d-flex flex-wrap gap-2">
                        {item.tipo === 'curso' ? (
                          <Link className="btn btn-primary btn-sm" to={`/contenidos/${item.id}`}>
                            Iniciar curso
                          </Link>
                        ) : (
                          <Link className="btn btn-outline-primary btn-sm" to={`/contenidos/${item.id}`}>
                            Abrir recurso
                          </Link>
                        )}
                      </div>
                    </article>
                  </div>
                ))
              ) : (
                <div className="col-12">
                  <div className="alert alert-light border mb-0">
                    No hay contenidos que coincidan con tu busqueda o filtros.
                  </div>
                </div>
              )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
