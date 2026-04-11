import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'
import { getPublicServiceById } from '../utils/publicCatalogApi'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export const ServiceRequestFormView = () => {
  const { serviceId = '' } = useParams()
  const navigate = useNavigate()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)

  const sessionUser = getLocalJson('user')

  const [formData, setFormData] = useState({
    objetivo: '',
    necesidad: '',
    modalidadDeseada: service?.modalidad || 'Virtual',
    comentarios: '',
    nombreContacto: sessionUser?.name || '',
    emailContacto: sessionUser?.email || '',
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
        const firstName = profile?.user?.firstName || ''
        const lastName = profile?.user?.lastName || ''
        const fullName = `${firstName} ${lastName}`.trim()

        setFormData((prev) => ({
          ...prev,
          nombreContacto: fullName || prev.nombreContacto,
          emailContacto: profile?.user?.email || prev.emailContacto
        }))
      } catch {
        // Mantener fallback de sesion local si el perfil no carga.
      }
    }

    loadProfile()
  }, [navigate, sessionUser?.email, sessionUser?.name, sessionUser?.role])

  useEffect(() => {
    const loadService = async () => {
      const item = await getPublicServiceById(serviceId)
      setService(item)
      setLoading(false)
    }

    loadService()
  }, [serviceId])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-info">Cargando formulario de solicitud...</div>
        </div>
      </section>
    )
  }

  if (!service) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            Servicio no encontrado para solicitud.
            <div className="mt-3">
              <Link className="btn btn-primary" to="/servicios">
                Volver al catalogo
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const { data } = await api.post('/service-requests', {
        serviceId: service.id,
        serviceName: service.nombre,
        objective: formData.objetivo,
        needDescription: formData.necesidad,
        desiredMode: formData.modalidadDeseada,
        additionalComments: formData.comentarios,
        contactName: formData.nombreContacto,
        contactEmail: formData.emailContacto,
      })

      alert(data?.message || 'Solicitud enviada correctamente.')
      navigate(`/mis-servicios/${data?.data?.id}`)
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo enviar la solicitud'
      alert(message)
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Solicitud de servicio</h1>
            <p className="text-muted mb-4">Servicio solicitado: {service.nombre}</p>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <label htmlFor="objetivo" className="form-label">
                    Objetivo del usuario
                  </label>
                  <input
                    id="objetivo"
                    name="objetivo"
                    className="form-control"
                    value={formData.objetivo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="necesidad" className="form-label">
                    Breve descripcion de necesidad
                  </label>
                  <textarea
                    id="necesidad"
                    name="necesidad"
                    className="form-control"
                    rows="3"
                    value={formData.necesidad}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="modalidadDeseada" className="form-label">
                    Modalidad deseada
                  </label>
                  <select
                    id="modalidadDeseada"
                    name="modalidadDeseada"
                    className="form-select"
                    value={formData.modalidadDeseada}
                    onChange={handleChange}
                  >
                    <option value="Virtual">Virtual</option>
                    <option value="Presencial">Presencial</option>
                    <option value="Hibrido">Hibrido</option>
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="nombreContacto" className="form-label">
                    Nombre de contacto
                  </label>
                  <input
                    id="nombreContacto"
                    name="nombreContacto"
                    className="form-control"
                    value={formData.nombreContacto}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="emailContacto" className="form-label">
                    Correo de contacto
                  </label>
                  <input
                    id="emailContacto"
                    name="emailContacto"
                    type="email"
                    className="form-control"
                    value={formData.emailContacto}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="comentarios" className="form-label">
                    Comentarios adicionales
                  </label>
                  <textarea
                    id="comentarios"
                    name="comentarios"
                    className="form-control"
                    rows="2"
                    value={formData.comentarios}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <button type="submit" className="btn btn-primary">
                  Enviar solicitud
                </button>
                <Link to={`/servicios/${service.id}`} className="btn btn-outline-secondary">
                  Regresar al detalle
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
