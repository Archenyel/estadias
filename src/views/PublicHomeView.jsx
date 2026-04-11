import { Link } from 'react-router-dom'

export const PublicHomeView = () => {
  return (
    <section className="row align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-12 col-lg-7 mb-4 mb-lg-0">
        <img
          src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg"
          alt="Equipo colaborando en emprendimiento"
          className="img-fluid rounded-4 shadow-sm mb-4"
          style={{ maxHeight: '280px', width: '100%', objectFit: 'cover' }}
        />
        <h1 className="display-6 fw-bold mb-3">Impulsa tu emprendimiento con una ruta clara</h1>
        <p className="lead mb-3">
          Plataforma para diagnosticar, planificar y dar seguimiento al crecimiento de
          emprendimientos y empresas en diferentes etapas.
        </p>
        <p className="mb-0 text-muted">
          Crea tu cuenta para acceder a roadmap, contenidos, servicios especializados y
          seguimiento de tus solicitudes.
        </p>
      </div>

      <div className="col-12 col-lg-5">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h2 className="h4 mb-3">Comienza ahora</h2>
            <div className="d-grid gap-3">
              <Link to="/login" className="btn btn-primary btn-lg">
                Iniciar sesion
              </Link>
              <Link to="/registro" className="btn btn-outline-primary btn-lg">
                Crear cuenta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
