import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';
import { env } from '../config/env.js';
import { createHttpError } from '../utils/httpError.js';

const PUBLIC_USER_TYPES = new Set(['emprendedor', 'empresa']);

const mapUserResponse = (userRow) => ({
  id: userRow.id,
  name: userRow.name,
  email: userRow.email,
  country: userRow.country,
  userType: userRow.user_type,
  role: userRow.user_type,
  accountStatus: userRow.account_status
});

const isBcryptHash = (value) => typeof value === 'string' && value.startsWith('$2');

const validatePassword = async (plainPassword, storedPassword) => {
  if (isBcryptHash(storedPassword)) {
    return bcrypt.compare(plainPassword, storedPassword);
  }

  // Compatibilidad temporal: permite contrasenas planas en semilla local.
  return plainPassword === storedPassword;
};

export const loginUser = async ({ email, password }) => {
  const [rows] = await pool.query(
    'SELECT id, name, email, country, user_type, account_status, password FROM users WHERE email = ? LIMIT 1',
    [email]
  );

  if (!rows.length) {
    throw createHttpError(401, 'Credenciales invalidas');
  }

  const user = rows[0];

  if (user.account_status !== 'activo') {
    throw createHttpError(403, 'Tu cuenta no esta activa. Contacta a soporte.');
  }

  const isValidPassword = await validatePassword(password, user.password);

  if (!isValidPassword) {
    throw createHttpError(401, 'Credenciales invalidas');
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.user_type,
      accountStatus: user.account_status
    },
    env.jwtSecret,
    { expiresIn: '8h' }
  );

  return {
    token,
    user: mapUserResponse(user)
  };
};

export const registerUser = async ({ name, email, password, country, userType, termsAccepted }) => {
  const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);

  if (existingUsers.length) {
    throw createHttpError(409, 'Ya existe un usuario con ese correo');
  }

  if (!PUBLIC_USER_TYPES.has(userType)) {
    throw createHttpError(400, 'El tipo de usuario no es valido para registro publico');
  }

  if (!termsAccepted) {
    throw createHttpError(400, 'Debes aceptar terminos y privacidad');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    `INSERT INTO users (name, email, password, country, user_type, terms_accepted, account_status)
     VALUES (?, ?, ?, ?, ?, ?, 'activo')`,
    [name, email, passwordHash, country, userType, termsAccepted ? 1 : 0]
  );

  return {
    id: result.insertId,
    name,
    email,
    country,
    userType
  };
};
