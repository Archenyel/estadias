import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { publicServiceFilters, getPublicServices } from '../utils/publicCatalogApi'

export const ServicesView = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const preselectedStage = searchParams.get('etapa') || ''
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [servicesData, setServicesData] = useState([])

  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('')
  const [stage, setStage] = useState(preselectedStage)
  const [country, setCountry] = useState('')
  const [mode, setMode] = useState('')

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true)
        const items = await getPublicServices()
        setServicesData(items)
        setError('')
      } catch (requestError) {
        setServicesData([])
        setError(requestError?.response?.data?.message || 'No se pudo cargar el catalogo de servicios')
      } finally {
        setLoading(false)
      }
    }

    loadServices()
  }, [])

  const filteredServices = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    return servicesData.filter((service) => {
      const matchesTerm =
        term.length === 0 ||
        service.nombre.toLowerCase().includes(term) ||
        service.descripcion.toLowerCase().includes(term)
      const matchesCategory = !category || service.categoria === category
      const matchesStage = !stage || service.etapas.includes(stage)
      const matchesCountry = !country || service.paises.includes(country) || service.paises.includes('Regional')
      const matchesMode = !mode || service.modalidad === mode

      return matchesTerm && matchesCategory && matchesStage && matchesCountry && matchesMode
    })
  }, [searchTerm, category, stage, country, mode, servicesData])

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Catalogo de servicios</h1>
            <p className="text-muted mb-4">
              Explora servicios disponibles y solicita el que mejor se adapte a tu etapa.
            </p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="searchService">
                  Buscar servicio
                </label>
                <input
                  id="searchService"
                  className="form-control"
                  placeholder="Buscar por nombre o descripcion"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="filterCategory">
                  Tema
                </label>
                <select id="filterCategory" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Todos</option>
                  {publicServiceFilters.categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="filterStage">
                  Etapa
                </label>
                <select id="filterStage" className="form-select" value={stage} onChange={(e) => setStage(e.target.value)}>
                  <option value="">Todas</option>
                  {publicServiceFilters.stages.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="filterCountry">
                  Pais o cobertura
                </label>
                <select id="filterCountry" className="form-select" value={country} onChange={(e) => setCountry(e.target.value)}>
                  <option value="">Todos</option>
                  {publicServiceFilters.countries.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="filterMode">
                  Modalidad
                </label>
                <select id="filterMode" className="form-select" value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option value="">Todas</option>
                  {publicServiceFilters.modes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="alert alert-info border mb-0">Cargando catalogo de servicios...</div>
            ) : error ? (
              <div className="alert alert-warning border mb-0">{error}</div>
            ) : (
              <div className="row g-3">
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <div className="col-12 col-md-6" key={service.id}>
                    <article className="border rounded p-3 h-100">
                      <p className="small text-muted text-uppercase mb-1">{service.tipoServicio}</p>
                      <h2 className="h6 mb-1">{service.nombre}</h2>
                      <p className="small text-muted mb-2">{service.categoria}</p>
                      <p className="mb-2">{service.descripcion}</p>
                      <p className="mb-2">
                        <strong>Modalidad:</strong> {service.modalidad}
                      </p>
                      <p className="mb-3">
                        <strong>Precio:</strong> {service.precio}
                      </p>
                      <div className="d-flex flex-wrap gap-2">
                        <Link className="btn btn-sm btn-outline-primary" to={`/servicios/${service.id}`}>
                          Abrir detalle
                        </Link>
                        <Link className="btn btn-sm btn-primary" to={`/servicios/${service.id}/solicitar`}>
                          Solicitar servicio
                        </Link>
                      </div>
                    </article>
                  </div>
                ))
              ) : (
                <div className="col-12">
                  <div className="alert alert-light border mb-0">No hay servicios que coincidan con tus filtros.</div>
                </div>
              )}
              </div>
            )}

            <div className="mt-4">
              <Link className="btn btn-link ps-0" to="/mis-servicios">
                Ir a mis servicios y seguimiento de solicitudes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
