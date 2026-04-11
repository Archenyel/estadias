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
  stage_tags_json JSON NULL,
  resource_url VARCHAR(1200) NULL,
  duration_text VARCHAR(80) NULL,
  format_main VARCHAR(40) NULL,
  materials_json JSON NULL,
  lessons_json JSON NULL,
  display_order INT NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'publicado',
  duration_minutes INT NOT NULL DEFAULT 30,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE content_items ADD COLUMN IF NOT EXISTS resource_type VARCHAR(40) NOT NULL DEFAULT 'curso';
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS resource_url VARCHAR(1200) NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS stage_tags_json JSON NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS duration_text VARCHAR(80) NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS format_main VARCHAR(40) NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS materials_json JSON NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS lessons_json JSON NULL;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS display_order INT NOT NULL DEFAULT 0;
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'publicado';

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  summary TEXT,
  category VARCHAR(80) NOT NULL DEFAULT 'General',
  stage VARCHAR(40) NOT NULL,
  stage_tags_json JSON NULL,
  country_coverage VARCHAR(120) NOT NULL DEFAULT 'Regional',
  countries_json JSON NULL,
  mode VARCHAR(40) NOT NULL DEFAULT 'Virtual',
  price_text VARCHAR(120) NOT NULL DEFAULT 'Cotizacion',
  status VARCHAR(20) NOT NULL DEFAULT 'publicado',
  stage_applicability VARCHAR(255) NULL,
  duration_text VARCHAR(120) NULL,
  deliverables_json JSON NULL,
  problem_solved TEXT NULL,
  problems_json JSON NULL,
  service_type VARCHAR(80) NULL,
  audience_text TEXT NULL,
  conditions_json JSON NULL,
  related_categories_json JSON NULL,
  consultant_assignable VARCHAR(180) NULL,
  estimated_days INT NOT NULL DEFAULT 7,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE services ADD COLUMN IF NOT EXISTS category VARCHAR(80) NOT NULL DEFAULT 'General';
ALTER TABLE services ADD COLUMN IF NOT EXISTS country_coverage VARCHAR(120) NOT NULL DEFAULT 'Regional';
ALTER TABLE services ADD COLUMN IF NOT EXISTS countries_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS mode VARCHAR(40) NOT NULL DEFAULT 'Virtual';
ALTER TABLE services ADD COLUMN IF NOT EXISTS price_text VARCHAR(120) NOT NULL DEFAULT 'Cotizacion';
ALTER TABLE services ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'publicado';
ALTER TABLE services ADD COLUMN IF NOT EXISTS stage_applicability VARCHAR(255) NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS duration_text VARCHAR(120) NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS deliverables_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS problem_solved TEXT NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS problems_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS service_type VARCHAR(80) NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS audience_text TEXT NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS conditions_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS related_categories_json JSON NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS consultant_assignable VARCHAR(180) NULL;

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

