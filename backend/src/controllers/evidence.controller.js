import { createHttpError } from '../utils/httpError.js';
import {
  createEvidenceRecord,
  deleteEvidenceRecord,
  getEvidenceRecords
} from '../services/evidence.service.js';

const writerRoles = new Set(['emprendedor', 'empresa']);
const readerRoles = new Set(['emprendedor', 'empresa', 'admin', 'consultor']);
const allowedDocumentTypes = new Set([
  'Acta',
  'Diagnostico',
  'Plan de trabajo',
  'Evidencia de avance',
  'Entregable',
  'Otro'
]);

const isValidDriveLink = (value = '') => {
  return /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\//i.test(String(value).trim());
};

export const createEvidenceRecordController = async (req, res, next) => {
  try {
    if (!writerRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede registrar evidencias');
    }

    const {
      title,
      driveUrl,
      documentType,
      stageId,
      stageName,
      taskId,
      taskName,
      note,
      milestoneLabel
    } = req.body;

    if (!title || !driveUrl || !documentType) {
      throw createHttpError(400, 'Faltan datos obligatorios para guardar la evidencia');
    }

    if (!allowedDocumentTypes.has(documentType)) {
      throw createHttpError(400, 'Tipo de documento no valido');
    }

    if (!isValidDriveLink(driveUrl)) {
      throw createHttpError(400, 'El enlace debe pertenecer a Google Drive o Google Docs');
    }

    const created = await createEvidenceRecord({
      userId: req.auth.userId,
      title: String(title).trim(),
      driveUrl: String(driveUrl).trim(),
      documentType,
      stageId: stageId ? String(stageId).trim() : null,
      stageName: stageName ? String(stageName).trim() : null,
      taskId: taskId ? String(taskId).trim() : null,
      taskName: taskName ? String(taskName).trim() : null,
      note: note ? String(note).trim() : null,
      milestoneLabel: milestoneLabel ? String(milestoneLabel).trim() : null
    });

    res.status(201).json({
      success: true,
      message: 'Evidencia registrada correctamente',
      data: {
        id: created.publicId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getEvidenceRecordsController = async (req, res, next) => {
  try {
    if (!readerRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede consultar evidencias');
    }

    const records = await getEvidenceRecords({
      userId: req.auth.userId,
      role: req.auth.role
    });

    res.json({
      success: true,
      data: records
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEvidenceRecordController = async (req, res, next) => {
  try {
    if (!writerRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede eliminar evidencias');
    }

    await deleteEvidenceRecord({
      evidenceId: req.params.evidenceId,
      requesterUserId: req.auth.userId
    });

    res.json({
      success: true,
      message: 'Evidencia eliminada correctamente'
    });
  } catch (error) {
    next(error);
  }
};
