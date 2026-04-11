import api from '../api/axios'
import { contentCatalog as staticContentCatalog, contentCategories, contentStageTags } from '../data/contentCatalog'
import { serviceCatalog as staticServiceCatalog, serviceCategories, serviceCountryOptions, serviceModeOptions, serviceStageTags } from '../data/serviceCatalog'

const normalizeArray = (value) => {
  if (!value) return []
  if (Array.isArray(value)) return value
  return []
}

const normalizeContentItem = (item) => ({
  id: item.id,
  tipo: item.tipo || item.resourceType || item.resource_type,
  titulo: item.titulo || item.title,
  descripcion: item.descripcion || item.description || '',
  tema: item.tema || item.category,
  etapas: normalizeArray(item.etapas || item.stage_tags || item.stageTags),
  duracion: item.duracion || item.durationText || item.durationMinutes || item.duration_minutes || '',
  formatoPrincipal: item.formatoPrincipal || item.format_main || item.resource_type,
  materiales: normalizeArray(item.materiales || item.materials),
  lecciones: normalizeArray(item.lecciones || item.lessons),
  slug: item.slug,
})

const normalizeServiceItem = (item) => ({
  id: item.id,
  nombre: item.nombre || item.name,
  descripcion: item.descripcion || item.summary || '',
  categoria: item.categoria || item.category,
  etapas: normalizeArray(item.etapas || item.stageTags || item.stage_tags_json),
  paises: normalizeArray(item.paises || item.countries || item.countries_json),
  modalidad: item.modalidad || item.mode,
  precio: item.precio || item.price || item.price_text,
  tipoServicio: item.tipoServicio || item.service_type || item.category,
  paraQuien: item.paraQuien || item.audience_text || '',
  problemasQueResuelve: normalizeArray(item.problemasQueResuelve || item.problems || item.problems_json),
  duracion: item.duracion || item.durationText || '',
  condiciones: normalizeArray(item.condiciones || item.conditions || item.conditions_json),
  categoriasRelacionadas: normalizeArray(item.categoriasRelacionadas || item.relatedCategories || item.related_categories_json),
  entregables: normalizeArray(item.entregables || item.deliverables || item.deliverables_json),
  consultorAsignable: item.consultorAsignable || item.consultant_assignable || '',
  slug: item.slug,
})

export const getPublicContents = async () => {
  try {
    const { data } = await api.get('/catalog/contents')
    const items = data?.data || []
    return Array.isArray(items) && items.length > 0 ? items.map(normalizeContentItem) : staticContentCatalog.map(normalizeContentItem)
  } catch {
    return staticContentCatalog.map(normalizeContentItem)
  }
}

export const getPublicContentById = async (contentId) => {
  try {
    const { data } = await api.get(`/catalog/contents/${contentId}`)
    if (data?.data) return normalizeContentItem(data.data)
  } catch {
    // fallback below
  }

  const fallback = staticContentCatalog.find((item) => item.id === contentId || item.slug === contentId)
  return fallback ? normalizeContentItem(fallback) : null
}

export const getPublicServices = async () => {
  try {
    const { data } = await api.get('/catalog/services')
    const items = data?.data || []
    return Array.isArray(items) && items.length > 0 ? items.map(normalizeServiceItem) : staticServiceCatalog.map(normalizeServiceItem)
  } catch {
    return staticServiceCatalog.map(normalizeServiceItem)
  }
}

export const getPublicServiceById = async (serviceId) => {
  try {
    const { data } = await api.get(`/catalog/services/${serviceId}`)
    if (data?.data) return normalizeServiceItem(data.data)
  } catch {
    // fallback below
  }

  const fallback = staticServiceCatalog.find((item) => item.id === serviceId || item.slug === serviceId)
  return fallback ? normalizeServiceItem(fallback) : null
}

export const publicContentFilters = {
  categories: contentCategories,
  stages: contentStageTags,
}

export const publicServiceFilters = {
  categories: serviceCategories,
  countries: serviceCountryOptions,
  modes: serviceModeOptions,
  stages: serviceStageTags,
}
