import { Link, useNavigate } from 'react-router-dom'

export const MainView = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h2 fw-bold mb-2">Bienvenido de nuevo</h1>
            <p className="text-muted mb-0">
              Sesion iniciada correctamente. Accede rapido a las secciones principales de tu cuenta.
            </p>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/panel" className="btn btn-primary w-100 py-3">
              Ir a mi panel
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/roadmap" className="btn btn-outline-primary w-100 py-3">
              Ver roadmap
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/tareas" className="btn btn-outline-primary w-100 py-3">
              Ver tareas
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/contenidos" className="btn btn-outline-secondary w-100 py-3">
              Biblioteca de contenidos
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/servicios" className="btn btn-outline-secondary w-100 py-3">
              Catalogo de servicios
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/mis-servicios" className="btn btn-outline-secondary w-100 py-3">
              Mis servicios
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/diagnostico/resultado" className="btn btn-outline-dark w-100 py-3">
              Resultado del diagnostico
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/perfil" className="btn btn-outline-dark w-100 py-3">
              Editar perfil
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/evidencia" className="btn btn-outline-dark w-100 py-3">
              Cargar evidencia
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <Link to="/bienvenida-ruta" className="btn btn-outline-info w-100 py-3">
              Volver a bienvenida
            </Link>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <button type="button" className="btn btn-danger w-100 py-3" onClick={handleLogout}>
              Cerrar sesion
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
