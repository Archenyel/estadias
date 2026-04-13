import dotenv from 'dotenv';

dotenv.config();

const rawClientOrigins = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const clientOrigins = rawClientOrigins
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const env = {
  port: Number(process.env.PORT || 4000),
  clientOrigin: rawClientOrigins,
  clientOrigins,
  allowVercelPreviews: String(process.env.ALLOW_VERCEL_PREVIEWS || 'false').toLowerCase() === 'true',
  dbHost: process.env.DB_HOST || 'localhost',
  dbPort: Number(process.env.DB_PORT || 3306),
  dbUser: process.env.DB_USER || 'root',
  dbPassword: process.env.DB_PASSWORD || '1234',
  dbName: process.env.DB_NAME || 'estadias_db',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret'
};
