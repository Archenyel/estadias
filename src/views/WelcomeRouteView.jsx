import { useNavigate } from 'react-router-dom'

export const WelcomeRouteView = () => {
  const navigate = useNavigate()

  const handleStartDiagnostic = () => {
    const storedUser = localStorage.getItem('user')
    const parsedUser = storedUser ? JSON.parse(storedUser) : null

    if (parsedUser?.id) {
      localStorage.setItem(`welcomeSeen:user:${parsedUser.id}`, 'true')
    }

    navigate('/diagnostico')
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-3">Bienvenido a tu ruta de inicio</h1>
            <p className="mb-3">
              Te guiaremos en un diagnostico inicial para entender tu situacion actual y
              definir los siguientes pasos recomendados para tu emprendimiento o empresa.
            </p>
            <p className="mb-4 text-muted">Tiempo estimado del diagnostico: 8 a 12 minutos.</p>

            <button type="button" className="btn btn-primary btn-lg" onClick={handleStartDiagnostic}>
              Comenzar diagnostico
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
