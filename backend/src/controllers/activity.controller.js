import { createHttpError } from '../utils/httpError.js';
import { registerContentView } from '../services/activity.service.js';

const allowedRoles = new Set(['emprendedor', 'empresa']);

export const registerContentViewController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede registrar actividad de contenido');
    }

    const { contentSlug, lessonId } = req.body;

    if (!contentSlug) {
      throw createHttpError(400, 'contentSlug es obligatorio');
    }

    await registerContentView({
      userId: req.auth.userId,
      contentSlug: String(contentSlug).trim(),
      lessonId: lessonId ? String(lessonId).trim() : null
    });

    res.status(201).json({
      success: true,
      message: 'Actividad de contenido registrada'
    });
  } catch (error) {
    next(error);
  }
};
