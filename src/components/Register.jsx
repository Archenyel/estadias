import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { countriesCatalog } from '../data/countriesCatalog'

const PUBLIC_USER_TYPES = [
  { value: 'emprendedor', label: 'Emprendedor' },
  { value: 'empresa', label: 'Empresa' }
]

export const Register = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    email: '',
    password: '',
    confirmPassword: '',
    pais: '',
    tipoUsuario: 'emprendedor',
    aceptarTerminos: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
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

    try {
      const payload = {
        name: formData.nombreCompleto.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        country: formData.pais,
        userType: formData.tipoUsuario,
        termsAccepted: formData.aceptarTerminos,
      }

      const { data } = await api.post('/auth/register', payload)
      alert(data?.message || 'Registro creado exitosamente.')
      setFormData({
        nombreCompleto: '',
        email: '',
        password: '',
        confirmPassword: '',
        pais: '',
        tipoUsuario: 'emprendedor',
        aceptarTerminos: false,
      })
      navigate('/login')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo crear la cuenta'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card shadow border-0">
      <div className="card-body p-4 p-md-5">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nombreCompleto" className="form-label">
              Nombre completo
            </label>
            <input
              id="nombreCompleto"
              name="nombreCompleto"
              type="text"
              className="form-control"
              placeholder="Tu nombre"
              value={formData.nombreCompleto}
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
            <label htmlFor="pais" className="form-label">
              Pais
            </label>
            <select
              id="pais"
              name="pais"
              className="form-select"
              value={formData.pais}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona tu pais</option>
              {countriesCatalog.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="tipoUsuario" className="form-label">
              Tipo de usuario
            </label>
            <select
              id="tipoUsuario"
              name="tipoUsuario"
              className="form-select"
              value={formData.tipoUsuario}
              onChange={handleChange}
              required
            >
              {PUBLIC_USER_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <small className="text-muted">Registro publico disponible solo para emprendedor y empresa.</small>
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
              Acepto terminos de uso y politica de privacidad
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
