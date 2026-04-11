import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const formatDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Sin fecha'
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

const statusBadgeClass = {
  activo: 'bg-success-subtle text-success-emphasis border border-success-subtle',
  inactivo: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
}

export const AdminUsersView = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [users, setUsers] = useState([])
  const [filtersMeta, setFiltersMeta] = useState({
    countries: [],
    roles: [],
    stages: [],
    statuses: ['activo', 'inactivo'],
  })
  const [search, setSearch] = useState('')
  const [country, setCountry] = useState('')
  const [role, setRole] = useState('')
  const [stage, setStage] = useState('')
  const [status, setStatus] = useState('')

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/admin/users', {
        params: {
          search: search || undefined,
          country: country || undefined,
          role: role || undefined,
          stage: stage || undefined,
          status: status || undefined,
        },
      })

      setUsers(data?.data?.users || [])
      setFiltersMeta(data?.data?.filters || filtersMeta)
      setError('')
    } catch (requestError) {
      setUsers([])
      setError(requestError?.response?.data?.message || 'No se pudo cargar el listado de usuarios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleSearch = () => {
    fetchUsers()
  }

  const resetFilters = () => {
    setSearch('')
    setCountry('')
    setRole('')
    setStage('')
    setStatus('')
  }

  const handleToggleStatus = async (user) => {
    const nextStatus = user.status === 'activo' ? 'inactivo' : 'activo'

    try {
      await api.patch(`/admin/users/${user.id}/status`, { status: nextStatus })
      await fetchUsers()
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar el estatus')
    }
  }

  const totalByRole = useMemo(() => {
    return users.reduce((acc, item) => {
      const current = acc[item.userType] || 0
      acc[item.userType] = current + 1
      return acc
    }, {})
  }, [users])

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-11">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Gestion de usuarios</h1>
            <p className="text-muted mb-0">Administra cuentas, filtros y estado operativo de usuarios.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label htmlFor="searchInput" className="form-label">Buscar</label>
                <input
                  id="searchInput"
                  className="form-control"
                  placeholder="Nombre o correo"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="countryFilter" className="form-label">Pais</label>
                <select id="countryFilter" className="form-select" value={country} onChange={(e) => setCountry(e.target.value)}>
                  <option value="">Todos</option>
                  {filtersMeta.countries.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="roleFilter" className="form-label">Tipo usuario</label>
                <select id="roleFilter" className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="">Todos</option>
                  {filtersMeta.roles.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="stageFilter" className="form-label">Etapa</label>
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
              <button type="button" className="btn btn-primary" onClick={handleSearch}>Buscar</button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  resetFilters()
                  setTimeout(() => {
                    fetchUsers()
                  }, 0)
                }}
              >
                Limpiar filtros
              </button>
              <Link to="/admin/panel" className="btn btn-link">Volver al dashboard admin</Link>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          {Object.entries(totalByRole).map(([key, value]) => (
            <div className="col-12 col-md-3" key={key}>
              <div className="p-3 border rounded h-100">
                <p className="text-muted mb-1 text-capitalize">{key}</p>
                <p className="fw-semibold mb-0">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            {loading ? (
              <div className="alert alert-info mb-0">Cargando usuarios...</div>
            ) : error ? (
              <div className="alert alert-warning mb-0">{error}</div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Pais</th>
                      <th>Tipo de usuario</th>
                      <th>Etapa</th>
                      <th>Fecha de alta</th>
                      <th>Estatus</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.country || 'Sin pais'}</td>
                          <td className="text-capitalize">{user.userType}</td>
                          <td>{user.stage || 'Sin etapa'}</td>
                          <td>{formatDate(user.createdAt)}</td>
                          <td>
                            <span className={`badge rounded-pill ${statusBadgeClass[user.status] || statusBadgeClass.inactivo}`}>
                              {user.status}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex flex-wrap gap-2">
                              <Link to={`/admin/usuarios/${user.id}`} className="btn btn-sm btn-outline-primary">
                                Abrir perfil
                              </Link>
                              <Link to={`/admin/usuarios/${user.id}?edit=1`} className="btn btn-sm btn-outline-secondary">
                                Editar
                              </Link>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleToggleStatus(user)}
                              >
                                {user.status === 'activo' ? 'Desactivar' : 'Activar'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center text-muted py-4">No se encontraron usuarios con los filtros seleccionados.</td>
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
