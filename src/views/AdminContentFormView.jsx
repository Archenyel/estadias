import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

const resourceTypes = ['curso', 'guia', 'plantilla', 'descargable', 'video', 'pdf']
const categories = ['Ventas', 'Finanzas', 'Legal', 'Marketing', 'Innovacion', 'Operaciones', 'Exportacion']
const stages = ['idea', 'validacion', 'modeloNegocio', 'formalizacion', 'comercializacion', 'operacion', 'escalamiento', 'internacionalizacion']
const statuses = ['borrador', 'publicado', 'desactivado']

const isValidUrl = (value = '') => {
  const trimmed = String(value).trim()
  if (!trimmed) return true
  return /^https?:\/\//i.test(trimmed)
}

export const AdminContentFormView = () => {
  const navigate = useNavigate()
  const { contentId = 'nuevo' } = useParams()
  const isEditMode = contentId !== 'nuevo'

  const [loading, setLoading] = useState(isEditMode)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    resourceType: 'curso',
    category: 'Ventas',
    stage: 'idea',
    resourceUrl: '',
    order: 0,
    status: 'borrador',
    durationMinutes: 30,
    slug: '',
  })

  useEffect(() => {
    if (!isEditMode) {
      setLoading(false)
      return
    }

    const loadContent = async () => {
      try {
        const { data } = await api.get(`/admin/contents/${contentId}`)
        const item = data?.data
        setFormData({
          title: item?.title || '',
          description: item?.description || '',
          resourceType: item?.resourceType || 'curso',
          category: item?.category || 'Ventas',
          stage: item?.stage || 'idea',
          resourceUrl: item?.resourceUrl || '',
          order: item?.order || 0,
          status: item?.status || 'borrador',
          durationMinutes: item?.durationMinutes || 30,
          slug: item?.slug || '',
        })
      } catch (requestError) {
        alert(requestError?.response?.data?.message || 'No se pudo cargar el contenido para editar')
        navigate('/admin/contenidos', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    loadContent()
  }, [contentId, isEditMode, navigate])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const buildPayload = (nextStatus) => {
    return {
      ...formData,
      order: Number(formData.order || 0),
      durationMinutes: Number(formData.durationMinutes || 30),
      status: nextStatus,
    }
  }

  const submitForm = async (nextStatus) => {
    if (!formData.title.trim()) {
      alert('El titulo es obligatorio.')
      return
    }

    if (!isValidUrl(formData.resourceUrl)) {
      alert('El archivo o link debe iniciar con http:// o https://')
      return
    }

    try {
      setSaving(true)
      const payload = buildPayload(nextStatus)

      if (isEditMode) {
        await api.put(`/admin/contents/${contentId}`, payload)
      } else {
        await api.post('/admin/contents', payload)
      }

      alert('Contenido guardado correctamente.')
      navigate('/admin/contenidos')
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo guardar el contenido')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="alert alert-info">Cargando formulario de contenido...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Crear / editar contenido</h1>
            <p className="text-muted mb-4">Da de alta recursos de capacitacion y controla su publicacion.</p>

            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="title">Titulo</label>
                <input id="title" name="title" className="form-control" value={formData.title} onChange={handleChange} />
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="description">Descripcion</label>
                <textarea id="description" name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="resourceType">Tipo de recurso</label>
                <select id="resourceType" name="resourceType" className="form-select" value={formData.resourceType} onChange={handleChange}>
                  {resourceTypes.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="category">Categoria</label>
                <select id="category" name="category" className="form-select" value={formData.category} onChange={handleChange}>
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="stage">Etapa sugerida</label>
                <select id="stage" name="stage" className="form-select" value={formData.stage} onChange={handleChange}>
                  {stages.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="resourceUrl">Archivo o link</label>
                <input
                  id="resourceUrl"
                  name="resourceUrl"
                  className="form-control"
                  placeholder="https://..."
                  value={formData.resourceUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="order">Orden</label>
                <input id="order" name="order" type="number" className="form-control" value={formData.order} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="durationMinutes">Duracion (min)</label>
                <input id="durationMinutes" name="durationMinutes" type="number" className="form-control" value={formData.durationMinutes} onChange={handleChange} />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="status">Estatus</label>
                <select id="status" name="status" className="form-select" value={formData.status} onChange={handleChange}>
                  {statuses.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="slug">Slug (opcional)</label>
                <input
                  id="slug"
                  name="slug"
                  className="form-control"
                  placeholder="se-genera-del-titulo-si-lo-dejas-vacio"
                  value={formData.slug}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <button type="button" className="btn btn-primary" disabled={saving} onClick={() => submitForm(formData.status)}>
                Guardar
              </button>
              <button type="button" className="btn btn-success" disabled={saving} onClick={() => submitForm('publicado')}>
                Publicar
              </button>
              <button type="button" className="btn btn-outline-danger" disabled={saving} onClick={() => submitForm('desactivado')}>
                Desactivar
              </button>
              <Link to="/admin/contenidos" className="btn btn-link">Cancelar</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
