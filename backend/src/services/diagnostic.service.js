import { pool } from '../config/db.js';

export const upsertGeneralDiagnostic = async ({
  userId,
  businessName,
  sector,
  country,
  city,
  teamSize,
  isSelling,
  clientType,
  marketScope,
  websiteOrSocial,
  baseStage
}) => {
  const [result] = await pool.query(
    `INSERT INTO diagnostic_general (
      user_id,
      business_name,
      sector,
      country,
      city,
      team_size,
      is_selling,
      client_type,
      market_scope,
      website_or_social,
      base_stage
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      business_name = VALUES(business_name),
      sector = VALUES(sector),
      country = VALUES(country),
      city = VALUES(city),
      team_size = VALUES(team_size),
      is_selling = VALUES(is_selling),
      client_type = VALUES(client_type),
      market_scope = VALUES(market_scope),
      website_or_social = VALUES(website_or_social),
      base_stage = VALUES(base_stage),
      updated_at = CURRENT_TIMESTAMP`,
    [
      userId,
      businessName,
      sector,
      country,
      city || null,
      teamSize,
      isSelling ? 1 : 0,
      clientType,
      marketScope,
      websiteOrSocial || null,
      baseStage
    ]
  );

  return {
    affectedRows: result.affectedRows
  };
};

export const upsertMaturityDiagnostic = async ({
  userId,
  operationStatus,
  clientValidation,
  formalizationStatus,
  financialStructure,
  needs,
  primaryObjective,
  classification
}) => {
  const [result] = await pool.query(
    `INSERT INTO diagnostic_maturity (
      user_id,
      operation_status,
      client_validation,
      formalization_status,
      financial_structure,
      needs_json,
      primary_objective,
      classification
    ) VALUES (?, ?, ?, ?, ?, CAST(? AS JSON), ?, ?)
    ON DUPLICATE KEY UPDATE
      operation_status = VALUES(operation_status),
      client_validation = VALUES(client_validation),
      formalization_status = VALUES(formalization_status),
      financial_structure = VALUES(financial_structure),
      needs_json = VALUES(needs_json),
      primary_objective = VALUES(primary_objective),
      classification = VALUES(classification),
      updated_at = CURRENT_TIMESTAMP`,
    [
      userId,
      operationStatus,
      clientValidation,
      formalizationStatus,
      financialStructure,
      JSON.stringify(needs),
      primaryObjective,
      classification
    ]
  );

  return {
    affectedRows: result.affectedRows
  };
};

export const getDiagnosticSnapshotByUserId = async (userId) => {
  const [rows] = await pool.query(
    `SELECT
      dg.business_name,
      dg.base_stage,
      dm.operation_status,
      dm.client_validation,
      dm.formalization_status,
      dm.financial_structure,
      dm.needs_json,
      dm.primary_objective,
      dm.classification
    FROM diagnostic_general dg
    INNER JOIN diagnostic_maturity dm ON dm.user_id = dg.user_id
    WHERE dg.user_id = ?
    LIMIT 1`,
    [userId]
  );

  return rows[0] || null;
};
