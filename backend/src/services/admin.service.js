import { pool } from '../config/db.js';

const parseJsonArrayField = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'object') {
    return [value];
  }

  if (typeof value !== 'string') {
    return [];
  }

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === 'object') return [parsed];
    if (typeof parsed === 'string') return [parsed];
    return [];
  } catch {
    return [value];
  }
};

const normalizeJsonArrayInput = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'object') {
    return [value];
  }

  if (typeof value !== 'string') {
    return [];
  }

  const trimmed = value.trim();
  if (!trimmed) return [];

  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === 'object') return [parsed];
    if (typeof parsed === 'string') return [parsed];
    return [];
  } catch {
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
};

export const getAdminDashboardMetrics = async () => {
  const [[totalUsersRow]] = await pool.query('SELECT COUNT(*) AS total FROM users');

  const [[newUsersRow]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM users
     WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`
  );

  const [usersByCountryRows] = await pool.query(
    `SELECT
       country,
       COUNT(*) AS total
     FROM users
     GROUP BY country
     ORDER BY total DESC, country ASC`
  );

  const [usersByStageRows] = await pool.query(
    `SELECT
       COALESCE(dg.base_stage, 'sin_diagnostico') AS stage,
       COUNT(*) AS total
     FROM users u
     LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
     WHERE u.user_type IN ('emprendedor', 'empresa')
     GROUP BY COALESCE(dg.base_stage, 'sin_diagnostico')
     ORDER BY total DESC, stage ASC`
  );

  const [[serviceRequestedRow]] = await pool.query('SELECT COUNT(*) AS total FROM service_requests');

  const [[serviceActiveRow]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM service_requests
     WHERE status IN ('en revision', 'asignado', 'en proceso')`
  );

  const [topContentsRows] = await pool.query(
    `SELECT
       content_slug,
       COUNT(*) AS views
     FROM content_views
     GROUP BY content_slug
     ORDER BY views DESC, content_slug ASC
     LIMIT 5`
  );

  const [[pendingRequestsRow]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM service_requests
     WHERE status = 'solicitado'`
  );

  const [[usersWithoutDiagnosticRow]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM users u
     LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
     WHERE u.user_type IN ('emprendedor', 'empresa')
       AND dg.user_id IS NULL`
  );

  const [latestActivityRows] = await pool.query(
    `SELECT *
     FROM (
       SELECT
         sr.created_at AS happened_at,
         u.name AS user_name,
         u.user_type AS user_role,
         'service_request' AS activity_type,
         CONCAT('Solicitud de servicio: ', sr.service_name) AS detail
       FROM service_requests sr
       INNER JOIN users u ON u.id = sr.user_id

       UNION ALL

       SELECT
         er.created_at AS happened_at,
         u.name AS user_name,
         u.user_type AS user_role,
         'evidence' AS activity_type,
         CONCAT('Evidencia registrada: ', er.title) AS detail
       FROM evidence_records er
       INNER JOIN users u ON u.id = er.user_id

       UNION ALL

       SELECT
         cv.viewed_at AS happened_at,
         u.name AS user_name,
         u.user_type AS user_role,
         'content_view' AS activity_type,
         CONCAT('Contenido consultado: ', cv.content_slug) AS detail
       FROM content_views cv
       INNER JOIN users u ON u.id = cv.user_id
     ) AS activity_feed
     ORDER BY happened_at DESC
     LIMIT 12`
  );

  const alerts = [];
  if (Number(pendingRequestsRow?.total || 0) > 0) {
    alerts.push(`Hay ${pendingRequestsRow.total} solicitudes pendientes de revision.`);
  }

  if (Number(usersWithoutDiagnosticRow?.total || 0) > 0) {
    alerts.push(`${usersWithoutDiagnosticRow.total} usuarios aun no completan diagnostico.`);
  }

  if (!alerts.length) {
    alerts.push('Sin alertas operativas criticas por ahora.');
  }

  return {
    totals: {
      users: Number(totalUsersRow?.total || 0),
      newUsers: Number(newUsersRow?.total || 0),
      serviceRequested: Number(serviceRequestedRow?.total || 0),
      serviceActive: Number(serviceActiveRow?.total || 0)
    },
    usersByCountry: usersByCountryRows.map((row) => ({
      country: row.country || 'Sin pais',
      total: Number(row.total || 0)
    })),
    usersByStage: usersByStageRows.map((row) => ({
      stage: row.stage,
      total: Number(row.total || 0)
    })),
    topContents: topContentsRows.map((row) => ({
      contentId: row.content_slug,
      views: Number(row.views || 0)
    })),
    alerts,
    activity: latestActivityRows.map((row) => ({
      happenedAt: row.happened_at,
      userName: row.user_name,
      userRole: row.user_role,
      activityType: row.activity_type,
      detail: row.detail
    }))
  };
};

