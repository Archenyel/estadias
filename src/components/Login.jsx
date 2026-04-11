// src/components/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const hasCompletedWelcome = (userId) => {
    if (!userId) return false;
    return localStorage.getItem(`welcomeSeen:user:${userId}`) === 'true';
  };

  const getRedirectPathByRole = (role, userId) => {
    switch (role) {
      case 'empresa':
        return hasCompletedWelcome(userId) ? '/panel' : '/bienvenida-ruta';
      case 'consultor':
        return '/servicios';
      case 'admin':
        return '/admin/panel';
      case 'emprendedor':
      default:
        return hasCompletedWelcome(userId) ? '/panel' : '/bienvenida-ruta';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', credentials);

      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      navigate(getRedirectPathByRole(data?.user?.role, data?.user?.id));
    } catch (error) {
      console.error(error);
      const message = error?.response?.data?.message || 'No se pudo iniciar sesion';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0">
      <div className="card-body p-5">
        <form onSubmit={handleSubmit}>
          {/* ... tus inputs de antes ... */}

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Correo electronico
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="tu@correo.com"
              value={credentials.email}
              onChange={(e) =>
                setCredentials((prev) => ({ ...prev, email: e.target.value }))
              }
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Contrasena
            </label>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Tu contrasena"
              value={credentials.password}
              onChange={(e) =>
                setCredentials((prev) => ({ ...prev, password: e.target.value }))
              }
              required
            />
          </div>

          <div className="d-flex justify-content-between mb-4">
            <span className="text-muted" title="Disponible en una proxima version">
              Olvide mi contrasena (proximamente)
            </span>
            <Link to="/registro" className="text-decoration-none">
              Crear cuenta
            </Link>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary w-100"
            disabled={loading} // Evita múltiples clics mientras "carga"
          >
            {loading ? 'Cargando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
};