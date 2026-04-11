import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

const categories = ['Diagnostico', 'Implementacion', 'Mentoria', 'Formalizacion', 'Comercial', 'Financiero', 'General']
const stages = ['idea', 'validacion', 'modeloNegocio', 'formalizacion', 'comercializacion', 'operacion', 'escalamiento', 'internacionalizacion', 'descubrimiento', 'adopcion']
const countries = ['Mexico', 'Colombia', 'Chile', 'Peru', 'Regional']
const modes = ['Virtual', 'Presencial', 'Hibrido']
const statuses = ['borrador', 'publicado', 'desactivado']

export const AdminServiceFormView = () => {
  const navigate = useNavigate()
  const { serviceId = 'nuevo' } = useParams()
  const isEditMode = serviceId !== 'nuevo'

  const [loading, setLoading] = useState(isEditMode)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: 'General',
    summary: '',
    problemSolved: '',
    stage: 'idea',
    stageApplicability: '',
    countryCoverage: 'Regional',
    mode: 'Virtual',
    durationText: '',
    deliverables: '',
    price: 'a cotizar',
    status: 'borrador',
    estimatedDays: 7,
    slug: ''
  })

  useEffect(() => {
    if (!isEditMode) {
      setLoading(false)
      return
    }

    const loadService = async () => {
      try {
        const { data } = await api.get(`/admin/services/${serviceId}`)
        const item = data?.data
        setFormData({
          name: item?.name || '',
          category: item?.category || 'General',
          summary: item?.summary || '',
          problemSolved: item?.problemSolved || '',
          stage: item?.stage || 'idea',
          stageApplicability: item?.stageApplicability || '',
          countryCoverage: item?.countryCoverage || 'Regional',
          mode: item?.mode || 'Virtual',
          durationText: item?.durationText || '',
          deliverables: (item?.deliverables || []).join('\n'),
          price: item?.price || 'a cotizar',
          status: item?.status || 'borrador',
          estimatedDays: item?.estimatedDays || 7,
          slug: item?.slug || ''
        })
      } catch (requestError) {
        alert(requestError?.response?.data?.message || 'No se pudo cargar el servicio')
        navigate('/admin/servicios', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    loadService()
  }, [isEditMode, navigate, serviceId])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const submitForm = async (nextStatus) => {
    if (!formData.name.trim()) {
      alert('El nombre del servicio es obligatorio.')
      return
    }

    try {
      setSaving(true)
      const payload = {
        ...formData,
        status: nextStatus,
        estimatedDays: Number(formData.estimatedDays || 7),
        deliverables: formData.deliverables
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean)
      }

      if (isEditMode) {
        await api.put(`/admin/services/${serviceId}`, payload)
      } else {
        await api.post('/admin/services', payload)
      }

      alert('Servicio guardado correctamente.')
      navigate('/admin/servicios')
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo guardar el servicio')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="alert alert-info">Cargando formulario de servicio...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Crear / editar servicio</h1>
            <p className="text-muted mb-4">Configura servicios del portafolio y su publicacion.</p>

            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="name">Nombre</label>
                <input id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="category">Categoria</label>
                <select id="category" name="category" className="form-select" value={formData.category} onChange={handleChange}>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="stage">Para que etapa aplica</label>
                <select id="stage" name="stage" className="form-select" value={formData.stage} onChange={handleChange}>
                  {stages.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="summary">Descripcion</label>
                <textarea id="summary" name="summary" rows="3" className="form-control" value={formData.summary} onChange={handleChange} />
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="problemSolved">Problema que resuelve</label>
                <textarea id="problemSolved" name="problemSolved" rows="2" className="form-control" value={formData.problemSolved} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="countryCoverage">Pais o cobertura</label>
                <select id="countryCoverage" name="countryCoverage" className="form-select" value={formData.countryCoverage} onChange={handleChange}>
                  {countries.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="mode">Modalidad</label>
                <select id="mode" name="mode" className="form-select" value={formData.mode} onChange={handleChange}>
                  {modes.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="durationText">Duracion</label>
                <input id="durationText" name="durationText" className="form-control" value={formData.durationText} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="estimatedDays">Duracion estimada (dias)</label>
                <input id="estimatedDays" name="estimatedDays" type="number" className="form-control" value={formData.estimatedDays} onChange={handleChange} />
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="deliverables">Entregables (una linea por item)</label>
                <textarea id="deliverables" name="deliverables" rows="3" className="form-control" value={formData.deliverables} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="price">Precio o a cotizar</label>
                <input id="price" name="price" className="form-control" value={formData.price} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="status">Estatus</label>
                <select id="status" name="status" className="form-select" value={formData.status} onChange={handleChange}>
                  {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="slug">Slug (opcional)</label>
                <input id="slug" name="slug" className="form-control" value={formData.slug} onChange={handleChange} />
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="stageApplicability">Asociar a etapa (lista separada por comas)</label>
                <input id="stageApplicability" name="stageApplicability" className="form-control" value={formData.stageApplicability} onChange={handleChange} placeholder="idea,validacion" />
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <button type="button" className="btn btn-primary" disabled={saving} onClick={() => submitForm(formData.status)}>Guardar</button>
              <button type="button" className="btn btn-success" disabled={saving} onClick={() => submitForm('publicado')}>Publicar</button>
              <button type="button" className="btn btn-outline-danger" disabled={saving} onClick={() => submitForm('desactivado')}>Desactivar</button>
              <Link to="/admin/servicios" className="btn btn-link">Cancelar</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