INSERT INTO content_items (slug, title, description, resource_type, category, stage, stage_tags_json, duration_text, format_main, materials_json, lessons_json, duration_minutes)
VALUES
  ('curso-ventas-iniciales', 'Curso: Ventas iniciales para emprendedores', 'Estructura tu primer proceso comercial y cierra tus primeras ventas.', 'curso', 'Ventas', 'validacion', CAST('["validacion","comercializacion"]' AS JSON), '2h 30m', 'video', CAST('[{"id":"ventas-guion","nombre":"Guion de ventas inicial.pdf","url":"#"},{"id":"ventas-checklist","nombre":"Checklist de seguimiento.xlsx","url":"#"}]' AS JSON), CAST('[{"id":"v1","titulo":"Fundamentos de venta consultiva","tipo":"video","duracion":"25m","descripcion":"Comprende el proceso de venta consultiva para emprendimientos.","videoUrl":"https://www.youtube.com/embed/dQw4w9WgXcQ"},{"id":"v2","titulo":"Estructura de primer contacto comercial","tipo":"texto","duracion":"15m","descripcion":"Guia practica para estructurar mensajes de acercamiento comercial.","contenidoTexto":"Define tu propuesta en 3 ideas: problema, solucion y resultado esperado."},{"id":"v3","titulo":"Checklist de cierre de venta","tipo":"checklist","duracion":"10m","descripcion":"Lista de verificacion para cerrar acuerdos iniciales.","checklist":["Confirmar necesidad","Validar decisionador","Definir proximo paso"]}]' AS JSON), 35),
  ('plantilla-propuesta-valor', 'Plantilla de propuesta de valor', 'Documento editable para clarificar problema, cliente y promesa de valor.', 'plantilla', 'Innovacion', 'idea', CAST('["idea","validacion"]' AS JSON), '30m', 'pdf', CAST('[{"id":"pv-template","nombre":"Plantilla propuesta valor.pdf","url":"#"}]' AS JSON), CAST('[{"id":"pv1","titulo":"Uso guiado de la plantilla","tipo":"pdf","duracion":"30m","descripcion":"Instrucciones para completar la plantilla paso a paso.","pdfUrl":"#"}]' AS JSON), 30),
  ('guia-formalizacion', 'Guia practica de formalizacion', 'Pasos esenciales para formalizar tu emprendimiento segun contexto local.', 'guia', 'Legal', 'formalizacion', CAST('["formalizacion"]' AS JSON), '1h', 'pdf', CAST('[{"id":"legal-checklist","nombre":"Checklist formalizacion.pdf","url":"#"}]' AS JSON), CAST('[{"id":"g1","titulo":"Ruta legal inicial","tipo":"pdf","duracion":"20m","descripcion":"Resumen de pasos legales y administrativos recomendados.","pdfUrl":"#"},{"id":"g2","titulo":"Checklist de documentos","tipo":"checklist","duracion":"15m","descripcion":"Documentos minimos para iniciar formalizacion.","checklist":["Documento de identidad","Registro tributario","Datos de domicilio fiscal"]}]' AS JSON), 60),
  ('descargable-flujo-caja', 'Plantilla descargable de flujo de caja', 'Formato para proyectar ingresos y egresos mensuales.', 'descargable', 'Finanzas', 'operacion', CAST('["operacion","escalamiento"]' AS JSON), '20m', 'plantilla', CAST('[{"id":"cashflow","nombre":"Flujo de caja mensual.xlsx","url":"#"}]' AS JSON), CAST('[{"id":"f1","titulo":"Como usar la plantilla de flujo de caja","tipo":"texto","duracion":"20m","descripcion":"Instrucciones para proyectar ingresos, egresos y saldo mensual.","contenidoTexto":"Registra ingresos por linea de negocio y egresos fijos/variables para cada mes."}]' AS JSON), 20),
  ('curso-marketing-digital', 'Curso: Marketing digital para crecimiento', 'Aprende a generar demanda con contenido, pauta y optimizacion.', 'curso', 'Marketing', 'comercializacion', CAST('["comercializacion","escalamiento"]' AS JSON), '3h', 'video', CAST('[{"id":"mk-plan","nombre":"Plantilla plan de marketing.docx","url":"#"}]' AS JSON), CAST('[{"id":"m1","titulo":"Canales de captacion digital","tipo":"video","duracion":"35m","descripcion":"Seleccion de canales segun etapa y presupuesto.","videoUrl":"https://www.youtube.com/embed/dQw4w9WgXcQ"},{"id":"m2","titulo":"Embudo de conversion basico","tipo":"texto","duracion":"20m","descripcion":"Diseno de embudo simple para convertir trafico en clientes.","contenidoTexto":"Define objetivo por etapa: atraccion, consideracion y conversion."}]' AS JSON), 180),
  ('guia-exportacion', 'Guia para iniciar exportacion', 'Checklist de preparacion comercial y operativa para nuevos mercados.', 'guia', 'Exportacion', 'internacionalizacion', CAST('["internacionalizacion"]' AS JSON), '1h 15m', 'pdf', CAST('[{"id":"exp-check","nombre":"Checklist readiness internacional.pdf","url":"#"}]' AS JSON), CAST('[{"id":"e1","titulo":"Evaluacion de mercados destino","tipo":"pdf","duracion":"25m","descripcion":"Marco base para evaluar mercados potenciales.","pdfUrl":"#"},{"id":"e2","titulo":"Plan inicial de entrada","tipo":"checklist","duracion":"20m","descripcion":"Secuencia de pasos para definir tu estrategia de entrada.","checklist":["Mercado objetivo priorizado","Canal definido","Requisitos regulatorios revisados"]}]' AS JSON), 75)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  resource_type = VALUES(resource_type),
  category = VALUES(category),
  stage = VALUES(stage),
  stage_tags_json = VALUES(stage_tags_json),
  duration_text = VALUES(duration_text),
  format_main = VALUES(format_main),
  materials_json = VALUES(materials_json),
  lessons_json = VALUES(lessons_json),
  duration_minutes = VALUES(duration_minutes);

