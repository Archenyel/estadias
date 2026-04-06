import { useState } from 'react'
import { Link } from 'react-router-dom'

export const RecoverPassword = () => {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulacion mientras no hay backend.
    setTimeout(() => {
      setLoading(false)
      alert(`Si el correo ${email} existe, te enviaremos instrucciones para recuperar tu contrasena.`)
      setEmail('')
    }, 1500)
  }

  return (
    <div className="card shadow border-0">
      <div className="card-body p-4 p-md-5">
        <p className="text-muted mb-4">
          Ingresa tu correo y te enviaremos un enlace para restablecer tu contrasena.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="form-label">
              Correo electronico
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar enlace de recuperacion'}
          </button>

          <div className="d-flex justify-content-between mt-3">
            <Link to="/login" className="text-decoration-none fw-semibold">
              Volver a login
            </Link>
            <Link to="/registro" className="text-decoration-none fw-semibold">
              Crear cuenta
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
