import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { baseStages, countryCatalog, sectorCatalog } from '../data/diagnosticCatalogs'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const stageOptions = ['Descubrimiento', 'Validacion', 'Crecimiento', 'Consolidacion']

export const ProfileView = () => {
  const navigate = useNavigate()
  const sessionUser = getLocalJson('user') || {}

  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    nombreNegocio: '',
    sector: '',
    pais: '',
    etapaActual: baseStages[0],
    descripcion: '',
    objetivos: '',
    webRedes: '',
  })

  useEffect(() => {
    const allowedRoles = new Set(['emprendedor', 'empresa'])
    if (sessionUser?.role && !allowedRoles.has(sessionUser.role)) {
      navigate('/panel', { replace: true })
      return
    }

    const loadProfile = async () => {
      try {
        const { data } = await api.get('/profile')
        const profile = data?.data

        setFormData({
          nombre: profile?.user?.firstName || sessionUser.name || '',
          apellido: profile?.user?.lastName || '',
          email: profile?.user?.email || sessionUser.email || '',
          telefono: profile?.user?.phone || '',
          nombreNegocio: profile?.business?.businessName || '',
          sector: profile?.business?.sector || '',
          pais: profile?.business?.country || profile?.user?.country || '',
          etapaActual: profile?.business?.currentStage || baseStages[0],
          descripcion: profile?.business?.description || '',
          objetivos: profile?.business?.objectives || '',
          webRedes: profile?.business?.websiteSocial || '',
        })
      } catch {
        setFormData((prev) => ({
          ...prev,
          nombre: sessionUser.name || '',
          email: sessionUser.email || ''
        }))
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate, sessionUser.email, sessionUser.name, sessionUser.role])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = async () => {
    try {
      await api.put('/profile', {
        firstName: formData.nombre,
        lastName: formData.apellido,
        email: formData.email,
        phone: formData.telefono,
        country: formData.pais,
        businessName: formData.nombreNegocio,
        sector: formData.sector,
        currentStage: formData.etapaActual,
        description: formData.descripcion,
        objectives: formData.objetivos,
        websiteSocial: formData.webRedes,
      })

      setIsEditing(false)
      alert('Perfil actualizado correctamente.')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo actualizar el perfil'
      alert(message)
    }
  }

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="alert alert-info">Cargando perfil...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Mi perfil / Perfil del negocio</h1>
            <p className="text-muted mb-4">
              Consulta y edita tus datos personales y de tu emprendimiento.
            </p>

            <div className="row g-4">
              <div className="col-12">
                <h2 className="h5 mb-3">Datos personales</h2>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="nombre" className="form-label">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  className="form-control"
                  value={formData.nombre}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="apellido" className="form-label">
                  Apellido
                </label>
                <input
                  id="apellido"
                  name="apellido"
                  className="form-control"
                  value={formData.apellido}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="email" className="form-label">
                  Correo electronico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="telefono" className="form-label">
                  Telefono
                </label>
                <input
                  id="telefono"
                  name="telefono"
                  className="form-control"
                  value={formData.telefono}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12 mt-2">
                <h2 className="h5 mb-3">Datos del negocio</h2>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="nombreNegocio" className="form-label">
                  Nombre del negocio
                </label>
                <input
                  id="nombreNegocio"
                  name="nombreNegocio"
                  className="form-control"
                  value={formData.nombreNegocio}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="sector" className="form-label">
                  Sector
                </label>
                <select
                  id="sector"
                  name="sector"
                  className="form-select"
                  value={formData.sector}
                  onChange={handleChange}
                  disabled={!isEditing}
                >
                  <option value="">Selecciona un sector</option>
                  {sectorCatalog.map((sector) => (
                    <option key={sector} value={sector}>
                      {sector}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="pais" className="form-label">
                  Pais
                </label>
                <select
                  id="pais"
                  name="pais"
                  className="form-select"
                  value={formData.pais}
                  onChange={handleChange}
                  disabled={!isEditing}
                >
                  <option value="">Selecciona un pais</option>
                  {countryCatalog.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="etapaActual" className="form-label">
                  Etapa actual
                </label>
                <select
                  id="etapaActual"
                  name="etapaActual"
                  className="form-select"
                  value={formData.etapaActual}
                  onChange={handleChange}
                  disabled={!isEditing}
                >
                  {stageOptions.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="descripcion" className="form-label">
                  Descripcion del negocio
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  className="form-control"
                  rows="3"
                  value={formData.descripcion}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12">
                <label htmlFor="objetivos" className="form-label">
                  Objetivos
                </label>
                <textarea
                  id="objetivos"
                  name="objetivos"
                  className="form-control"
                  rows="2"
                  value={formData.objetivos}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12">
                <label htmlFor="webRedes" className="form-label">
                  Sitio web o redes
                </label>
                <input
                  id="webRedes"
                  name="webRedes"
                  className="form-control"
                  value={formData.webRedes}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="col-12">
                <label htmlFor="idiomaPreferido" className="form-label">
                  Idioma preferido (despues)
                </label>
                <input
                  id="idiomaPreferido"
                  className="form-control"
                  value="Proximamente"
                  disabled
                  readOnly
                />
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <button className="btn btn-outline-primary" type="button" onClick={handleEdit} disabled={isEditing}>
                Editar datos
              </button>
              <button className="btn btn-primary" type="button" onClick={handleSave} disabled={!isEditing}>
                Guardar cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
