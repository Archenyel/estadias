import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { needCategories, maturityQuestions, priorityObjectives } from '../data/diagnosticCatalogs'

const initialState = {
  estadoOperacion: '',
  validacionClientes: '',
  formalizacion: '',
  estructuraFinanciera: '',
  necesidades: [],
  objetivoPrincipal: '',
}

const classificationLabels = {
  descubrimiento: 'Descubrimiento',
  validacion: 'Validacion',
  crecimiento: 'Crecimiento',
  consolidacion: 'Consolidacion',
}

const classifyBusinessStage = ({ estadoOperacion, validacionClientes, formalizacion, estructuraFinanciera }) => {
  if (estadoOperacion === 'idea') return 'descubrimiento'
  if (estadoOperacion === 'piloto' || validacionClientes === 'no') return 'validacion'
  if (formalizacion !== 'si' || estructuraFinanciera === 'no') return 'crecimiento'
  return 'consolidacion'
}

export const DiagnosticMaturityView = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialState)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
    }
  }, [navigate])

  const stage = useMemo(() => classifyBusinessStage(formData), [formData])

  const handleAnswerChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleNeedToggle = (value) => {
    setFormData((prev) => {
      const exists = prev.necesidades.includes(value)
      return {
        ...prev,
        necesidades: exists
          ? prev.necesidades.filter((item) => item !== value)
          : [...prev.necesidades, value],
      }
    })
  }

  const persistProgress = async () => {
    const payload = {
      ...formData,
      clasificacion: stage,
      clasificacionLabel: classificationLabels[stage],
    }

    await api.post('/diagnostic/maturity', {
      operationStatus: formData.estadoOperacion,
      clientValidation: formData.validacionClientes,
      formalizationStatus: formData.formalizacion,
      financialStructure: formData.estructuraFinanciera,
      needs: formData.necesidades,
      primaryObjective: formData.objetivoPrincipal,
    })

    localStorage.setItem('diagnostico-madurez', JSON.stringify(payload))
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await persistProgress()
      alert('Respuestas guardadas correctamente.')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo guardar el diagnostico de madurez'
      alert(message)
    } finally {
      setSaving(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      await persistProgress()
      navigate('/diagnostico/resultado')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo terminar el diagnostico'
      alert(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Diagnostico inicial: madurez y necesidades</h1>
            <p className="text-muted mb-4">
              Responde estas preguntas para clasificar tu etapa y priorizar apoyos.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {maturityQuestions.map((question) => (
                  <div className="col-12" key={question.id}>
                    <label htmlFor={question.id} className="form-label">
                      {question.label}
                    </label>
                    <select
                      id={question.id}
                      name={question.id}
                      className="form-select"
                      value={formData[question.id]}
                      onChange={handleAnswerChange}
                      required
                    >
                      <option value="">Selecciona una opcion</option>
                      {question.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}

                <div className="col-12">
                  <p className="form-label mb-2">Categorias de necesidad</p>
                  <div className="row g-2">
                    {needCategories.map((category) => (
                      <div className="col-12 col-md-6" key={category.value}>
                        <div className="form-check">
                          <input
                            id={category.value}
                            type="checkbox"
                            className="form-check-input"
                            checked={formData.necesidades.includes(category.value)}
                            onChange={() => handleNeedToggle(category.value)}
                          />
                          <label htmlFor={category.value} className="form-check-label">
                            {category.label}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="objetivoPrincipal" className="form-label">
                    Que objetivo quieres lograr primero?
                  </label>
                  <select
                    id="objetivoPrincipal"
                    name="objetivoPrincipal"
                    className="form-select"
                    value={formData.objetivoPrincipal}
                    onChange={handleAnswerChange}
                    required
                  >
                    <option value="">Selecciona un objetivo</option>
                    {priorityObjectives.map((objective) => (
                      <option key={objective} value={objective}>
                        {objective}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <div className="alert alert-info mb-0">
                    <strong>Clasificacion actual:</strong> {classificationLabels[stage]}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <button type="button" className="btn btn-outline-secondary" onClick={handleSave} disabled={saving}>
                  Guardar
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  Terminar diagnostico
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
