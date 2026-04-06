import { Login } from '../components/Login.jsx'

export const LoginView = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-5">
        <h1 className="mb-4">Iniciar Sesion</h1>
        <Login />
      </div>
    </div>
  )
}