export const getAdminUsersList = async ({ search, country, role, status, stage }) => {
  const filters = [];
  const params = [];

  if (search) {
    filters.push('(u.name LIKE ? OR u.email LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  if (country) {
    filters.push('u.country = ?');
    params.push(country);
  }

  if (role) {
    filters.push('u.user_type = ?');
    params.push(role);
  }

  if (status) {
    filters.push('u.account_status = ?');
    params.push(status);
  }

  if (stage) {
    filters.push("COALESCE(bp.current_stage, dg.base_stage, 'sin_diagnostico') = ?");
    params.push(stage);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

  const [rows] = await pool.query(
    `SELECT
      u.id,
      u.name,
      u.email,
      u.country,
      u.user_type,
      COALESCE(bp.current_stage, dg.base_stage, 'sin_diagnostico') AS stage,
      u.created_at,
      u.account_status
    FROM users u
    LEFT JOIN business_profiles bp ON bp.user_id = u.id
    LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
    ${whereClause}
    ORDER BY u.created_at DESC`,
    params
  );

  const [countriesRows] = await pool.query(
    `SELECT DISTINCT country
     FROM users
     WHERE country IS NOT NULL AND country <> ''
     ORDER BY country ASC`
  );

  const [rolesRows] = await pool.query(
    `SELECT DISTINCT user_type
     FROM users
     WHERE user_type IS NOT NULL AND user_type <> ''
     ORDER BY user_type ASC`
  );

  const [stagesRows] = await pool.query(
    `SELECT DISTINCT stage
     FROM (
       SELECT COALESCE(bp.current_stage, dg.base_stage, 'sin_diagnostico') AS stage
       FROM users u
       LEFT JOIN business_profiles bp ON bp.user_id = u.id
       LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
     ) stage_list
     WHERE stage IS NOT NULL AND stage <> ''
     ORDER BY stage ASC`
  );

  return {
    users: rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      country: row.country,
      userType: row.user_type,
      stage: row.stage,
      createdAt: row.created_at,
      status: row.account_status
    })),
    filters: {
      countries: countriesRows.map((row) => row.country),
      roles: rolesRows.map((row) => row.user_type),
      stages: stagesRows.map((row) => row.stage),
      statuses: ['activo', 'inactivo']
    }
  };
};

