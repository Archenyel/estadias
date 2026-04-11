CREATE DATABASE IF NOT EXISTS estadias_db;
USE estadias_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  last_name VARCHAR(120) NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(40) NULL,
  password VARCHAR(255) NOT NULL,
  country VARCHAR(80) NOT NULL DEFAULT 'Mexico',
  user_type VARCHAR(30) NOT NULL DEFAULT 'emprendedor',
  terms_accepted TINYINT(1) NOT NULL DEFAULT 0,
  account_status VARCHAR(20) NOT NULL DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS country VARCHAR(80) NOT NULL DEFAULT 'Mexico';
ALTER TABLE users ADD COLUMN IF NOT EXISTS user_type VARCHAR(30) NOT NULL DEFAULT 'emprendedor';
ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_accepted TINYINT(1) NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS account_status VARCHAR(20) NOT NULL DEFAULT 'activo';
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_name VARCHAR(120) NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(40) NULL;

CREATE TABLE IF NOT EXISTS content_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  resource_type VARCHAR(40) NOT NULL DEFAULT 'curso',
  category VARCHAR(80) NOT NULL,
  stage VARCHAR(40) NOT NULL,
  resource_url VARCHAR(1200) NULL,
  display_order INT NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'publicado',
  duration_minutes INT NOT NULL DEFAULT 30,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE content_items ADD COLUMN IF NOT EXISTS resource_type VARCHAR(40) NOT NULL DEFAULT 'curso';
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS resource_url VARCHAR(1200) NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS display_order INT NOT NULL DEFAULT 0;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'publicado';

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  summary TEXT,
  category VARCHAR(80) NOT NULL DEFAULT 'General',
  stage VARCHAR(40) NOT NULL,
  country_coverage VARCHAR(120) NOT NULL DEFAULT 'Regional',
  mode VARCHAR(40) NOT NULL DEFAULT 'Virtual',
  price_text VARCHAR(120) NOT NULL DEFAULT 'Cotizacion',
  status VARCHAR(20) NOT NULL DEFAULT 'publicado',
  stage_applicability VARCHAR(255) NULL,
  duration_text VARCHAR(120) NULL,
  deliverables_json JSON NULL,
  problem_solved TEXT NULL,
  estimated_days INT NOT NULL DEFAULT 7,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE services ADD COLUMN IF NOT EXISTS category VARCHAR(80) NOT NULL DEFAULT 'General';
ALTER TABLE services ADD COLUMN IF NOT EXISTS country_coverage VARCHAR(120) NOT NULL DEFAULT 'Regional';
ALTER TABLE services ADD COLUMN IF NOT EXISTS mode VARCHAR(40) NOT NULL DEFAULT 'Virtual';
ALTER TABLE services ADD COLUMN IF NOT EXISTS price_text VARCHAR(120) NOT NULL DEFAULT 'Cotizacion';
ALTER TABLE services ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'publicado';
ALTER TABLE services ADD COLUMN IF NOT EXISTS stage_applicability VARCHAR(255) NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS duration_text VARCHAR(120) NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS deliverables_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS problem_solved TEXT NULL;

