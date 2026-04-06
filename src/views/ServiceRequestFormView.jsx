import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getServiceById } from '../data/serviceCatalog'
import { createServiceRequest } from '../utils/serviceRequestsData'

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
  const service = getServiceById(serviceId)

  const userProfile = getLocalJson('user-profile')

  const [formData, setFormData] = useState({
    objetivo: '',
    necesidad: '',
    modalidadDeseada: service?.modalidad || 'Virtual',
    comentarios: '',
    nombreContacto: `${userProfile.nombre || ''} ${userProfile.apellido || ''}`.trim(),
    emailContacto: userProfile.email || '',
  })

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

  const handleSubmit = (e) => {
    e.preventDefault()

    const created = createServiceRequest({
      service,
      objetivo: formData.objetivo,
      necesidad: formData.necesidad,
      modalidadDeseada: formData.modalidadDeseada,
      comentarios: formData.comentarios,
      contacto: {
        nombre: formData.nombreContacto,
        email: formData.emailContacto,
      },
    })

    alert('Solicitud enviada correctamente.')
    navigate(`/mis-servicios/${created.id}`)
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
