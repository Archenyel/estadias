// src/components/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import api from '../api/axios'; // Comentado por ahora

export const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // SIMULACIÓN DE BACKEND
    console.log("Enviando a la API futura:", credentials);
    
    setTimeout(() => {
      setLoading(false);
      alert("Login exitoso (Simulado). ¡Bienvenido!");
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/bienvenida-ruta');
      
      // Aquí podrías usar un navigate('/dashboard') en el futuro
    }, 1500);
    
    /* CUANDO TENGAS BACKEND, SOLO DESCOMENTA ESTO:
    try {
      const { data } = await api.post('/auth/login', credentials);
      localStorage.setItem('token', data.token);
    } catch (error) {
      console.error(error);
    } 
    */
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
            <Link to="/recuperar-contrasena" className="text-decoration-none">
              Olvide mi contrasena
            </Link>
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