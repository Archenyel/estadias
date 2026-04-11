import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getStageLabelByValue } from '../data/serviceCatalog'
import { getPublicServiceById } from '../utils/publicCatalogApi'

export const ServiceDetailView = () => {
  const navigate = useNavigate()
  const { serviceId = '' } = useParams()
  const [service, setService] = useState(null)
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
          <div className="alert alert-info">Cargando servicio...</div>
        </div>
      </section>
    )
  }

  if (!service) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            Servicio no encontrado.
            <div className="mt-3">
              <Link to="/servicios" className="btn btn-primary">
                Regresar al catalogo
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <p className="small text-muted text-uppercase mb-1">{service.tipoServicio}</p>
            <h1 className="h3 fw-bold mb-2">{service.nombre}</h1>
            <p className="text-muted mb-4">{service.descripcion}</p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Para quien es</p>
                  <p className="mb-0">{service.paraQuien}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Duracion</p>
                  <p className="mb-0 fw-semibold">{service.duracion}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Precio</p>
                  <p className="mb-0 fw-semibold">{service.precio}</p>
                </div>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Problemas que resuelve</h2>
                <ul className="mb-0">
                  {service.problemasQueResuelve.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Entregables</h2>
                <ul className="mb-0">
                  {service.entregables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Condiciones del servicio</h2>
                {service.condiciones && service.condiciones.length > 0 ? (
                  <ul className="mb-0">
                    {service.condiciones.map((condition) => (
                      <li key={condition}>{condition}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Se validan condiciones especificas durante la sesion inicial.</p>
                )}
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Categorias relacionadas</h2>
                {service.categoriasRelacionadas && service.categoriasRelacionadas.length > 0 ? (
                  <ul className="mb-0">
                    {service.categoriasRelacionadas.map((category) => (
                      <li key={category}>{category}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin categorias relacionadas adicionales.</p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <p className="mb-1">
                <strong>Modalidad:</strong> {service.modalidad}
              </p>
              <p className="mb-1">
                <strong>Pais o cobertura:</strong> {service.paises.join(', ')}
              </p>
              <p className="mb-1">
                <strong>Etapa sugerida:</strong> {service.etapas.map((stage) => getStageLabelByValue(stage)).join(', ')}
              </p>
              <p className="mb-0">
                <strong>Consultor asignable:</strong> {service.consultorAsignable || 'Por definir'}
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <Link to={`/servicios/${service.id}/solicitar`} className="btn btn-primary">
                Solicitar servicio
              </Link>
              <Link to="/servicios" className="btn btn-outline-secondary">
                Regresar al catalogo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