export const getAdminUserDetail = async (userId) => {
  const [userRows] = await pool.query(
    `SELECT
      u.id,
      u.name,
      u.last_name,
      u.email,
      u.phone,
      u.country,
      u.user_type,
      u.account_status,
      u.created_at,
      bp.business_name,
      bp.sector,
      bp.country AS business_country,
      bp.current_stage,
      bp.description,
      bp.objectives,
      bp.website_social,
      dg.business_name AS dg_business_name,
      dg.base_stage,
      dm.operation_status,
      dm.client_validation,
      dm.formalization_status,
      dm.financial_structure,
      dm.needs_json,
      dm.primary_objective,
      dm.classification
    FROM users u
    LEFT JOIN business_profiles bp ON bp.user_id = u.id
    LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
    LEFT JOIN diagnostic_maturity dm ON dm.user_id = u.id
    WHERE u.id = ?
    LIMIT 1`,
    [userId]
  );

  if (!userRows.length) {
    return null;
  }

  const userRow = userRows[0];

  const [serviceRows] = await pool.query(
    `SELECT
      public_id,
      service_name,
      status,
      next_action,
      created_at,
      history_json
    FROM service_requests
    WHERE user_id = ?
    ORDER BY created_at DESC`,
    [userId]
  );

  const [evidenceRows] = await pool.query(
    `SELECT
      public_id,
      title,
      document_type,
      stage_id,
      task_id,
      note_text,
      drive_url,
      created_at
    FROM evidence_records
    WHERE user_id = ?
    ORDER BY created_at DESC`,
    [userId]
  );

  const [activityRows] = await pool.query(
    `SELECT
      content_slug,
      lesson_id,
      viewed_at
    FROM content_views
    WHERE user_id = ?
    ORDER BY viewed_at DESC
    LIMIT 20`,
    [userId]
  );

  const completedServices = serviceRows.filter((row) => row.status === 'finalizado').length;
  const relatedTaskEvidence = new Set(evidenceRows.filter((row) => Boolean(row.task_id)).map((row) => row.task_id)).size;
  const progressPercent = Math.min(100, completedServices * 20 + relatedTaskEvidence * 8);

  return {
    user: {
      id: userRow.id,
      name: userRow.name,
      lastName: userRow.last_name,
      email: userRow.email,
      phone: userRow.phone,
      country: userRow.country,
      userType: userRow.user_type,
      status: userRow.account_status,
      createdAt: userRow.created_at
    },
    business: {
      businessName: userRow.business_name || userRow.dg_business_name,
      sector: userRow.sector,
      country: userRow.business_country || userRow.country,
      currentStage: userRow.current_stage || userRow.base_stage || 'sin_diagnostico',
      description: userRow.description,
      objectives: userRow.objectives,
      websiteSocial: userRow.website_social
    },
    diagnostic: {
      classification: userRow.classification,
      operationStatus: userRow.operation_status,
      clientValidation: userRow.client_validation,
      formalizationStatus: userRow.formalization_status,
      financialStructure: userRow.financial_structure,
      needs: parseJsonArrayField(userRow.needs_json),
      primaryObjective: userRow.primary_objective,
      baseStage: userRow.base_stage
    },
    roadmap: {
      stage: userRow.current_stage || userRow.base_stage || userRow.classification || 'sin_diagnostico',
      progressPercent,
      completedServices,
      relatedTaskEvidence
    },
    serviceRequests: serviceRows.map((row) => ({
      id: row.public_id,
      serviceName: row.service_name,
      status: row.status,
      nextAction: row.next_action,
      history: parseJsonArrayField(row.history_json),
      createdAt: row.created_at
    })),
    evidences: evidenceRows.map((row) => ({
      id: row.public_id,
      title: row.title,
      documentType: row.document_type,
      stageId: row.stage_id,
      taskId: row.task_id,
      note: row.note_text,
      driveUrl: row.drive_url,
      createdAt: row.created_at
    })),
    contentActivity: activityRows.map((row) => ({
      contentSlug: row.content_slug,
      lessonId: row.lesson_id,
      viewedAt: row.viewed_at
    }))
  };
};

