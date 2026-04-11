import { createHttpError } from '../utils/httpError.js';
import {
  getAdminDashboardMetrics,
  getAdminContentById,
  getAdminContents,
  getAdminServiceById,
  getAdminServiceRequestDetail,
  getAdminServiceRequests,
  getAdminServices,
  getAdminUserDetail,
  getAdminUsersList,
  createAdminContent,
  createAdminService,
  updateAdminContent,
  updateAdminContentStatus,
  updateAdminService,
  updateAdminServiceRequest,
  updateAdminServiceStatus,
  updateAdminUser,
  updateAdminUserStage,
  updateAdminUserStatus
} from '../services/admin.service.js';

const ensureAdmin = (req) => {
  if (req.auth?.role !== 'admin') {
    throw createHttpError(403, 'Solo administradores pueden acceder a este panel');
  }
};

export const getAdminDashboardController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const metrics = await getAdminDashboardMetrics();

    res.json({
      success: true,
      data: metrics
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminUsersController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const data = await getAdminUsersList({
      search: req.query.search?.trim(),
      country: req.query.country?.trim(),
      role: req.query.role?.trim(),
      status: req.query.status?.trim(),
      stage: req.query.stage?.trim()
    });

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminUserDetailController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const userId = Number(req.params.userId);
    if (Number.isNaN(userId) || userId <= 0) {
      throw createHttpError(400, 'userId invalido');
    }

    const data = await getAdminUserDetail(userId);
    if (!data) {
      throw createHttpError(404, 'Usuario no encontrado');
    }

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminUserController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const userId = Number(req.params.userId);
    if (Number.isNaN(userId) || userId <= 0) {
      throw createHttpError(400, 'userId invalido');
    }

    const {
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
    } = req.body;

    if (!name || !email || !country || !userType || !status) {
      throw createHttpError(400, 'name, email, country, userType y status son obligatorios');
    }

    const data = await updateAdminUser({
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
    });

    res.json({
      success: true,
      message: 'Usuario actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminUserStatusController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const userId = Number(req.params.userId);
    if (Number.isNaN(userId) || userId <= 0) {
      throw createHttpError(400, 'userId invalido');
    }

    const { status } = req.body;
    if (!status || !['activo', 'inactivo'].includes(status)) {
      throw createHttpError(400, 'status debe ser activo o inactivo');
    }

    const data = await updateAdminUserStatus({ userId, status });

    res.json({
      success: true,
      message: 'Estatus actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminUserStageController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const userId = Number(req.params.userId);
    if (Number.isNaN(userId) || userId <= 0) {
      throw createHttpError(400, 'userId invalido');
    }

    const { stage } = req.body;
    if (!stage) {
      throw createHttpError(400, 'stage es obligatorio');
    }

    const data = await updateAdminUserStage({ userId, stage: String(stage).trim() });

    res.json({
      success: true,
      message: 'Etapa actualizada correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

const normalizeSlug = (value = '') => {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const getAdminContentsController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const data = await getAdminContents({
      search: req.query.search?.trim(),
      category: req.query.category?.trim(),
      stage: req.query.stage?.trim(),
      status: req.query.status?.trim()
    });

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminContentDetailController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const contentId = Number(req.params.contentId);
    if (Number.isNaN(contentId) || contentId <= 0) {
      throw createHttpError(400, 'contentId invalido');
    }

    const data = await getAdminContentById(contentId);
    if (!data) {
      throw createHttpError(404, 'Contenido no encontrado');
    }

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

export const createAdminContentController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const {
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
      durationMinutes,
      slug
    } = req.body;

    if (!title || !resourceType || !category || !stage) {
      throw createHttpError(400, 'title, resourceType, category y stage son obligatorios');
    }

    const finalSlug = normalizeSlug(slug || title);
    if (!finalSlug) {
      throw createHttpError(400, 'No fue posible generar slug valido para el contenido');
    }

    const data = await createAdminContent({
      slug: finalSlug,
      title: String(title).trim(),
      description: description ? String(description).trim() : null,
      resourceType: String(resourceType).trim(),
      category: String(category).trim(),
      stage: String(stage).trim(),
      stageTags,
      resourceUrl: resourceUrl ? String(resourceUrl).trim() : null,
      durationText: durationText ? String(durationText).trim() : null,
      formatMain: formatMain ? String(formatMain).trim() : null,
      materials,
      lessons,
      order: Number(order || 0),
      status: status ? String(status).trim() : 'borrador',
      durationMinutes: Number(durationMinutes || 30)
    });

    res.status(201).json({
      success: true,
      message: 'Contenido creado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminContentController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const contentId = Number(req.params.contentId);
    if (Number.isNaN(contentId) || contentId <= 0) {
      throw createHttpError(400, 'contentId invalido');
    }

    const {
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
      durationMinutes,
      slug
    } = req.body;

    if (!title || !resourceType || !category || !stage) {
      throw createHttpError(400, 'title, resourceType, category y stage son obligatorios');
    }

    const finalSlug = normalizeSlug(slug || title);
    if (!finalSlug) {
      throw createHttpError(400, 'No fue posible generar slug valido para el contenido');
    }

    const data = await updateAdminContent({
      contentId,
      slug: finalSlug,
      title: String(title).trim(),
      description: description ? String(description).trim() : null,
      resourceType: String(resourceType).trim(),
      category: String(category).trim(),
      stage: String(stage).trim(),
      stageTags,
      resourceUrl: resourceUrl ? String(resourceUrl).trim() : null,
      durationText: durationText ? String(durationText).trim() : null,
      formatMain: formatMain ? String(formatMain).trim() : null,
      materials,
      lessons,
      order: Number(order || 0),
      status: status ? String(status).trim() : 'borrador',
      durationMinutes: Number(durationMinutes || 30)
    });

    res.json({
      success: true,
      message: 'Contenido actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminContentStatusController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const contentId = Number(req.params.contentId);
    if (Number.isNaN(contentId) || contentId <= 0) {
      throw createHttpError(400, 'contentId invalido');
    }

    const { status } = req.body;
    if (!status || !['publicado', 'borrador', 'desactivado'].includes(status)) {
      throw createHttpError(400, 'status debe ser publicado, borrador o desactivado');
    }

    const data = await updateAdminContentStatus({ contentId, status });

    res.json({
      success: true,
      message: 'Estatus de contenido actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminServicesController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const data = await getAdminServices({
      search: req.query.search?.trim(),
      category: req.query.category?.trim(),
      country: req.query.country?.trim(),
      mode: req.query.mode?.trim(),
      status: req.query.status?.trim(),
      stage: req.query.stage?.trim()
    });

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminServiceDetailController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const serviceId = Number(req.params.serviceId);
    if (Number.isNaN(serviceId) || serviceId <= 0) {
      throw createHttpError(400, 'serviceId invalido');
    }

    const data = await getAdminServiceById(serviceId);
    if (!data) {
      throw createHttpError(404, 'Servicio no encontrado');
    }

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createAdminServiceController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const {
      name,
      category,
      summary,
      problemSolved,
      problems,
      stage,
      stageTags,
      stageApplicability,
      countryCoverage,
      countries,
      mode,
      serviceType,
      audienceText,
      durationText,
      deliverables,
      conditions,
      relatedCategories,
      consultantAssignable,
      price,
      status,
      estimatedDays,
      slug
    } = req.body;

    if (!name || !category || !stage || !countryCoverage || !mode) {
      throw createHttpError(400, 'name, category, stage, countryCoverage y mode son obligatorios');
    }

    const finalSlug = normalizeSlug(slug || name);
    if (!finalSlug) {
      throw createHttpError(400, 'No fue posible generar slug valido para el servicio');
    }

    const data = await createAdminService({
      slug: finalSlug,
      name: String(name).trim(),
      category: String(category).trim(),
      summary: summary ? String(summary).trim() : null,
      problemSolved: problemSolved ? String(problemSolved).trim() : null,
      problems,
      stage: String(stage).trim(),
      stageTags,
      stageApplicability: stageApplicability ? String(stageApplicability).trim() : null,
      countryCoverage: String(countryCoverage).trim(),
      countries,
      mode: String(mode).trim(),
      serviceType: serviceType ? String(serviceType).trim() : null,
      audienceText: audienceText ? String(audienceText).trim() : null,
      durationText: durationText ? String(durationText).trim() : null,
      deliverables: Array.isArray(deliverables)
        ? deliverables
        : String(deliverables || '')
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
      conditions,
      relatedCategories,
      consultantAssignable: consultantAssignable ? String(consultantAssignable).trim() : null,
      price: price ? String(price).trim() : 'a cotizar',
      status: status ? String(status).trim() : 'borrador',
      estimatedDays: Number(estimatedDays || 7)
    });

    res.status(201).json({
      success: true,
      message: 'Servicio creado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminServiceController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const serviceId = Number(req.params.serviceId);
    if (Number.isNaN(serviceId) || serviceId <= 0) {
      throw createHttpError(400, 'serviceId invalido');
    }

    const {
      name,
      category,
      summary,
      problemSolved,
      problems,
      stage,
      stageTags,
      stageApplicability,
      countryCoverage,
      countries,
      mode,
      serviceType,
      audienceText,
      durationText,
      deliverables,
      conditions,
      relatedCategories,
      consultantAssignable,
      price,
      status,
      estimatedDays,
      slug
    } = req.body;

    if (!name || !category || !stage || !countryCoverage || !mode) {
      throw createHttpError(400, 'name, category, stage, countryCoverage y mode son obligatorios');
    }

    const finalSlug = normalizeSlug(slug || name);
    if (!finalSlug) {
      throw createHttpError(400, 'No fue posible generar slug valido para el servicio');
    }

    const data = await updateAdminService({
      serviceId,
      slug: finalSlug,
      name: String(name).trim(),
      category: String(category).trim(),
      summary: summary ? String(summary).trim() : null,
      problemSolved: problemSolved ? String(problemSolved).trim() : null,
      problems,
      stage: String(stage).trim(),
      stageTags,
      stageApplicability: stageApplicability ? String(stageApplicability).trim() : null,
      countryCoverage: String(countryCoverage).trim(),
      countries,
      mode: String(mode).trim(),
      serviceType: serviceType ? String(serviceType).trim() : null,
      audienceText: audienceText ? String(audienceText).trim() : null,
      durationText: durationText ? String(durationText).trim() : null,
      deliverables: Array.isArray(deliverables)
        ? deliverables
        : String(deliverables || '')
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
      conditions,
      relatedCategories,
      consultantAssignable: consultantAssignable ? String(consultantAssignable).trim() : null,
      price: price ? String(price).trim() : 'a cotizar',
      status: status ? String(status).trim() : 'borrador',
      estimatedDays: Number(estimatedDays || 7)
    });

    res.json({
      success: true,
      message: 'Servicio actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminServiceStatusController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const serviceId = Number(req.params.serviceId);
    if (Number.isNaN(serviceId) || serviceId <= 0) {
      throw createHttpError(400, 'serviceId invalido');
    }

    const { status } = req.body;
    if (!status || !['publicado', 'borrador', 'desactivado'].includes(status)) {
      throw createHttpError(400, 'status debe ser publicado, borrador o desactivado');
    }

    const data = await updateAdminServiceStatus({ serviceId, status });

    res.json({
      success: true,
      message: 'Estatus del servicio actualizado correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminServiceRequestsController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const data = await getAdminServiceRequests({
      status: req.query.status?.trim(),
      priority: req.query.priority?.trim(),
      search: req.query.search?.trim()
    });

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getAdminServiceRequestDetailController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const requestId = String(req.params.requestId || '').trim();
    if (!requestId) {
      throw createHttpError(400, 'requestId invalido');
    }

    const data = await getAdminServiceRequestDetail(requestId);
    if (!data) {
      throw createHttpError(404, 'Solicitud no encontrada');
    }

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateAdminServiceRequestController = async (req, res, next) => {
  try {
    ensureAdmin(req);

    const requestId = String(req.params.requestId || '').trim();
    if (!requestId) {
      throw createHttpError(400, 'requestId invalido');
    }

    const { status, priority, nextAction, internalNote } = req.body;
    if (status && !['solicitado', 'en revision', 'asignado', 'en proceso', 'finalizado'].includes(status)) {
      throw createHttpError(400, 'status invalido');
    }

    if (priority && !['baja', 'media', 'alta'].includes(priority)) {
      throw createHttpError(400, 'priority invalida');
    }

    const data = await updateAdminServiceRequest({
      requestId,
      status: status ? String(status).trim() : null,
      priority: priority ? String(priority).trim() : null,
      nextAction: nextAction !== undefined ? String(nextAction) : undefined,
      internalNote: internalNote ? String(internalNote).trim() : null
    });

    if (!data) {
      throw createHttpError(404, 'Solicitud no encontrada');
    }

    res.json({
      success: true,
      message: 'Solicitud actualizada correctamente',
      data
    });
  } catch (error) {
    next(error);
  }
};
