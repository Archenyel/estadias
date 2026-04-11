import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { createHttpError } from '../utils/httpError.js';

export const requireAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createHttpError(401, 'Token de autenticacion requerido');
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      throw createHttpError(401, 'Token de autenticacion requerido');
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    req.auth = {
      userId: decoded.userId,
      role: decoded.role,
      accountStatus: decoded.accountStatus
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(createHttpError(401, 'Token invalido o expirado'));
    }

    next(error);
  }
};
