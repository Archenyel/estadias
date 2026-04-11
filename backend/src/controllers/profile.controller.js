import { createHttpError } from '../utils/httpError.js';
import { getUserProfileById, upsertUserProfile } from '../services/profile.service.js';

const allowedRoles = new Set(['emprendedor', 'empresa']);

const mapProfileResponse = (row) => ({
  user: {
    id: row.id,
    firstName: row.name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    country: row.country
  },
  business: {
    businessName: row.business_name,
    sector: row.sector,
    country: row.business_country || row.country,
    currentStage: row.current_stage,
    description: row.description,
    objectives: row.objectives,
    websiteSocial: row.website_social
  }
});

export const getProfileController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede consultar esta seccion');
    }

    const profile = await getUserProfileById(req.auth.userId);

    if (!profile) {
      throw createHttpError(404, 'Perfil no encontrado');
    }

    res.json({
      success: true,
      data: mapProfileResponse(profile)
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfileController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede actualizar esta seccion');
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      country,
      businessName,
      sector,
      currentStage,
      description,
      objectives,
      websiteSocial
    } = req.body;

    if (!firstName || !email || !country) {
      throw createHttpError(400, 'firstName, email y country son obligatorios');
    }

    await upsertUserProfile({
      userId: req.auth.userId,
      name: firstName,
      lastName,
      email,
      phone,
      userCountry: country,
      businessName,
      sector,
      businessCountry: country,
      currentStage,
      description,
      objectives,
      websiteSocial
    });

    const updatedProfile = await getUserProfileById(req.auth.userId);

    res.json({
      success: true,
      message: 'Perfil actualizado correctamente',
      data: mapProfileResponse(updatedProfile)
    });
  } catch (error) {
    next(error);
  }
};
