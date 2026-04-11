import { createHttpError } from '../utils/httpError.js';
import {
  createServiceRequest,
  getServiceRequestByPublicId,
  getServiceRequestsByUserId
} from '../services/serviceRequest.service.js';

const allowedRoles = new Set(['emprendedor', 'empresa']);

export const createServiceRequestController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede solicitar servicios');
    }

    const {
      serviceId,
      serviceName,
      objective,
      needDescription,
      desiredMode,
      additionalComments,
      contactName,
      contactEmail
    } = req.body;

    if (!serviceId || !serviceName || !objective || !needDescription || !desiredMode || !contactName || !contactEmail) {
      throw createHttpError(400, 'Faltan datos obligatorios para registrar la solicitud');
    }

    const created = await createServiceRequest({
      userId: req.auth.userId,
      serviceId,
      serviceName,
      objective,
      needDescription,
      desiredMode,
      additionalComments,
      contactName,
      contactEmail
    });

    res.status(201).json({
      success: true,
      message: 'Solicitud enviada correctamente.',
      data: {
        id: created.publicId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getMyServiceRequestsController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede consultar solicitudes de servicio');
    }

    const requests = await getServiceRequestsByUserId(req.auth.userId);

    res.json({
      success: true,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

export const getMyServiceRequestDetailController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede consultar solicitudes de servicio');
    }

    const request = await getServiceRequestByPublicId({
      userId: req.auth.userId,
      publicId: req.params.requestId
    });

    if (!request) {
      throw createHttpError(404, 'No se encontro la solicitud seleccionada');
    }

    res.json({
      success: true,
      data: request
    });
  } catch (error) {
    next(error);
  }
};
