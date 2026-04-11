import { Link, useNavigate } from 'react-router-dom'
import { clearSession } from '../utils/auth.js'

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const GridIcon = () => (
  <svg {...iconProps}><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" /></svg>
)

const PathIcon = () => (
  <svg {...iconProps}><path d="M4 17h7V7h7" /><path d="M18 4l3 3-3 3" /></svg>
)

const TaskIcon = () => (
  <svg {...iconProps}><path d="M9 11l2 2 4-4" /><rect x="3" y="3" width="18" height="18" rx="2" /></svg>
)

const BookIcon = () => (
  <svg {...iconProps}><path d="M4 5h11a3 3 0 013 3v11H7a3 3 0 00-3 3z" /><path d="M18 8h2v13h-2" /></svg>
)

const ServiceIcon = () => (
  <svg {...iconProps}><circle cx="8" cy="8" r="3" /><circle cx="16" cy="16" r="3" /><path d="M10.5 10.5l3 3" /></svg>
)

const ChartIcon = () => (
  <svg {...iconProps}><path d="M4 20h16" /><path d="M7 16v-4" /><path d="M12 16V8" /><path d="M17 16v-6" /></svg>
)

const UserIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0116 0" /></svg>
)

const FileIcon = () => (
  <svg {...iconProps}><path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" /><path d="M14 3v6h6" /></svg>
)

const BackIcon = () => (
  <svg {...iconProps}><path d="M20 11H8" /><path d="M12 7l-4 4 4 4" /></svg>
)

const LogoutIcon = () => (
  <svg {...iconProps}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
)

const quickActions = [
  { to: '/panel', label: 'Ir a mi panel', Icon: GridIcon },
  { to: '/roadmap', label: 'Ver roadmap', Icon: PathIcon },
  { to: '/tareas', label: 'Ver tareas', Icon: TaskIcon },
  { to: '/contenidos', label: 'Biblioteca de contenidos', Icon: BookIcon },
  { to: '/servicios', label: 'Catálogo de servicios', Icon: ServiceIcon },
  { to: '/mis-servicios', label: 'Mis servicios', Icon: ServiceIcon },
  { to: '/diagnostico/resultado', label: 'Resultado del diagnostico', Icon: ChartIcon },
  { to: '/perfil', label: 'Editar perfil', Icon: UserIcon },
  { to: '/evidencia', label: 'Expediente del emprendimiento', Icon: FileIcon },
  { to: '/bienvenida-ruta', label: 'Volver a bienvenida', Icon: BackIcon },
]

const actionButtonStyle = {
  minHeight: '76px',
  borderRadius: '14px',
  background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)',
  borderColor: '#1d4ed8',
  boxShadow: '0 8px 20px rgba(37, 99, 235, 0.25)',
}

const logoutButtonStyle = {
  minHeight: '76px',
  borderRadius: '14px',
  background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
  borderColor: '#dc2626',
  boxShadow: '0 8px 20px rgba(220, 38, 38, 0.22)',
}

export const MainView = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearSession()
    navigate('/login', { replace: true })
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div
          className="card border-0 shadow-sm mb-4"
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #1d4ed8 100%)',
            color: '#f8fafc',
          }}
        >
          <div className="card-body p-4 p-md-5">
            <h1 className="h2 fw-bold mb-2">Bienvenido de nuevo</h1>
            <p className="mb-3" style={{ color: 'rgba(248, 250, 252, 0.9)' }}>
              Sesion iniciada correctamente. Accede rapido a las secciones principales de tu cuenta.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge text-bg-light px-3 py-2">Ruta personalizada</span>
              <span className="badge text-bg-light px-3 py-2">Seguimiento activo</span>
              <span className="badge text-bg-light px-3 py-2">Accesos rapidos</span>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <h2 className="h5 mb-0 fw-bold">Acciones principales</h2>
              <span className="text-muted small">Selecciona una seccion para continuar</span>
            </div>
            <div className="row g-3">
              {quickActions.map(({ to, label, Icon }) => (
                <div className="col-12 col-md-6 col-xl-4" key={to}>
                  <Link to={to} className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold" style={actionButtonStyle}>
                    <Icon />
                    {label}
                  </Link>
                </div>
              ))}
              <div className="col-12 col-md-6 col-xl-4">
                <button type="button" className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold" style={logoutButtonStyle} onClick={handleLogout}>
                  <LogoutIcon />
                  Cerrar sesion
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
