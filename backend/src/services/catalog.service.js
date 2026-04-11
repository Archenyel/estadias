import { pool } from '../config/db.js';

const parseJsonArrayField = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;

  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};

const mapContentRow = (row) => ({
  id: row.slug || String(row.id),
  contentId: String(row.id),
  slug: row.slug,
  tipo: row.resource_type,
  titulo: row.title,
  descripcion: row.description,
  tema: row.category,
  etapas: parseJsonArrayField(row.stage_tags_json).length ? parseJsonArrayField(row.stage_tags_json) : [row.stage],
  duracion: row.duration_text || `${row.durationMinutes || row.duration_minutes || 0}m`,
  formatoPrincipal: row.format_main || row.resource_type,
  materiales: parseJsonArrayField(row.materials_json),
  lecciones: parseJsonArrayField(row.lessons_json),
});

const mapServiceRow = (row) => ({
  id: row.slug || String(row.id),
  serviceId: String(row.id),
  slug: row.slug,
  nombre: row.name,
  descripcion: row.summary,
  categoria: row.category,
  etapas: parseJsonArrayField(row.stage_tags_json).length ? parseJsonArrayField(row.stage_tags_json) : [row.stage],
  paises: parseJsonArrayField(row.countries_json).length ? parseJsonArrayField(row.countries_json) : [row.country_coverage],
  modalidad: row.mode,
  precio: row.price_text,
  tipoServicio: row.service_type || row.category,
  paraQuien: row.audience_text || '',
  problemasQueResuelve: parseJsonArrayField(row.problems_json),
  duracion: row.duration_text || `${row.estimated_days || row.estimatedDays || 0} dias`,
  condiciones: parseJsonArrayField(row.conditions_json),
  categoriasRelacionadas: parseJsonArrayField(row.related_categories_json),
  entregables: parseJsonArrayField(row.deliverables_json),
  consultorAsignable: row.consultant_assignable || null,
});

export const getContentCatalog = async () => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      title,
      description,
      resource_type,
      category,
      stage,
      stage_tags_json,
      duration_text,
      format_main,
      materials_json,
      lessons_json,
      duration_minutes
    FROM content_items
    WHERE status = 'publicado'
    ORDER BY id ASC`
  );

  return rows.map(mapContentRow);
};

export const getContentCatalogById = async (contentId) => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      title,
      description,
      resource_type,
      category,
      stage,
      stage_tags_json,
      resource_url,
      duration_text,
      format_main,
      materials_json,
      lessons_json,
      duration_minutes
    FROM content_items
    WHERE status = 'publicado'
      AND (id = ? OR slug = ?)
    LIMIT 1`,
    [contentId, contentId]
  );

  if (!rows.length) return null;

  return mapContentRow(rows[0]);
};

export const getServiceCatalog = async () => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      name,
      summary,
      category,
      stage,
      stage_tags_json,
      countries_json,
      country_coverage,
      mode,
      price_text,
      service_type,
      audience_text,
      problems_json,
      duration_text,
      conditions_json,
      related_categories_json,
      deliverables_json,
      consultant_assignable,
      estimated_days
    FROM services
    WHERE status = 'publicado'
    ORDER BY id ASC`
  );

  return rows.map(mapServiceRow);
};

export const getServiceCatalogById = async (serviceId) => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      name,
      summary,
      category,
      stage,
      stage_tags_json,
      country_coverage,
      countries_json,
      mode,
      price_text,
      service_type,
      audience_text,
      problems_json,
      duration_text,
      conditions_json,
      related_categories_json,
      deliverables_json,
      consultant_assignable,
      estimated_days
    FROM services
    WHERE status = 'publicado'
      AND (id = ? OR slug = ?)
    LIMIT 1`,
    [serviceId, serviceId]
  );

  if (!rows.length) return null;

  return mapServiceRow(rows[0]);
};
