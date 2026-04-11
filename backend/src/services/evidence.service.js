import { pool } from '../config/db.js';
import { createHttpError } from '../utils/httpError.js';
import { randomUUID } from 'crypto';

const privilegedRoles = new Set(['admin', 'consultor']);

const mapEvidenceRow = (row) => ({
  id: row.public_id,
  title: row.title,
  driveUrl: row.drive_url,
  documentType: row.document_type,
  stageId: row.stage_id,
  stageName: row.stage_name,
  taskId: row.task_id,
  taskName: row.task_name,
  note: row.note_text,
  milestoneLabel: row.milestone_label,
  createdAt: row.created_at,
  owner: {
    id: row.user_id,
    name: row.owner_name,
    role: row.owner_role
  }
});

export const createEvidenceRecord = async ({
  userId,
  title,
  driveUrl,
  documentType,
  stageId,
  stageName,
  taskId,
  taskName,
  note,
  milestoneLabel
}) => {
  const publicId = `ev-${randomUUID().slice(0, 8)}`;

  await pool.query(
    `INSERT INTO evidence_records (
      public_id,
      user_id,
      title,
      drive_url,
      document_type,
      stage_id,
      stage_name,
      task_id,
      task_name,
      note_text,
      milestone_label
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      publicId,
      userId,
      title,
      driveUrl,
      documentType,
      stageId || null,
      stageName || null,
      taskId || null,
      taskName || null,
      note || null,
      milestoneLabel || null
    ]
  );

  return { publicId };
};

export const getEvidenceRecords = async ({ userId, role }) => {
  const canViewAll = privilegedRoles.has(role);

  const query = `SELECT
      e.public_id,
      e.user_id,
      e.title,
      e.drive_url,
      e.document_type,
      e.stage_id,
      e.stage_name,
      e.task_id,
      e.task_name,
      e.note_text,
      e.milestone_label,
      e.created_at,
      u.name AS owner_name,
      u.user_type AS owner_role
    FROM evidence_records e
    INNER JOIN users u ON u.id = e.user_id
    ${canViewAll ? '' : 'WHERE e.user_id = ?'}
    ORDER BY e.created_at DESC`;

  const [rows] = canViewAll
    ? await pool.query(query)
    : await pool.query(query, [userId]);

  return rows.map(mapEvidenceRow);
};

export const deleteEvidenceRecord = async ({ evidenceId, requesterUserId }) => {
  const [rows] = await pool.query(
    `SELECT id, user_id
     FROM evidence_records
     WHERE public_id = ?
     LIMIT 1`,
    [evidenceId]
  );

  if (!rows.length) {
    throw createHttpError(404, 'No se encontro la evidencia seleccionada');
  }

  const row = rows[0];
  if (Number(row.user_id) !== Number(requesterUserId)) {
    throw createHttpError(403, 'Solo puedes eliminar evidencia propia');
  }

  await pool.query('DELETE FROM evidence_records WHERE id = ?', [row.id]);

  return { deleted: true };
};
