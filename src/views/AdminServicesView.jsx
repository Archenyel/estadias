import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const statusBadgeClass = {
  publicado: 'bg-success-subtle text-success-emphasis border border-success-subtle',
  borrador: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  desactivado: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
}

export const AdminServicesView = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [services, setServices] = useState([])
  const [filtersMeta, setFiltersMeta] = useState({
    categories: [],
    countries: [],
    modes: [],
    stages: [],
    statuses: []
  })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [country, setCountry] = useState('')
  const [mode, setMode] = useState('')
  const [stage, setStage] = useState('')
  const [status, setStatus] = useState('')

  const fetchServices = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/admin/services', {
        params: {
          search: search || undefined,
          category: category || undefined,
          country: country || undefined,
          mode: mode || undefined,
          stage: stage || undefined,
          status: status || undefined,
        }
      })

      setServices(data?.data?.items || [])
      setFiltersMeta(data?.data?.filters || filtersMeta)
      setError('')
    } catch (requestError) {
      setServices([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar la gestion de servicios')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = async () => {
    setSearch('')
    setCategory('')
    setCountry('')
    setMode('')
    setStage('')
    setStatus('')

    try {
      setLoading(true)
      const { data } = await api.get('/admin/services')
      setServices(data?.data?.items || [])
      setFiltersMeta(data?.data?.filters || filtersMeta)
      setError('')
    } catch (requestError) {
      setServices([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar la gestion de servicios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const handleToggleStatus = async (item) => {
    const nextStatus = item.status === 'desactivado' ? 'publicado' : 'desactivado'

    try {
      await api.patch(`/admin/services/${item.id}/status`, { status: nextStatus })
      await fetchServices()
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar el estatus del servicio')
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-11">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Gestion de servicios</h1>
            <p className="text-muted mb-0">Administra el portafolio de servicios del MVP.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="searchService">Buscar</label>
                <input id="searchService" className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nombre o descripcion" />
              </div>
              <div className="col-12 col-md-2">
                <label className="form-label" htmlFor="categoryFilter">Categoria</label>
                <select id="categoryFilter" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Todas</option>
                  {filtersMeta.categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label className="form-label" htmlFor="countryFilter">Pais</label>
                <select id="countryFilter" className="form-select" value={country} onChange={(e) => setCountry(e.target.value)}>
                  <option value="">Todos</option>
                  {filtersMeta.countries.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label className="form-label" htmlFor="modeFilter">Modalidad</label>
                <select id="modeFilter" className="form-select" value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option value="">Todas</option>
                  {filtersMeta.modes.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label className="form-label" htmlFor="statusFilter">Estatus</label>
                <select id="statusFilter" className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">Todos</option>
                  {filtersMeta.statuses.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label className="form-label" htmlFor="stageFilter">Etapa</label>
                <select id="stageFilter" className="form-select" value={stage} onChange={(e) => setStage(e.target.value)}>
                  <option value="">Todas</option>
                  {filtersMeta.stages.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <button type="button" className="btn btn-primary" onClick={fetchServices}>Buscar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={handleClear}>Limpiar filtros</button>
              <Link to="/admin/servicios/nuevo" className="btn btn-success">Crear</Link>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            {loading ? (
              <div className="alert alert-info mb-0">Cargando servicios...</div>
            ) : error ? (
              <div className="alert alert-warning mb-0">{error}</div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Servicio</th>
                      <th>Categoria</th>
                      <th>Pais</th>
                      <th>Modalidad</th>
                      <th>Precio</th>
                      <th>Estatus</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.length > 0 ? services.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>{item.countryCoverage}</td>
                        <td>{item.mode}</td>
                        <td>{item.price}</td>
                        <td><span className={`badge rounded-pill ${statusBadgeClass[item.status] || statusBadgeClass.borrador}`}>{item.status}</span></td>
                        <td>
                          <div className="d-flex flex-wrap gap-2">
                            <Link to={`/admin/servicios/${item.id}`} className="btn btn-sm btn-outline-primary">Editar</Link>
                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleToggleStatus(item)}>
                              {item.status === 'desactivado' ? 'Activar' : 'Desactivar'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="7" className="text-center text-muted py-4">No hay servicios para los filtros seleccionados.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
