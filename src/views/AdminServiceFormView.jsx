import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

const categories = ['Diagnostico', 'Implementacion', 'Mentoria', 'Formalizacion', 'Comercial', 'Financiero', 'General']
const stages = ['idea', 'validacion', 'modeloNegocio', 'formalizacion', 'comercializacion', 'operacion', 'escalamiento', 'internacionalizacion', 'descubrimiento', 'adopcion']
const countries = ['Mexico', 'Colombia', 'Chile', 'Peru', 'Regional']
const modes = ['Virtual', 'Presencial', 'Hibrido']
const statuses = ['borrador', 'publicado', 'desactivado']

const normalizeList = (value) => {
  if (Array.isArray(value) && value.length > 0) {
    return value.map((item) => String(item || ''))
  }

  return ['']
}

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
    problems: [''],
    stage: 'idea',
    stageTags: [''],
    stageApplicability: '',
    countryCoverage: 'Regional',
    countries: [''],
    mode: 'Virtual',
    serviceType: '',
    audienceText: '',
    durationText: '',
    deliverables: [''],
    conditions: [''],
    relatedCategories: [''],
    consultantAssignable: '',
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
          problems: normalizeList(item?.problems),
          stage: item?.stage || 'idea',
          stageTags: normalizeList(item?.stageTags),
          stageApplicability: item?.stageApplicability || '',
          countryCoverage: item?.countryCoverage || 'Regional',
          countries: normalizeList(item?.countries),
          mode: item?.mode || 'Virtual',
          serviceType: item?.serviceType || '',
          audienceText: item?.audienceText || '',
          durationText: item?.durationText || '',
          deliverables: normalizeList(item?.deliverables),
          conditions: normalizeList(item?.conditions),
          relatedCategories: normalizeList(item?.relatedCategories),
          consultantAssignable: item?.consultantAssignable || '',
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

  const handleListChange = (field, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, itemIndex) => (itemIndex === index ? value : item)),
    }))
  }

  const addListItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ''],
    }))
  }

  const removeListItem = (field, index) => {
    setFormData((prev) => {
      const nextList = prev[field].filter((_, itemIndex) => itemIndex !== index)
      return {
        ...prev,
        [field]: nextList.length ? nextList : [''],
      }
    })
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
        problems: formData.problems.map((item) => item.trim()).filter(Boolean),
        stageTags: formData.stageTags.map((item) => item.trim()).filter(Boolean),
        countries: formData.countries.map((item) => item.trim()).filter(Boolean),
        serviceType: formData.serviceType.trim(),
        audienceText: formData.audienceText.trim(),
        deliverables: formData.deliverables.map((item) => item.trim()).filter(Boolean),
        conditions: formData.conditions.map((item) => item.trim()).filter(Boolean),
        relatedCategories: formData.relatedCategories.map((item) => item.trim()).filter(Boolean),
        consultantAssignable: formData.consultantAssignable.trim(),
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

            <details className="border rounded p-3 mb-3" open>
              <summary className="fw-semibold">Informacion base</summary>
              <div className="row g-3 mt-1">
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
              </div>
            </details>

            <details className="border rounded p-3 mb-3" open>
              <summary className="fw-semibold">Alcance y Segmentacion</summary>
              <div className="row g-3 mt-1">
                <div className="col-12">
                  <label className="form-label">Problemas que resuelve</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.problems.map((item, index) => (
                      <div className="d-flex gap-2" key={`problem-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('problems', index, event.target.value)}
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('problems', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('problems')}>Agregar problema</button>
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

                <div className="col-12">
                  <label className="form-label">Paises aplicables</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.countries.map((item, index) => (
                      <div className="d-flex gap-2" key={`country-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('countries', index, event.target.value)}
                          placeholder="Ejemplo: Mexico"
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('countries', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('countries')}>Agregar pais</button>
                </div>

                <div className="col-12">
                  <label className="form-label">Etiquetas de etapa</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.stageTags.map((item, index) => (
                      <div className="d-flex gap-2" key={`stage-tag-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('stageTags', index, event.target.value)}
                          placeholder="Ejemplo: validacion"
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('stageTags', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('stageTags')}>Agregar etiqueta</button>
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="serviceType">Tipo de servicio</label>
                  <input id="serviceType" name="serviceType" className="form-control" value={formData.serviceType} onChange={handleChange} placeholder="Consultoria, Mentoria, Asesoria" />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="consultantAssignable">Consultor asignable</label>
                  <input id="consultantAssignable" name="consultantAssignable" className="form-control" value={formData.consultantAssignable} onChange={handleChange} placeholder="Especialista sugerido" />
                </div>

                <div className="col-12">
                  <label className="form-label" htmlFor="audienceText">Para quien</label>
                  <textarea id="audienceText" name="audienceText" rows="2" className="form-control" value={formData.audienceText} onChange={handleChange} />
                </div>

                <div className="col-12">
                  <label className="form-label" htmlFor="stageApplicability">Asociar a etapa (lista separada por comas)</label>
                  <input id="stageApplicability" name="stageApplicability" className="form-control" value={formData.stageApplicability} onChange={handleChange} placeholder="idea,validacion" />
                </div>
              </div>
            </details>

            <details className="border rounded p-3 mb-3" open>
              <summary className="fw-semibold">Entregables y Condiciones</summary>
              <div className="row g-3 mt-1">
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="durationText">Duracion</label>
                  <input id="durationText" name="durationText" className="form-control" value={formData.durationText} onChange={handleChange} />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="estimatedDays">Duracion estimada (dias)</label>
                  <input id="estimatedDays" name="estimatedDays" type="number" className="form-control" value={formData.estimatedDays} onChange={handleChange} />
                </div>

                <div className="col-12">
                  <label className="form-label">Entregables</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.deliverables.map((item, index) => (
                      <div className="d-flex gap-2" key={`deliverable-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('deliverables', index, event.target.value)}
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('deliverables', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('deliverables')}>Agregar entregable</button>
                </div>

                <div className="col-12">
                  <label className="form-label">Condiciones</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.conditions.map((item, index) => (
                      <div className="d-flex gap-2" key={`condition-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('conditions', index, event.target.value)}
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('conditions', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('conditions')}>Agregar condicion</button>
                </div>

                <div className="col-12">
                  <label className="form-label">Categorias relacionadas</label>
                  <div className="d-flex flex-column gap-2">
                    {formData.relatedCategories.map((item, index) => (
                      <div className="d-flex gap-2" key={`related-category-${index}`}>
                        <input
                          className="form-control"
                          value={item}
                          onChange={(event) => handleListChange('relatedCategories', index, event.target.value)}
                          placeholder="Ejemplo: Innovacion"
                        />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeListItem('relatedCategories', index)}>-</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => addListItem('relatedCategories')}>Agregar categoria</button>
                </div>
              </div>
            </details>

            <details className="border rounded p-3 mb-3" open>
              <summary className="fw-semibold">Publicacion</summary>
              <div className="row g-3 mt-1">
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
              </div>
            </details>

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
