import { loginUser, registerUser } from '../services/auth.service.js';
import { createHttpError } from '../utils/httpError.js';

export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw createHttpError(400, 'Email y password son obligatorios');
    }

    const payload = await loginUser({ email, password });

    res.json({
      success: true,
      ...payload
    });
  } catch (error) {
    next(error);
  }
};

export const registerController = async (req, res, next) => {
  try {
    const { name, email, password, country, userType, termsAccepted } = req.body;

    if (!name || !email || !password || !country || !userType) {
      throw createHttpError(
        400,
        'name, email, password, country y userType son obligatorios'
      );
    }

    const user = await registerUser({
      name,
      email,
      password,
      country,
      userType,
      termsAccepted: Boolean(termsAccepted)
    });

    res.status(201).json({
      success: true,
      message: 'Registro creado exitosamente.',
      user
    });
  } catch (error) {
    next(error);
  }
};
