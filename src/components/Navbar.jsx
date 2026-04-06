// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";

export const Navbar = ({ title = "Mi App" }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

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
                  <NavLink className="nav-link" to="/app">
                    Inicio
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/panel">
                    Panel
                  </NavLink>
                </li>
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