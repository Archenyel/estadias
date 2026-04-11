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
  category VARCHAR(80) NOT NULL,
  stage VARCHAR(40) NOT NULL,
  duration_minutes INT NOT NULL DEFAULT 30,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  summary TEXT,
  stage VARCHAR(40) NOT NULL,
  estimated_days INT NOT NULL DEFAULT 7,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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

INSERT INTO services (slug, name, summary, stage, estimated_days)
VALUES
  ('diagnostico-inicial', 'Diagnostico inicial', 'Evaluacion de madurez digital y plan de mejora.', 'descubrimiento', 5),
  ('acompanamiento-implementacion', 'Acompanamiento de implementacion', 'Asistencia para ejecutar hoja de ruta digital.', 'adopcion', 14)
ON DUPLICATE KEY UPDATE name = VALUES(name);
