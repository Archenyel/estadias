// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { clearSession, getStoredUser, isAuthenticated } from '../utils/auth.js';

export const Navbar = ({ title = "Mi App" }) => {
  const navigate = useNavigate();
  const isLoggedIn = isAuthenticated();
  const user = getStoredUser();
  const isAdmin = user?.role === 'admin';
  const panelPath = user?.role === 'admin' ? '/admin/panel' : '/panel';

  const handleLogout = () => {
    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        {/* Usamos la prop 'title' para que sea personalizable */}
        <NavLink className="navbar-brand font-weight-bold" to={isLoggedIn ? "/app" : "/"}>
          {title}
        </NavLink>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to={isAdmin ? "/admin/panel" : "/app"}>
                    Inicio
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to={panelPath}>
                    Panel
                  </NavLink>
                </li>
                {isAdmin ? (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/usuarios">
                        Usuarios
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/contenidos">
                        Contenidos
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/servicios">
                        Servicios
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/solicitudes-servicio">
                        Solicitudes
                      </NavLink>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/roadmap">
                        Roadmap
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/servicios">
                        Servicios
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/contenidos">
                        Contenidos
                      </NavLink>
                    </li>
                  </>
                )}
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-light ms-lg-3"
                    onClick={handleLogout}
                  >
                    Cerrar sesion
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/" end>
                    Inicio
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/registro">
                    Registro
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};