import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const Register = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    aceptarTerminos: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Las contrasenas no coinciden.')
      return
    }

    if (!formData.aceptarTerminos) {
      alert('Debes aceptar los terminos para registrarte.')
      return
    }

    setLoading(true)

    // Simulacion de registro mientras no existe backend.
    setTimeout(() => {
      setLoading(false)
      alert('Registro exitoso (Simulado). Te llevaremos al inicio del diagnostico.')
      localStorage.setItem('isLoggedIn', 'true')
      setFormData({
        nombre: '',
        email: '',
        password: '',
        confirmPassword: '',
        aceptarTerminos: false,
      })
      navigate('/bienvenida-ruta')
    }, 1500)
  }

  return (
    <div className="card shadow border-0">
      <div className="card-body p-4 p-md-5">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">
              Nombre completo
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              className="form-control"
              placeholder="Tu nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Correo electronico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              placeholder="tu@correo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Contrasena
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              placeholder="Minimo 8 caracteres"
              minLength={8}
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">
              Confirmar contrasena
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="form-control"
              placeholder="Repite tu contrasena"
              minLength={8}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-check mb-4">
            <input
              id="aceptarTerminos"
              name="aceptarTerminos"
              type="checkbox"
              className="form-check-input"
              checked={formData.aceptarTerminos}
              onChange={handleChange}
            />
            <label htmlFor="aceptarTerminos" className="form-check-label">
              Acepto los terminos y condiciones
            </label>
          </div>

          <button type="submit" className="btn btn-success w-100" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>

          <p className="text-center mt-3 mb-0">
            Ya tienes cuenta?{' '}
            <Link to="/login" className="fw-semibold text-decoration-none">
              Inicia sesion
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
