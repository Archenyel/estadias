import { pool } from '../config/db.js';

export const getUserProfileById = async (userId) => {
  const [rows] = await pool.query(
    `SELECT
      u.id,
      u.name,
      u.last_name,
      u.email,
      u.phone,
      u.country,
      bp.business_name,
      bp.sector,
      bp.country AS business_country,
      bp.current_stage,
      bp.description,
      bp.objectives,
      bp.website_social
    FROM users u
    LEFT JOIN business_profiles bp ON bp.user_id = u.id
    WHERE u.id = ?
    LIMIT 1`,
    [userId]
  );

  return rows[0] || null;
};

export const upsertUserProfile = async ({
  userId,
  name,
  lastName,
  email,
  phone,
  userCountry,
  businessName,
  sector,
  businessCountry,
  currentStage,
  description,
  objectives,
  websiteSocial
}) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `UPDATE users
       SET name = ?, last_name = ?, email = ?, phone = ?, country = ?
       WHERE id = ?`,
      [name, lastName || null, email, phone || null, userCountry, userId]
    );

    await connection.query(
      `INSERT INTO business_profiles (
        user_id,
        business_name,
        sector,
        country,
        current_stage,
        description,
        objectives,
        website_social
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        business_name = VALUES(business_name),
        sector = VALUES(sector),
        country = VALUES(country),
        current_stage = VALUES(current_stage),
        description = VALUES(description),
        objectives = VALUES(objectives),
        website_social = VALUES(website_social),
        updated_at = CURRENT_TIMESTAMP`,
      [
        userId,
        businessName || null,
        sector || null,
        businessCountry || null,
        currentStage || null,
        description || null,
        objectives || null,
        websiteSocial || null
      ]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};
