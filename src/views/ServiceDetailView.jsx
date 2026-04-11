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
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4 service-detail-hero">
          <div className="card-body p-4 p-md-5">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
              <div>
                <p className="text-uppercase small mb-2 service-eyebrow">Detalle del servicio</p>
                <h1 className="h2 fw-bold mb-2">{service.nombre}</h1>
                <p className="text-muted mb-0" style={{ maxWidth: '70ch' }}>{service.descripcion}</p>
              </div>
              <div className="text-end">
                <div className="badge rounded-pill text-bg-light border px-3 py-2 mb-2">{service.tipoServicio}</div>
                <div className="badge rounded-pill text-bg-light border px-3 py-2">{service.modalidad}</div>
              </div>
            </div>

            <div className="row g-3 mt-3">
              <div className="col-12 col-md-4">
                <div className="service-info-tile">
                  <span className="small text-uppercase text-muted">Para quien es</span>
                  <strong className="d-block">{service.paraQuien || 'No definido'}</strong>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="service-info-tile service-info-tile-soft">
                  <span className="small text-uppercase text-muted">Duracion</span>
                  <strong className="d-block">{service.duracion}</strong>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="service-info-tile service-info-tile-accent">
                  <span className="small text-uppercase text-muted">Precio</span>
                  <strong className="d-block">{service.precio}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100 service-block service-block-problems">
              <div className="card-body p-4">
                <h2 className="h5 text-uppercase mb-3">Problemas que resuelve</h2>
                <ul className="mb-0 service-list">
                  {service.problemasQueResuelve.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100 service-block service-block-deliverables">
              <div className="card-body p-4">
                <h2 className="h5 text-uppercase mb-3">Entregables</h2>
                <ul className="mb-0 service-list">
                  {service.entregables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100 service-block service-block-conditions">
              <div className="card-body p-4">
                <h2 className="h5 text-uppercase mb-3">Condiciones del servicio</h2>
                {service.condiciones && service.condiciones.length > 0 ? (
                  <ul className="mb-0 service-list">
                    {service.condiciones.map((condition) => (
                      <li key={condition}>{condition}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Se validan condiciones especificas durante la sesion inicial.</p>
                )}
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card border-0 shadow-sm h-100 service-block service-block-categories">
              <div className="card-body p-4">
                <h2 className="h5 text-uppercase mb-3">Categorias relacionadas</h2>
                {service.categoriasRelacionadas && service.categoriasRelacionadas.length > 0 ? (
                  <ul className="mb-0 service-list">
                    {service.categoriasRelacionadas.map((category) => (
                      <li key={category}>{category}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-0">Sin categorias relacionadas adicionales.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5 text-uppercase mb-3">Cobertura y enfoque</h2>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <div className="service-mini-card">
                  <span className="small text-uppercase text-muted d-block mb-1">Pais o cobertura</span>
                  <strong>{service.paises.join(', ')}</strong>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="service-mini-card service-mini-card-soft">
                  <span className="small text-uppercase text-muted d-block mb-1">Etapa sugerida</span>
                  <strong>{service.etapas.map((stage) => getStageLabelByValue(stage)).join(', ')}</strong>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="service-mini-card service-mini-card-accent">
                  <span className="small text-uppercase text-muted d-block mb-1">Consultor asignable</span>
                  <strong>{service.consultorAsignable || 'Por definir'}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 d-flex flex-wrap gap-2">
            <Link to={`/servicios/${service.id}/solicitar`} className="btn btn-primary">
              Solicitar servicio
            </Link>
            <Link to="/servicios" className="btn btn-outline-secondary">
              Regresar al catalogo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
