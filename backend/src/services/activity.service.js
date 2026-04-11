import { pool } from '../config/db.js';

export const registerContentView = async ({ userId, contentSlug, lessonId }) => {
  await pool.query(
    `INSERT INTO content_views (user_id, content_slug, lesson_id)
     VALUES (?, ?, ?)`,
    [userId, contentSlug, lessonId || null]
  );

  return { success: true };
};
