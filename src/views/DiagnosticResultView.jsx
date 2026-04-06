import { Link } from 'react-router-dom'
import { buildDiagnosticResult } from '../utils/diagnosticResult'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const DiagnosticResultView = () => {
  const initialData = getLocalJson('diagnostico-inicial')
  const maturityData = getLocalJson('diagnostico-madurez')

  if (!initialData || !maturityData) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            No encontramos datos suficientes del diagnostico. Completa primero los pasos
            iniciales para ver tu resultado.
            <div className="mt-3">
              <Link className="btn btn-primary" to="/diagnostico">
                Ir al diagnostico
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const result = buildDiagnosticResult(initialData, maturityData)

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Resultado del diagnostico</h1>
            <p className="text-muted mb-4">
              {result.emprendimiento}: este es tu punto de partida y la ruta sugerida.
            </p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Etapa detectada</p>
                  <p className="mb-0 fw-semibold">{result.etapaDetectada}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Nivel de madurez</p>
                  <p className="mb-0 fw-semibold">{result.nivelMadurez}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Resultado del scoring</p>
                  <p className="mb-0 fw-semibold">{result.score} / 100</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h5">Principales areas de atencion</h2>
              {result.principalesAreas.length > 0 ? (
                <ul className="mb-0">
                  {result.principalesAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              ) : (
                <p className="mb-0 text-muted">Aun no seleccionaste categorias de necesidad.</p>
              )}
            </div>

            <div className="mb-4">
              <h2 className="h5">Recomendaciones inmediatas</h2>
              <ul className="mb-0">
                {result.recomendacionesInmediatas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Servicios sugeridos</h2>
                <ul className="mb-0">
                  {result.serviciosSugeridos.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Contenidos sugeridos</h2>
                <ul className="mb-0">
                  {result.contenidosSugeridos.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <Link to="/roadmap" className="btn btn-outline-primary">
                Ver roadmap
              </Link>
              <Link to="/servicios" className="btn btn-outline-primary">
                Ver servicios
              </Link>
              <Link to="/contenidos" className="btn btn-outline-primary">
                Ver contenidos
              </Link>
              <Link to="/panel" className="btn btn-primary">
                Ir a mi panel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
