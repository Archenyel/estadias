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
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw createHttpError(400, 'name, email y password son obligatorios');
    }

    const user = await registerUser({ name, email, password });

    res.status(201).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};
