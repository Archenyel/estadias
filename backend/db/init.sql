CREATE DATABASE IF NOT EXISTS estadias_db;
USE estadias_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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

INSERT INTO users (name, email, password)
VALUES ('Admin Demo', 'admin@demo.com', 'admin123')
ON DUPLICATE KEY UPDATE name = VALUES(name);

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
