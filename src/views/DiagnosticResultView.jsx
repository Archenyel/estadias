import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

export const DiagnosticResultView = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const loadResult = async () => {
      try {
        const { data } = await api.get('/diagnostic/result')
        setResult(data?.data || null)
      } catch (loadError) {
        const message = loadError?.response?.data?.message || 'No se pudo cargar el resultado del diagnostico.'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    loadResult()
  }, [])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-info">Cargando resultado del diagnostico...</div>
        </div>
      </section>
    )
  }

  if (error || !result) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="alert alert-warning">
            {error || 'No encontramos datos suficientes del diagnostico.'}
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

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Resultado del diagnostico</h1>
            <p className="text-muted mb-4">
              {result.businessName}: este es tu punto de partida y la ruta sugerida.
            </p>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Etapa detectada</p>
                  <p className="mb-0 fw-semibold">{result.stageDetected}</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 border rounded h-100">
                  <p className="text-muted mb-1">Nivel de madurez</p>
                  <p className="mb-0 fw-semibold">{result.maturityLevel}</p>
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
              {result.attentionAreas.length > 0 ? (
                <ul className="mb-0">
                  {result.attentionAreas.map((area) => (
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
                {result.immediateRecommendations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <h2 className="h6">Servicios sugeridos</h2>
                <ul className="mb-0">
                  {result.suggestedServices.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="h6">Contenidos sugeridos</h2>
                <ul className="mb-0">
                  {result.suggestedContents.map((item) => (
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