export const updateAdminUser = async ({
  userId,
  name,
  lastName,
  email,
  phone,
  country,
  userType,
  status,
  businessName,
  sector,
  currentStage,
  description,
  objectives,
  websiteSocial
}) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `UPDATE users
       SET name = ?,
           last_name = ?,
           email = ?,
           phone = ?,
           country = ?,
           user_type = ?,
           account_status = ?
       WHERE id = ?`,
      [
        name,
        lastName || null,
        email,
        phone || null,
        country,
        userType,
        status,
        userId
      ]
    );

    await connection.query(
      `INSERT INTO business_profiles (
        user_id,
        business_name,
        sector,
        country,
        current_stage,
        description,
        objectives,
        website_social
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        business_name = VALUES(business_name),
        sector = VALUES(sector),
        country = VALUES(country),
        current_stage = VALUES(current_stage),
        description = VALUES(description),
        objectives = VALUES(objectives),
        website_social = VALUES(website_social),
        updated_at = CURRENT_TIMESTAMP`,
      [
        userId,
        businessName || null,
        sector || null,
        country || null,
        currentStage || null,
        description || null,
        objectives || null,
        websiteSocial || null
      ]
    );

    if (currentStage) {
      await connection.query(
        `UPDATE diagnostic_general
         SET base_stage = ?
         WHERE user_id = ?`,
        [currentStage, userId]
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  return getAdminUserDetail(userId);
};

export const updateAdminUserStatus = async ({ userId, status }) => {
  await pool.query(
    `UPDATE users
     SET account_status = ?
     WHERE id = ?`,
    [status, userId]
  );

  return getAdminUserDetail(userId);
};

export const updateAdminUserStage = async ({ userId, stage }) => {
  await pool.query(
    `INSERT INTO business_profiles (user_id, current_stage)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE
       current_stage = VALUES(current_stage),
       updated_at = CURRENT_TIMESTAMP`,
    [userId, stage]
  );

  await pool.query(
    `UPDATE diagnostic_general
     SET base_stage = ?
     WHERE user_id = ?`,
    [stage, userId]
  );

  return getAdminUserDetail(userId);
};

export const getAdminContents = async ({ search, category, stage, status }) => {
  const filters = [];
  const params = [];

  if (search) {
    filters.push('(title LIKE ? OR description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    filters.push('category = ?');
    params.push(category);
  }

  if (stage) {
    filters.push('stage = ?');
    params.push(stage);
  }

  if (status) {
    filters.push('status = ?');
    params.push(status);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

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
      display_order,
      status,
      duration_minutes,
      created_at
    FROM content_items
    ${whereClause}
    ORDER BY display_order ASC, created_at DESC`,
    params
  );

  const [categoryRows] = await pool.query(
    `SELECT DISTINCT category
     FROM content_items
     WHERE category IS NOT NULL AND category <> ''
     ORDER BY category ASC`
  );

  const [stageRows] = await pool.query(
    `SELECT DISTINCT stage
     FROM content_items
     WHERE stage IS NOT NULL AND stage <> ''
     ORDER BY stage ASC`
  );

  return {
    items: rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      description: row.description,
      resourceType: row.resource_type,
      category: row.category,
      stage: row.stage,
      resourceUrl: row.resource_url,
      order: row.display_order,
      status: row.status,
      durationMinutes: row.duration_minutes,
      createdAt: row.created_at
    })),
    filters: {
      categories: categoryRows.map((row) => row.category),
      stages: stageRows.map((row) => row.stage),
      statuses: ['publicado', 'borrador', 'desactivado']
    }
  };
};

export const getAdminContentById = async (contentId) => {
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
      display_order,
      status,
      duration_minutes,
      created_at
    FROM content_items
    WHERE id = ?
    LIMIT 1`,
    [contentId]
  );

  if (!rows.length) return null;

  const row = rows[0];
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    resourceType: row.resource_type,
    category: row.category,
    stage: row.stage,
    stageTags: parseJsonArrayField(row.stage_tags_json),
    resourceUrl: row.resource_url,
    durationText: row.duration_text,
    formatMain: row.format_main,
    materials: parseJsonArrayField(row.materials_json),
    lessons: parseJsonArrayField(row.lessons_json),
    order: row.display_order,
    status: row.status,
    durationMinutes: row.duration_minutes,
    createdAt: row.created_at
  };
};

export const createAdminContent = async ({
  slug,
  title,
  description,
  resourceType,
  category,
  stage,
  stageTags,
  resourceUrl,
  durationText,
  formatMain,
  materials,
  lessons,
  order,
  status,
  durationMinutes
}) => {
  const [result] = await pool.query(
    `INSERT INTO content_items (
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
      display_order,
      status,
      duration_minutes
    ) VALUES (?, ?, ?, ?, ?, ?, CAST(? AS JSON), ?, ?, ?, CAST(? AS JSON), CAST(? AS JSON), ?, ?, ?)`,
    [
      slug,
      title,
      description || null,
      resourceType,
      category,
      stage,
      JSON.stringify(normalizeJsonArrayInput(stageTags)),
      resourceUrl || null,
      durationText || null,
      formatMain || null,
      JSON.stringify(normalizeJsonArrayInput(materials)),
      JSON.stringify(normalizeJsonArrayInput(lessons)),
      order,
      status,
      durationMinutes
    ]
  );

  return getAdminContentById(result.insertId);
};

export const updateAdminContent = async ({
  contentId,
  slug,
  title,
  description,
  resourceType,
  category,
  stage,
  stageTags,
  resourceUrl,
  durationText,
  formatMain,
  materials,
  lessons,
  order,
  status,
  durationMinutes
}) => {
  await pool.query(
    `UPDATE content_items
     SET slug = ?,
         title = ?,
         description = ?,
         resource_type = ?,
         category = ?,
         stage = ?,
         stage_tags_json = CAST(? AS JSON),
         resource_url = ?,
         duration_text = ?,
         format_main = ?,
         materials_json = CAST(? AS JSON),
         lessons_json = CAST(? AS JSON),
         display_order = ?,
         status = ?,
         duration_minutes = ?
     WHERE id = ?`,
    [
      slug,
      title,
      description || null,
      resourceType,
      category,
      stage,
      JSON.stringify(normalizeJsonArrayInput(stageTags)),
      resourceUrl || null,
      durationText || null,
      formatMain || null,
      JSON.stringify(normalizeJsonArrayInput(materials)),
      JSON.stringify(normalizeJsonArrayInput(lessons)),
      order,
      status,
      durationMinutes,
      contentId
    ]
  );

  return getAdminContentById(contentId);
};

export const updateAdminContentStatus = async ({ contentId, status }) => {
  await pool.query(
    `UPDATE content_items
     SET status = ?
     WHERE id = ?`,
    [status, contentId]
  );

  return getAdminContentById(contentId);
};

export const getAdminServices = async ({ search, category, country, mode, status, stage }) => {
  const filters = [];
  const params = [];

  if (search) {
    filters.push('(name LIKE ? OR summary LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    filters.push('category = ?');
    params.push(category);
  }

  if (country) {
    filters.push('country_coverage = ?');
    params.push(country);
  }

  if (mode) {
    filters.push('mode = ?');
    params.push(mode);
  }

  if (status) {
    filters.push('status = ?');
    params.push(status);
  }

  if (stage) {
    filters.push('(stage = ? OR stage_applicability LIKE ?)');
    params.push(stage, `%${stage}%`);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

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
      status,
      stage_applicability,
      duration_text,
      deliverables_json,
      problem_solved,
      problems_json,
      service_type,
      audience_text,
      conditions_json,
      related_categories_json,
      consultant_assignable,
      estimated_days,
      created_at
    FROM services
    ${whereClause}
    ORDER BY created_at DESC`,
    params
  );

  const [categoryRows] = await pool.query(
    `SELECT DISTINCT category FROM services WHERE category IS NOT NULL AND category <> '' ORDER BY category ASC`
  );

  const [countryRows] = await pool.query(
    `SELECT DISTINCT country_coverage FROM services WHERE country_coverage IS NOT NULL AND country_coverage <> '' ORDER BY country_coverage ASC`
  );

  const [modeRows] = await pool.query(
    `SELECT DISTINCT mode FROM services WHERE mode IS NOT NULL AND mode <> '' ORDER BY mode ASC`
  );

  const [stageRows] = await pool.query(
    `SELECT DISTINCT stage FROM services WHERE stage IS NOT NULL AND stage <> '' ORDER BY stage ASC`
  );

  return {
    items: rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      summary: row.summary,
      category: row.category,
      stage: row.stage,
      stageTags: parseJsonArrayField(row.stage_tags_json),
      countryCoverage: row.country_coverage,
      countries: parseJsonArrayField(row.countries_json),
      mode: row.mode,
      price: row.price_text,
      status: row.status,
      stageApplicability: row.stage_applicability,
      durationText: row.duration_text,
      deliverables: parseJsonArrayField(row.deliverables_json),
      problemSolved: row.problem_solved,
      problems: parseJsonArrayField(row.problems_json),
      serviceType: row.service_type,
      audienceText: row.audience_text,
      conditions: parseJsonArrayField(row.conditions_json),
      relatedCategories: parseJsonArrayField(row.related_categories_json),
      consultantAssignable: row.consultant_assignable,
      estimatedDays: row.estimated_days,
      createdAt: row.created_at
    })),
    filters: {
      categories: categoryRows.map((row) => row.category),
      countries: countryRows.map((row) => row.country_coverage),
      modes: modeRows.map((row) => row.mode),
      stages: stageRows.map((row) => row.stage),
      statuses: ['publicado', 'borrador', 'desactivado']
    }
  };
};

export const getAdminServiceById = async (serviceId) => {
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
      status,
      stage_applicability,
      duration_text,
      deliverables_json,
      problem_solved,
      problems_json,
      service_type,
      audience_text,
      conditions_json,
      related_categories_json,
      consultant_assignable,
      estimated_days,
      created_at
    FROM services
    WHERE id = ?
    LIMIT 1`,
    [serviceId]
  );

  if (!rows.length) return null;
  const row = rows[0];

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    category: row.category,
    stage: row.stage,
    stageTags: parseJsonArrayField(row.stage_tags_json),
    countryCoverage: row.country_coverage,
    countries: parseJsonArrayField(row.countries_json),
    mode: row.mode,
    price: row.price_text,
    status: row.status,
    stageApplicability: row.stage_applicability,
    durationText: row.duration_text,
    deliverables: parseJsonArrayField(row.deliverables_json),
    problemSolved: row.problem_solved,
    problems: parseJsonArrayField(row.problems_json),
    serviceType: row.service_type,
    audienceText: row.audience_text,
    conditions: parseJsonArrayField(row.conditions_json),
    relatedCategories: parseJsonArrayField(row.related_categories_json),
    consultantAssignable: row.consultant_assignable,
    estimatedDays: row.estimated_days,
    createdAt: row.created_at
  };
};

export const createAdminService = async ({
  slug,
  name,
  summary,
  category,
  stage,
  stageTags,
  countryCoverage,
  countries,
  mode,
  price,
  status,
  stageApplicability,
  durationText,
  deliverables,
  problemSolved,
  problems,
  serviceType,
  audienceText,
  conditions,
  relatedCategories,
  consultantAssignable,
  estimatedDays
}) => {
  const [result] = await pool.query(
    `INSERT INTO services (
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
      status,
      stage_applicability,
      duration_text,
      deliverables_json,
      problem_solved,
      problems_json,
      service_type,
      audience_text,
      conditions_json,
      related_categories_json,
      consultant_assignable,
      estimated_days
    ) VALUES (?, ?, ?, ?, ?, CAST(? AS JSON), ?, CAST(? AS JSON), ?, ?, ?, ?, ?, CAST(? AS JSON), ?, CAST(? AS JSON), ?, ?, CAST(? AS JSON), CAST(? AS JSON), ?, ?)` ,
    [
      slug,
      name,
      summary || null,
      category,
      stage,
      JSON.stringify(normalizeJsonArrayInput(stageTags)),
      countryCoverage,
      JSON.stringify(normalizeJsonArrayInput(countries)),
      mode,
      price,
      status,
      stageApplicability || null,
      durationText || null,
      JSON.stringify(normalizeJsonArrayInput(deliverables)),
      problemSolved || null,
      JSON.stringify(normalizeJsonArrayInput(problems)),
      serviceType || null,
      audienceText || null,
      JSON.stringify(normalizeJsonArrayInput(conditions)),
      JSON.stringify(normalizeJsonArrayInput(relatedCategories)),
      consultantAssignable || null,
      estimatedDays
    ]
  );

  return getAdminServiceById(result.insertId);
};

export const updateAdminService = async ({
  serviceId,
  slug,
  name,
  summary,
  category,
  stage,
  stageTags,
  countryCoverage,
  countries,
  mode,
  price,
  status,
  stageApplicability,
  durationText,
  deliverables,
  problemSolved,
  problems,
  serviceType,
  audienceText,
  conditions,
  relatedCategories,
  consultantAssignable,
  estimatedDays
}) => {
  await pool.query(
    `UPDATE services
     SET slug = ?,
         name = ?,
         summary = ?,
         category = ?,
         stage = ?,
         stage_tags_json = CAST(? AS JSON),
         country_coverage = ?,
         countries_json = CAST(? AS JSON),
         mode = ?,
         price_text = ?,
         status = ?,
         stage_applicability = ?,
         duration_text = ?,
         deliverables_json = CAST(? AS JSON),
         problem_solved = ?,
         problems_json = CAST(? AS JSON),
         service_type = ?,
         audience_text = ?,
         conditions_json = CAST(? AS JSON),
         related_categories_json = CAST(? AS JSON),
         consultant_assignable = ?,
         estimated_days = ?
     WHERE id = ?`,
    [
      slug,
      name,
      summary || null,
      category,
      stage,
      JSON.stringify(normalizeJsonArrayInput(stageTags)),
      countryCoverage,
      JSON.stringify(normalizeJsonArrayInput(countries)),
      mode,
      price,
      status,
      stageApplicability || null,
      durationText || null,
      JSON.stringify(normalizeJsonArrayInput(deliverables)),
      problemSolved || null,
      JSON.stringify(normalizeJsonArrayInput(problems)),
      serviceType || null,
      audienceText || null,
      JSON.stringify(normalizeJsonArrayInput(conditions)),
      JSON.stringify(normalizeJsonArrayInput(relatedCategories)),
      consultantAssignable || null,
      estimatedDays,
      serviceId
    ]
  );

  return getAdminServiceById(serviceId);
};

export const updateAdminServiceStatus = async ({ serviceId, status }) => {
  await pool.query(
    `UPDATE services
     SET status = ?
     WHERE id = ?`,
    [status, serviceId]
  );

  return getAdminServiceById(serviceId);
};

export const getAdminServiceRequests = async ({ status, priority, search }) => {
  const filters = [];
  const params = [];

  if (status) {
    filters.push('sr.status = ?');
    params.push(status);
  }

  if (priority) {
    filters.push('sr.priority = ?');
    params.push(priority);
  }

  if (search) {
    filters.push('(u.name LIKE ? OR u.email LIKE ? OR sr.service_name LIKE ?)');
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

  const [rows] = await pool.query(
    `SELECT
      sr.public_id,
      sr.service_name,
      sr.created_at,
      sr.status,
      sr.priority,
      sr.assigned_consultant,
      sr.next_action,
      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      bp.business_name,
      COALESCE(bp.current_stage, dg.base_stage, 'sin_diagnostico') AS business_stage
    FROM service_requests sr
    INNER JOIN users u ON u.id = sr.user_id
    LEFT JOIN business_profiles bp ON bp.user_id = u.id
    LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
    ${whereClause}
    ORDER BY sr.created_at DESC`,
    params
  );

  return rows.map((row) => ({
    id: row.public_id,
    serviceName: row.service_name,
    createdAt: row.created_at,
    status: row.status,
    priority: row.priority,
    assignedConsultant: row.assigned_consultant,
    nextAction: row.next_action,
    user: {
      id: row.user_id,
      name: row.user_name,
      email: row.user_email,
      company: row.business_name,
      stage: row.business_stage
    }
  }));
};

export const getAdminServiceRequestDetail = async (requestId) => {
  const [rows] = await pool.query(
    `SELECT
      sr.public_id,
      sr.service_name,
      sr.created_at,
      sr.status,
      sr.priority,
      sr.assigned_consultant,
      sr.next_action,
      sr.objective,
      sr.need_description,
      sr.desired_mode,
      sr.additional_comments,
      sr.contact_name,
      sr.contact_email,
      sr.internal_notes_json,
      sr.history_json,
      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      bp.business_name,
      COALESCE(bp.current_stage, dg.base_stage, 'sin_diagnostico') AS business_stage
    FROM service_requests sr
    INNER JOIN users u ON u.id = sr.user_id
    LEFT JOIN business_profiles bp ON bp.user_id = u.id
    LEFT JOIN diagnostic_general dg ON dg.user_id = u.id
    WHERE sr.public_id = ?
    LIMIT 1`,
    [requestId]
  );

  if (!rows.length) return null;
  const row = rows[0];

  return {
    id: row.public_id,
    serviceName: row.service_name,
    createdAt: row.created_at,
    status: row.status,
    priority: row.priority,
    assignedConsultant: row.assigned_consultant,
    nextAction: row.next_action,
    objective: row.objective,
    needDescription: row.need_description,
    desiredMode: row.desired_mode,
    additionalComments: row.additional_comments,
    contact: {
      name: row.contact_name,
      email: row.contact_email
    },
    user: {
      id: row.user_id,
      name: row.user_name,
      email: row.user_email,
      company: row.business_name,
      stage: row.business_stage
    },
    history: parseJsonArrayField(row.history_json),
    internalNotes: parseJsonArrayField(row.internal_notes_json)
  };
};

export const updateAdminServiceRequest = async ({ requestId, status, priority, nextAction, internalNote }) => {
  const [rows] = await pool.query(
    `SELECT history_json, internal_notes_json
     FROM service_requests
     WHERE public_id = ?
     LIMIT 1`,
    [requestId]
  );

  if (!rows.length) {
    return null;
  }

  const row = rows[0];
  const history = parseJsonArrayField(row.history_json);
  const notes = parseJsonArrayField(row.internal_notes_json);

  const nowDate = new Date().toISOString().slice(0, 10);
  const updateFields = [];
  const updateValues = [];

  if (status) {
    updateFields.push('status = ?');
    updateValues.push(status);
    history.unshift({
      fecha: nowDate,
      estado: status,
      detalle: 'Estado actualizado por administrador.'
    });
  }

  if (priority) {
    updateFields.push('priority = ?');
    updateValues.push(priority);
  }

  if (nextAction !== undefined) {
    updateFields.push('next_action = ?');
    updateValues.push(nextAction || 'Sin proxima accion definida.');
  }

  if (internalNote) {
    notes.unshift({
      fecha: nowDate,
      nota: internalNote
    });
  }

  updateFields.push('history_json = CAST(? AS JSON)');
  updateValues.push(JSON.stringify(history));

  updateFields.push('internal_notes_json = CAST(? AS JSON)');
  updateValues.push(JSON.stringify(notes));

  await pool.query(
    `UPDATE service_requests
     SET ${updateFields.join(', ')}
     WHERE public_id = ?`,
    [...updateValues, requestId]
  );

  return getAdminServiceRequestDetail(requestId);
};
