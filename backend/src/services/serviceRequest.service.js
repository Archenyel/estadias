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
    // Compatibilidad para registros legacy guardados como texto plano.
    return [value];
  }
};

const mapServiceRequestRow = (row) => ({
  id: row.public_id,
  nombreServicio: row.service_name,
  fechaSolicitud: row.created_at,
  estado: row.status,
  consultorAsignado: row.assigned_consultant,
  proximaAccion: row.next_action,
  objetivoUsuario: row.objective,
  necesidadEscrita: row.need_description,
  modalidadDeseada: row.desired_mode,
  comentariosAdicionales: row.additional_comments,
  contacto: {
    nombre: row.contact_name,
    email: row.contact_email
  },
  notasClave: parseJsonArrayField(row.key_notes_json),
  fechasImportantes: parseJsonArrayField(row.important_dates_json),
  entregables: parseJsonArrayField(row.deliverables_json),
  sesionesAsociadas: parseJsonArrayField(row.sessions_json),
  historial: parseJsonArrayField(row.history_json)
});

const toDateText = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
};

export const createServiceRequest = async ({
  userId,
  serviceId,
  serviceName,
  objective,
  needDescription,
  desiredMode,
  additionalComments,
  contactName,
  contactEmail
}) => {
  const [counterRows] = await pool.query('SELECT COUNT(*) AS total FROM service_requests');
  const nextNumber = Number(counterRows[0]?.total || 0) + 1;
  const publicId = `sr-${String(nextNumber).padStart(3, '0')}`;
  const createdAt = new Date();
  const createdDateText = toDateText(createdAt);

  const keyNotes = [
    `Objetivo declarado: ${objective}`,
    `Modalidad preferida: ${desiredMode}`
  ];

  const importantDates = [{ etiqueta: 'Solicitud creada', fecha: createdDateText }];

  const history = [
    {
      fecha: createdDateText,
      estado: 'solicitado',
      detalle: 'Solicitud enviada por el usuario desde el catalogo de servicios.'
    }
  ];

  const [result] = await pool.query(
    `INSERT INTO service_requests (
      public_id,
      user_id,
      service_id,
      service_name,
      objective,
      need_description,
      desired_mode,
      additional_comments,
      contact_name,
      contact_email,
      status,
      assigned_consultant,
      next_action,
      key_notes_json,
      important_dates_json,
      deliverables_json,
      sessions_json,
      history_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'solicitado', NULL, ?, CAST(? AS JSON), CAST(? AS JSON), CAST(? AS JSON), CAST(? AS JSON), CAST(? AS JSON))`,
    [
      publicId,
      userId,
      serviceId,
      serviceName,
      objective,
      needDescription,
      desiredMode,
      additionalComments || null,
      contactName,
      contactEmail,
      'Nuestro equipo revisara tu solicitud y te contactara pronto.',
      JSON.stringify(keyNotes),
      JSON.stringify(importantDates),
      JSON.stringify([]),
      JSON.stringify([]),
      JSON.stringify(history)
    ]
  );

  return {
    id: result.insertId,
    publicId
  };
};

export const getServiceRequestsByUserId = async (userId) => {
  const [rows] = await pool.query(
    `SELECT
      public_id,
      service_name,
      created_at,
      status,
      assigned_consultant,
      next_action,
      objective,
      need_description,
      desired_mode,
      additional_comments,
      contact_name,
      contact_email,
      key_notes_json,
      important_dates_json,
      deliverables_json,
      sessions_json,
      history_json
    FROM service_requests
    WHERE user_id = ?
    ORDER BY created_at DESC`,
    [userId]
  );

  return rows.map((row) => ({
    ...mapServiceRequestRow(row),
    fechaSolicitud: toDateText(row.created_at)
  }));
};

export const getServiceRequestByPublicId = async ({ userId, publicId }) => {
  const [rows] = await pool.query(
    `SELECT
      public_id,
      service_name,
      created_at,
      status,
      assigned_consultant,
      next_action,
      objective,
      need_description,
      desired_mode,
      additional_comments,
      contact_name,
      contact_email,
      key_notes_json,
      important_dates_json,
      deliverables_json,
      sessions_json,
      history_json
    FROM service_requests
    WHERE user_id = ? AND public_id = ?
    LIMIT 1`,
    [userId, publicId]
  );

  if (!rows.length) return null;

  return {
    ...mapServiceRequestRow(rows[0]),
    fechaSolicitud: toDateText(rows[0].created_at)
  };
};
