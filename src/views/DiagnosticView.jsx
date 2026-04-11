import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { baseStages, countryCatalog, sectorCatalog } from '../data/diagnosticCatalogs'

const initialFormState = {
  nombreNegocio: '',
  sector: '',
  pais: '',
  ciudad: '',
  integrantes: '',
  yaVende: '',
  tipoCliente: '',
  mercado: '',
  webORedes: '',
  etapaBase: '',
}

export const DiagnosticView = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialFormState)

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    const user = rawUser ? JSON.parse(rawUser) : null
    const allowedRoles = new Set(['emprendedor', 'empresa'])

    if (user?.role && !allowedRoles.has(user.role)) {
      navigate('/panel', { replace: true })
    }
  }, [navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const persistProgress = async () => {
    const payload = {
      businessName: formData.nombreNegocio,
      sector: formData.sector,
      country: formData.pais,
      city: formData.ciudad,
      teamSize: Number(formData.integrantes),
      isSelling: formData.yaVende === 'si',
      clientType: formData.tipoCliente,
      marketScope: formData.mercado,
      websiteOrSocial: formData.webORedes,
      baseStage: formData.etapaBase,
    }

    await api.post('/diagnostic/general', payload)
    localStorage.setItem('diagnostico-inicial', JSON.stringify(formData))
  }

  const handleSaveDraft = async () => {
    try {
      await persistProgress()
      alert('Avance guardado correctamente.')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo guardar el avance'
      alert(message)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await persistProgress()
      navigate('/diagnostico/madurez-necesidades')
    } catch (error) {
      const message = error?.response?.data?.message || 'No se pudo guardar el diagnostico'
      alert(message)
    }
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-3">Diagnostico inicial</h1>
            <p className="text-muted mb-4">
              Completa los datos generales de tu emprendimiento o empresa para iniciar tu ruta.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <h2 className="h6 fw-semibold mb-1">Bloque 1. Informacion del negocio</h2>
                </div>

                <div className="col-12">
                  <label htmlFor="nombreNegocio" className="form-label">
                    Nombre del emprendimiento o empresa
                  </label>
                  <input
                    id="nombreNegocio"
                    name="nombreNegocio"
                    className="form-control"
                    value={formData.nombreNegocio}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="sector" className="form-label">
                    Sector
                  </label>
                  <select
                    id="sector"
                    name="sector"
                    className="form-select"
                    value={formData.sector}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un sector</option>
                    {sectorCatalog.map((sector) => (
                      <option key={sector} value={sector}>
                        {sector}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-md-6">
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
                    <option value="">Selecciona un pais</option>
                    {countryCatalog.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="etapaBase" className="form-label">
                    Etapa base
                  </label>
                  <select
                    id="etapaBase"
                    name="etapaBase"
                    className="form-select"
                    value={formData.etapaBase}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona una etapa</option>
                    {baseStages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <h2 className="h6 fw-semibold mb-1 mt-2">Bloque 2. Contexto comercial</h2>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="ciudad" className="form-label">
                    Ciudad (opcional)
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    className="form-control"
                    value={formData.ciudad}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="integrantes" className="form-label">
                    Numero de integrantes del equipo
                  </label>
                  <input
                    id="integrantes"
                    name="integrantes"
                    type="number"
                    min="1"
                    className="form-control"
                    value={formData.integrantes}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="yaVende" className="form-label">
                    Ya vende?
                  </label>
                  <select
                    id="yaVende"
                    name="yaVende"
                    className="form-select"
                    value={formData.yaVende}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona una opcion</option>
                    <option value="si">Si</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="tipoCliente" className="form-label">
                    Tipo de cliente
                  </label>
                  <select
                    id="tipoCliente"
                    name="tipoCliente"
                    className="form-select"
                    value={formData.tipoCliente}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un tipo</option>
                    <option value="b2c">Consumidor final (B2C)</option>
                    <option value="b2b">Empresas (B2B)</option>
                    <option value="gobierno">Gobierno / Instituciones</option>
                    <option value="mixto">Mixto</option>
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="mercado" className="form-label">
                    Mercado objetivo
                  </label>
                  <select
                    id="mercado"
                    name="mercado"
                    className="form-select"
                    value={formData.mercado}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un mercado</option>
                    <option value="local">Local</option>
                    <option value="internacional">Internacional</option>
                  </select>
                </div>

                <div className="col-12">
                  <label htmlFor="webORedes" className="form-label">
                    Sitio web o redes (opcional)
                  </label>
                  <input
                    id="webORedes"
                    name="webORedes"
                    className="form-control"
                    placeholder="https://... o @usuario"
                    value={formData.webORedes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <button type="button" className="btn btn-outline-secondary" onClick={handleSaveDraft}>
                  Guardar avance
                </button>
                <button type="submit" className="btn btn-primary">
                  Siguiente paso
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