CREATE TABLE IF NOT EXISTS diagnostic_general (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  business_name VARCHAR(180) NOT NULL,
  sector VARCHAR(120) NOT NULL,
  country VARCHAR(80) NOT NULL,
  city VARCHAR(120) NULL,
  team_size INT NOT NULL,
  is_selling TINYINT(1) NOT NULL,
  client_type VARCHAR(40) NOT NULL,
  market_scope VARCHAR(20) NOT NULL,
  website_or_social VARCHAR(255) NULL,
  base_stage VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_diagnostic_general_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS diagnostic_maturity (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  operation_status VARCHAR(40) NOT NULL,
  client_validation VARCHAR(40) NOT NULL,
  formalization_status VARCHAR(40) NOT NULL,
  financial_structure VARCHAR(40) NOT NULL,
  needs_json JSON NOT NULL,
  primary_objective VARCHAR(180) NOT NULL,
  classification VARCHAR(40) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_diagnostic_maturity_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS business_profiles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  business_name VARCHAR(180) NULL,
  sector VARCHAR(120) NULL,
  country VARCHAR(80) NULL,
  current_stage VARCHAR(40) NULL,
  description TEXT NULL,
  objectives TEXT NULL,
  website_social VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_business_profile_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS service_requests (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  public_id VARCHAR(24) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  service_id VARCHAR(120) NOT NULL,
  service_name VARCHAR(200) NOT NULL,
  objective TEXT NOT NULL,
  need_description TEXT NOT NULL,
  desired_mode VARCHAR(40) NOT NULL,
  additional_comments TEXT NULL,
  contact_name VARCHAR(160) NOT NULL,
  contact_email VARCHAR(180) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'solicitado',
  priority VARCHAR(20) NOT NULL DEFAULT 'media',
  assigned_consultant VARCHAR(160) NULL,
  next_action TEXT NOT NULL,
  internal_notes_json JSON NULL,
  key_notes_json JSON NOT NULL,
  important_dates_json JSON NOT NULL,
  deliverables_json JSON NOT NULL,
  sessions_json JSON NOT NULL,
  history_json JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_service_requests_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS priority VARCHAR(20) NOT NULL DEFAULT 'media';
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS internal_notes_json JSON NULL;

CREATE TABLE IF NOT EXISTS evidence_records (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  public_id VARCHAR(30) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  drive_url VARCHAR(1200) NOT NULL,
  document_type VARCHAR(80) NOT NULL,
  stage_id VARCHAR(80) NULL,
  stage_name VARCHAR(180) NULL,
  task_id VARCHAR(80) NULL,
  task_name VARCHAR(255) NULL,
  note_text TEXT NULL,
  milestone_label VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_evidence_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

ALTER TABLE evidence_records ADD COLUMN IF NOT EXISTS note_text TEXT NULL;

CREATE TABLE IF NOT EXISTS content_views (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content_slug VARCHAR(160) NOT NULL,
  lesson_id VARCHAR(120) NULL,
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_content_views_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

INSERT INTO users (name, email, password, country, user_type, terms_accepted, account_status)
VALUES ('Admin Demo', 'admin@demo.com', 'admin123', 'Mexico', 'emprendedor', 1, 'activo')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  country = VALUES(country),
  user_type = VALUES(user_type),
  terms_accepted = VALUES(terms_accepted),
  account_status = VALUES(account_status);

INSERT INTO content_items (slug, title, description, category, stage, duration_minutes)
VALUES
  ('fundamentos-digitales', 'Fundamentos digitales', 'Introduccion al uso estrategico de herramientas digitales.', 'Introduccion', 'descubrimiento', 35),
  ('presencia-en-linea', 'Presencia en linea', 'Buenas practicas para construir una presencia online confiable.', 'Marketing', 'adopcion', 40)
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO services (slug, name, summary, category, stage, country_coverage, mode, price_text, status, stage_applicability, duration_text, deliverables_json, problem_solved, estimated_days)
VALUES
  ('diagnostico-inicial', 'Diagnostico inicial', 'Evaluacion de madurez digital y plan de mejora.', 'Diagnostico', 'descubrimiento', 'Regional', 'Virtual', 'a cotizar', 'publicado', 'descubrimiento,validacion', '1 semana', CAST('["Reporte de madurez", "Plan de accion"]' AS JSON), 'Falta de claridad sobre nivel actual de madurez.', 5),
  ('acompanamiento-implementacion', 'Acompanamiento de implementacion', 'Asistencia para ejecutar hoja de ruta digital.', 'Implementacion', 'adopcion', 'Regional', 'Hibrido', 'a cotizar', 'publicado', 'adopcion,operacion', '2 semanas', CAST('["Checklist de implementacion", "Sesion de seguimiento"]' AS JSON), 'Baja velocidad de ejecucion de iniciativas.', 14)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  summary = VALUES(summary),
  category = VALUES(category),
  stage = VALUES(stage),
  country_coverage = VALUES(country_coverage),
  mode = VALUES(mode),
  price_text = VALUES(price_text),
  status = VALUES(status),
  stage_applicability = VALUES(stage_applicability),
  duration_text = VALUES(duration_text),
  deliverables_json = VALUES(deliverables_json),
  problem_solved = VALUES(problem_solved),
  estimated_days = VALUES(estimated_days);
