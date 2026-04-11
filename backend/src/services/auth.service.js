import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';
import { env } from '../config/env.js';
import { createHttpError } from '../utils/httpError.js';

const mapUserResponse = (userRow) => ({
  id: userRow.id,
  name: userRow.name,
  email: userRow.email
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
    'SELECT id, name, email, password FROM users WHERE email = ? LIMIT 1',
    [email]
  );

  if (!rows.length) {
    throw createHttpError(401, 'Credenciales invalidas');
  }

  const user = rows[0];
  const isValidPassword = await validatePassword(password, user.password);

  if (!isValidPassword) {
    throw createHttpError(401, 'Credenciales invalidas');
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email
    },
    env.jwtSecret,
    { expiresIn: '8h' }
  );

  return {
    token,
    user: mapUserResponse(user)
  };
};

export const registerUser = async ({ name, email, password }) => {
  const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);

  if (existingUsers.length) {
    throw createHttpError(409, 'Ya existe un usuario con ese correo');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );

  return {
    id: result.insertId,
    name,
    email
  };
};
