import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const statusBadgeClass = {
  publicado: 'bg-success-subtle text-success-emphasis border border-success-subtle',
  borrador: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  desactivado: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
}

const formatDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Sin fecha'
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export const AdminContentsView = () => {
  const [items, setItems] = useState([])
  const [filtersMeta, setFiltersMeta] = useState({ categories: [], stages: [], statuses: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [stage, setStage] = useState('')
  const [status, setStatus] = useState('')

  const fetchContents = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/admin/contents', {
        params: {
          search: search || undefined,
          category: category || undefined,
          stage: stage || undefined,
          status: status || undefined,
        },
      })

      setItems(data?.data?.items || [])
      setFiltersMeta(data?.data?.filters || { categories: [], stages: [], statuses: [] })
      setError('')
    } catch (requestError) {
      setItems([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar la gestion de contenidos')
    } finally {
      setLoading(false)
    }
  }

  const handleClearFilters = async () => {
    setSearch('')
    setCategory('')
    setStage('')
    setStatus('')

    try {
      setLoading(true)
      const { data } = await api.get('/admin/contents')
      setItems(data?.data?.items || [])
      setFiltersMeta(data?.data?.filters || { categories: [], stages: [], statuses: [] })
      setError('')
    } catch (requestError) {
      setItems([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar la gestion de contenidos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContents()
  }, [])

  const handleToggleActive = async (item) => {
    const nextStatus = item.status === 'desactivado' ? 'publicado' : 'desactivado'

    try {
      await api.patch(`/admin/contents/${item.id}/status`, { status: nextStatus })
      await fetchContents()
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar el estatus')
    }
  }

  const handlePublish = async (item) => {
    try {
      await api.patch(`/admin/contents/${item.id}/status`, { status: 'publicado' })
      await fetchContents()
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo publicar el contenido')
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-11">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Gestion de contenidos</h1>
            <p className="text-muted mb-0">Administra biblioteca, cursos y recursos de capacitacion.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label htmlFor="searchContent" className="form-label">Buscar</label>
                <input
                  id="searchContent"
                  className="form-control"
                  placeholder="Titulo o descripcion"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-3">
                <label htmlFor="categoryFilter" className="form-label">Categoria</label>
                <select id="categoryFilter" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Todas</option>
                  {filtersMeta.categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-3">
                <label htmlFor="stageFilter" className="form-label">Etapa relacionada</label>
                <select id="stageFilter" className="form-select" value={stage} onChange={(e) => setStage(e.target.value)}>
                  <option value="">Todas</option>
                  {filtersMeta.stages.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="statusFilter" className="form-label">Estatus</label>
                <select id="statusFilter" className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">Todos</option>
                  {filtersMeta.statuses.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <button type="button" className="btn btn-primary" onClick={fetchContents}>Buscar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={handleClearFilters}>Limpiar filtros</button>
              <Link to="/admin/contenidos/nuevo" className="btn btn-success">Crear contenido</Link>
              <Link to="/admin/panel" className="btn btn-link">Volver al dashboard admin</Link>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            {loading ? (
              <div className="alert alert-info mb-0">Cargando contenidos...</div>
            ) : error ? (
              <div className="alert alert-warning mb-0">{error}</div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Titulo</th>
                      <th>Categoria</th>
                      <th>Etapa relacionada</th>
                      <th>Estatus</th>
                      <th>Fecha de creacion</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length > 0 ? (
                      items.map((item) => (
                        <tr key={item.id}>
                          <td>{item.title}</td>
                          <td>{item.category}</td>
                          <td>{item.stage}</td>
                          <td>
                            <span className={`badge rounded-pill ${statusBadgeClass[item.status] || statusBadgeClass.borrador}`}>
                              {item.status}
                            </span>
                          </td>
                          <td>{formatDate(item.createdAt)}</td>
                          <td>
                            <div className="d-flex flex-wrap gap-2">
                              <Link to={`/admin/contenidos/${item.id}`} className="btn btn-sm btn-outline-primary">
                                Editar
                              </Link>
                              <button type="button" className="btn btn-sm btn-outline-success" onClick={() => handlePublish(item)}>
                                Publicar
                              </button>
                              <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleToggleActive(item)}>
                                {item.status === 'desactivado' ? 'Activar' : 'Desactivar'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center text-muted py-4">No hay contenidos para los filtros seleccionados.</td>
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
