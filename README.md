# Estadias - Frontend + Backend

Proyecto con frontend en React (Vite) y backend en Node.js + Express + MySQL.

## Estructura general

- `src/`: frontend React.
- `backend/`: API REST con Express y MySQL.
- `backend/db/init.sql`: script inicial de base de datos y datos semilla.

## Requisitos

- Node.js 20+
- MySQL 8+

## 1) Configurar base de datos

1. Crear la base y tablas ejecutando:
	- `backend/db/init.sql`
2. Esto crea `estadias_db` con:
	- `users`
	- `content_items`
	- `services`

Usuario semilla para pruebas:

- email: `admin@demo.com`
- password: `admin123`

## 2) Configurar backend

1. Ir a `backend`.
2. Crear archivo `.env` desde `backend/.env.example`.
3. Instalar dependencias:
	- `npm install`
4. Ejecutar backend:
	- `npm run dev`

Backend disponible en:

- `http://localhost:4000`

Endpoints iniciales:

- `GET /health`
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/catalog/contents`
- `GET /api/catalog/services`

## 3) Configurar frontend

1. En la raiz del proyecto, crear `.env` desde `.env.example`.
2. Instalar dependencias (si no estan instaladas):
	- `npm install`
3. Ejecutar frontend:
	- `npm run dev`

Frontend disponible en:

- `http://localhost:5173`

## Variables de entorno

Frontend (`.env` en la raiz):

- `VITE_API_BASE_URL=http://localhost:4000/api`

Backend (`backend/.env`):

- `PORT=4000`
- `CLIENT_ORIGIN=http://localhost:5173`
- `DB_HOST=localhost`
- `DB_PORT=3306`
- `DB_USER=root`
- `DB_PASSWORD=tu_password`
- `DB_NAME=estadias_db`
- `JWT_SECRET=tu_secreto`

## Nota sobre migracion

Actualmente el frontend sigue usando catálogos locales en varias vistas. La autenticacion ya quedó conectada al backend y los endpoints de catalogo quedaron listos para ir migrando pantallas por etapas.
