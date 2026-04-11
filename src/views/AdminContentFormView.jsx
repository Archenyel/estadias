import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

const resourceTypes = ['curso', 'guia', 'plantilla', 'descargable', 'video', 'pdf']
const categories = ['Ventas', 'Finanzas', 'Legal', 'Marketing', 'Innovacion', 'Operaciones', 'Exportacion']
const stages = ['idea', 'validacion', 'modeloNegocio', 'formalizacion', 'comercializacion', 'operacion', 'escalamiento', 'internacionalizacion']
const formatTypes = ['video', 'pdf', 'plantilla', 'guia', 'texto', 'curso']
const statuses = ['borrador', 'publicado', 'desactivado']

const isValidUrl = (value = '') => {
  const trimmed = String(value).trim()
  if (!trimmed) return true
  return /^https?:\/\//i.test(trimmed)
}

const lessonTypes = ['video', 'pdf', 'texto', 'checklist']

const createEmptyMaterial = () => ({
  nombre: '',
  url: '',
})

const createEmptyLesson = () => ({
  titulo: '',
  tipo: 'texto',
  duracion: '',
  descripcion: '',
  recurso: '',
})

const toSlug = (value = '') => String(value)
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '')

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
    durationText: '',
    formatMain: 'video',
    stageTags: '',
    materials: [createEmptyMaterial()],
    lessons: [createEmptyLesson()],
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
          durationText: item?.durationText || '',
          formatMain: item?.formatMain || 'video',
          stageTags: Array.isArray(item?.stageTags) ? item.stageTags.join(', ') : '',
          materials: Array.isArray(item?.materials) && item.materials.length > 0
            ? item.materials.map((material) => ({
                nombre: material?.nombre || material?.name || '',
                url: material?.url || '',
              }))
            : [createEmptyMaterial()],
          lessons: Array.isArray(item?.lessons) && item.lessons.length > 0
            ? item.lessons.map((lesson) => ({
                titulo: lesson?.titulo || lesson?.title || '',
                tipo: lesson?.tipo || 'texto',
                duracion: lesson?.duracion || '',
                descripcion: lesson?.descripcion || '',
                recurso: lesson?.videoUrl || lesson?.pdfUrl || lesson?.contenidoTexto || (lesson?.checklist || []).join('; '),
              }))
            : [createEmptyLesson()],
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

  const handleMaterialChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      materials: prev.materials.map((material, materialIndex) => (
        materialIndex === index ? { ...material, [field]: value } : material
      )),
    }))
  }

  const addMaterial = () => {
    setFormData((prev) => ({
      ...prev,
      materials: [...prev.materials, createEmptyMaterial()],
    }))
  }

  const removeMaterial = (index) => {
    setFormData((prev) => {
      const next = prev.materials.filter((_, materialIndex) => materialIndex !== index)
      return {
        ...prev,
        materials: next.length ? next : [createEmptyMaterial()],
      }
    })
  }

  const handleLessonChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      lessons: prev.lessons.map((lesson, lessonIndex) => (
        lessonIndex === index ? { ...lesson, [field]: value } : lesson
      )),
    }))
  }

  const addLesson = () => {
    setFormData((prev) => ({
      ...prev,
      lessons: [...prev.lessons, createEmptyLesson()],
    }))
  }

  const removeLesson = (index) => {
    setFormData((prev) => {
      const next = prev.lessons.filter((_, lessonIndex) => lessonIndex !== index)
      return {
        ...prev,
        lessons: next.length ? next : [createEmptyLesson()],
      }
    })
  }

  const buildPayload = (nextStatus) => {
    return {
      ...formData,
      order: Number(formData.order || 0),
      durationMinutes: Number(formData.durationMinutes || 30),
      status: nextStatus,
      stageTags: String(formData.stageTags || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      durationText: String(formData.durationText || '').trim() || null,
      formatMain: String(formData.formatMain || '').trim() || null,
      materials: (formData.materials || [])
        .map((material, index) => {
          const nombre = String(material?.nombre || '').trim()
          const url = String(material?.url || '').trim()
          if (!nombre && !url) return null

          return {
            id: `mat-${toSlug(nombre) || index + 1}`,
            nombre: nombre || `Material ${index + 1}`,
            url: url || '#',
          }
        })
        .filter(Boolean),
      lessons: (formData.lessons || [])
        .map((lesson, index) => {
          const titulo = String(lesson?.titulo || '').trim()
          const tipo = lessonTypes.includes(lesson?.tipo) ? lesson.tipo : 'texto'
          const duracion = String(lesson?.duracion || '').trim()
          const descripcion = String(lesson?.descripcion || '').trim()
          const recurso = String(lesson?.recurso || '').trim()

          if (!titulo && !descripcion && !recurso) return null

          const nextLesson = {
            id: `l-${toSlug(titulo) || index + 1}`,
            titulo: titulo || `Leccion ${index + 1}`,
            tipo,
            duracion,
            descripcion,
          }

          if (tipo === 'video' && recurso) nextLesson.videoUrl = recurso
          if (tipo === 'pdf' && recurso) nextLesson.pdfUrl = recurso
          if (tipo === 'texto' && recurso) nextLesson.contenidoTexto = recurso
          if (tipo === 'checklist' && recurso) {
            nextLesson.checklist = recurso.split(';').map((item) => item.trim()).filter(Boolean)
          }

          return nextLesson
        })
        .filter(Boolean),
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
                <label className="form-label" htmlFor="formatMain">Formato principal</label>
                <select id="formatMain" name="formatMain" className="form-select" value={formData.formatMain} onChange={handleChange}>
                  {formatTypes.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="stageTags">Etiquetas de etapa</label>
                <input
                  id="stageTags"
                  name="stageTags"
                  className="form-control"
                  placeholder="idea, validacion, comercializacion"
                  value={formData.stageTags}
                  onChange={handleChange}
                />
                <div className="form-text">Separadas por coma. Ejemplo: idea, validacion, comercializacion.</div>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="durationText">Duracion descriptiva</label>
                <input
                  id="durationText"
                  name="durationText"
                  className="form-control"
                  placeholder="2h 30m"
                  value={formData.durationText}
                  onChange={handleChange}
                />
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
                <label className="form-label" htmlFor="materials">Materiales relacionados</label>
                <div className="d-flex flex-column gap-2">
                  {formData.materials.map((material, index) => (
                    <div key={`material-${index}`} className="border rounded p-3">
                      <div className="row g-2">
                        <div className="col-12 col-md-5">
                          <label className="form-label">Nombre</label>
                          <input
                            className="form-control"
                            value={material.nombre}
                            onChange={(event) => handleMaterialChange(index, 'nombre', event.target.value)}
                          />
                        </div>
                        <div className="col-12 col-md-6">
                          <label className="form-label">URL</label>
                          <input
                            className="form-control"
                            placeholder="https://..."
                            value={material.url}
                            onChange={(event) => handleMaterialChange(index, 'url', event.target.value)}
                          />
                        </div>
                        <div className="col-12 col-md-1 d-flex align-items-end">
                          <button type="button" className="btn btn-outline-danger w-100" onClick={() => removeMaterial(index)}>
                            -
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={addMaterial}>
                  Agregar recurso
                </button>
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="lessons">Lecciones</label>
                <div className="d-flex flex-column gap-3">
                  {formData.lessons.map((lesson, index) => (
                    <div key={`lesson-${index}`} className="border rounded p-3">
                      <div className="row g-2">
                        <div className="col-12 col-md-6">
                          <label className="form-label">Titulo</label>
                          <input
                            className="form-control"
                            value={lesson.titulo}
                            onChange={(event) => handleLessonChange(index, 'titulo', event.target.value)}
                          />
                        </div>
                        <div className="col-12 col-md-3">
                          <label className="form-label">Tipo</label>
                          <select
                            className="form-select"
                            value={lesson.tipo}
                            onChange={(event) => handleLessonChange(index, 'tipo', event.target.value)}
                          >
                            {lessonTypes.map((type) => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>
                        <div className="col-12 col-md-2">
                          <label className="form-label">Duracion</label>
                          <input
                            className="form-control"
                            placeholder="20m"
                            value={lesson.duracion}
                            onChange={(event) => handleLessonChange(index, 'duracion', event.target.value)}
                          />
                        </div>
                        <div className="col-12 col-md-1 d-flex align-items-end">
                          <button type="button" className="btn btn-outline-danger w-100" onClick={() => removeLesson(index)}>
                            -
                          </button>
                        </div>
                        <div className="col-12">
                          <label className="form-label">Descripcion</label>
                          <textarea
                            className="form-control"
                            rows="2"
                            value={lesson.descripcion}
                            onChange={(event) => handleLessonChange(index, 'descripcion', event.target.value)}
                          />
                        </div>
                        <div className="col-12">
                          <label className="form-label">Recurso</label>
                          <input
                            className="form-control"
                            placeholder="URL o texto; para checklist usa item1; item2; item3"
                            value={lesson.recurso}
                            onChange={(event) => handleLessonChange(index, 'recurso', event.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={addLesson}>
                  Agregar leccion
                </button>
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
