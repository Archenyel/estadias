import { Link } from 'react-router-dom'

export const WelcomeRouteView = () => {
  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-3">Bienvenido a tu ruta de crecimiento</h1>
            <p className="mb-3">
              Estas a un paso de iniciar el proceso para diagnosticar tu emprendimiento o
              empresa y recibir una ruta personalizada.
            </p>
            <p className="mb-3">
              El proceso es breve: responderas preguntas clave sobre tu estado actual,
              objetivos y necesidades de acompanamiento.
            </p>
            <p className="mb-4 text-muted">Tiempo estimado del diagnostico: 8 a 12 minutos.</p>

            <Link to="/diagnostico" className="btn btn-primary btn-lg">
              Comenzar diagnostico
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
