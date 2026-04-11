import { pool } from '../config/db.js';

export const getContentCatalog = async () => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      title,
      description,
      category,
      stage,
      duration_minutes AS durationMinutes
    FROM content_items
    ORDER BY id ASC`
  );

  return rows;
};

export const getServiceCatalog = async () => {
  const [rows] = await pool.query(
    `SELECT
      id,
      slug,
      name,
      summary,
      stage,
      estimated_days AS estimatedDays
    FROM services
    ORDER BY id ASC`
  );

  return rows;
};