INSERT INTO services (slug, name, summary, category, stage, stage_tags_json, country_coverage, countries_json, mode, price_text, status, stage_applicability, duration_text, deliverables_json, problem_solved, problems_json, service_type, audience_text, conditions_json, related_categories_json, consultant_assignable, estimated_days)
VALUES
  ('svc-modelo-negocio', 'Consultoria en modelo de negocio', 'Diagnostico y redisenio del modelo para mejorar sostenibilidad y rentabilidad.', 'Modelo de negocio', 'idea', CAST('["idea","validacion","modeloNegocio"]' AS JSON), 'Regional', CAST('["Regional"]' AS JSON), 'Hibrido', 'Cotizacion', 'publicado', 'idea,validacion,modeloNegocio', '4 semanas', CAST('["Mapa de modelo de negocio", "Plan de validacion", "Ruta de mejora"]' AS JSON), 'Modelo de ingresos poco claro, cliente objetivo difuso y baja conversion inicial.', CAST('["Modelo de ingresos poco claro","Cliente objetivo difuso","Baja conversion inicial"]' AS JSON), 'Consultoria', 'Emprendimientos en fase temprana y MiPyMEs en ajuste de oferta.', CAST('["Sesion inicial de diagnostico obligatoria.","Disponibilidad de 2 horas semanales del equipo emprendedor."]' AS JSON), CAST('["Modelo de negocio","Estrategia comercial"]' AS JSON), 'Especialista en estrategia de negocio', 28),
  ('svc-mentoria-crecimiento', 'Mentoria de crecimiento', 'Acompanamiento para priorizar acciones comerciales y operativas de crecimiento.', 'Mentoria', 'comercializacion', CAST('["comercializacion","operacion","escalamiento"]' AS JSON), 'Regional', CAST('["Regional"]' AS JSON), 'Virtual', '$250 USD / mes', 'publicado', 'comercializacion,operacion,escalamiento', '8 sesiones (2 meses)', CAST('["Plan de crecimiento", "Tablero de indicadores", "Sesion de seguimiento"]' AS JSON), 'Falta de foco estrategico y bajo seguimiento de indicadores.', CAST('["Falta de foco estrategico","Bajo seguimiento de indicadores"]' AS JSON), 'Mentoria', 'Emprendimientos con primeras ventas y empresas en expansion.', CAST('["Compromiso de asistencia a sesiones quincenales.","Compartir metricas comerciales basicas para seguimiento."]' AS JSON), CAST('["Mentoria","Estrategia comercial"]' AS JSON), 'Mentor senior de crecimiento', 56),
  ('svc-formalizacion', 'Ruta de formalizacion empresarial', 'Asesoria para estructura legal, fiscal y administrativa del negocio.', 'Formalizacion', 'formalizacion', CAST('["formalizacion"]' AS JSON), 'Regional', CAST('["Mexico","Colombia","Peru"]' AS JSON), 'Virtual', '$180 USD', 'publicado', 'formalizacion', '3 semanas', CAST('["Checklist legal", "Plan fiscal basico", "Documentos guia"]' AS JSON), 'Desconocimiento legal, riesgo tributario y falta de estructura documental.', CAST('["Desconocimiento legal","Riesgo tributario","Falta de estructura documental"]' AS JSON), 'Asesoria', 'Emprendimientos listos para operar formalmente.', CAST('["Documento de identidad y datos fiscales actualizados.","Definir representante legal del negocio."]' AS JSON), CAST('["Formalizacion","Cumplimiento"]' AS JSON), 'Abogado corporativo / fiscal', 21),
  ('svc-internacionalizacion', 'Estrategia de internacionalizacion', 'Preparacion comercial y operativa para apertura de nuevos mercados.', 'Internacionalizacion', 'escalamiento', CAST('["escalamiento","internacionalizacion"]' AS JSON), 'Regional', CAST('["Regional"]' AS JSON), 'Hibrido', 'Cotizacion', 'publicado', 'escalamiento,internacionalizacion', '6 semanas', CAST('["Analisis de mercado destino", "Plan de entrada", "Checklist regulatorio"]' AS JSON), 'Falta de estrategia de entrada y riesgo regulatorio internacional.', CAST('["Falta de estrategia de entrada","Riesgo regulatorio internacional"]' AS JSON), 'Consultoria', 'Empresas con operaciones estables que buscan expandirse.', CAST('["Negocio con ventas recurrentes comprobables.","Equipo responsable de expansion definido."]' AS JSON), CAST('["Internacionalizacion","Innovacion"]' AS JSON), 'Consultor de comercio exterior', 42)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  summary = VALUES(summary),
  category = VALUES(category),
  stage = VALUES(stage),
  stage_tags_json = VALUES(stage_tags_json),
  country_coverage = VALUES(country_coverage),
  countries_json = VALUES(countries_json),
  mode = VALUES(mode),
  price_text = VALUES(price_text),
  status = VALUES(status),
  stage_applicability = VALUES(stage_applicability),
  duration_text = VALUES(duration_text),
  deliverables_json = VALUES(deliverables_json),
  problem_solved = VALUES(problem_solved),
  problems_json = VALUES(problems_json),
  service_type = VALUES(service_type),
  audience_text = VALUES(audience_text),
  conditions_json = VALUES(conditions_json),
  related_categories_json = VALUES(related_categories_json),
  consultant_assignable = VALUES(consultant_assignable),
  estimated_days = VALUES(estimated_days);
