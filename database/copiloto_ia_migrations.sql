-- ============================================================================
-- COPILOTO IA - MIGRACIONES DE BASE DE DATOS
-- Tablas para soportar:
-- 1. Carga y análisis de documentos bibliográficos
-- 2. Galería de imágenes por clase
-- 3. Generación de adecuaciones curriculares
-- ============================================================================

-- ── Tabla 1: DOCUMENTOS_PLANIFICACION ────────────────────────────────
CREATE TABLE IF NOT EXISTS documentos_planificacion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  planificacion_id INT,
  tipo_documento ENUM('docx', 'pdf', 'imagen', 'url') NOT NULL,
  nombre_original VARCHAR(255) NOT NULL,
  ruta_almacenado VARCHAR(255),
  url_original VARCHAR(500),
  contenido_extraido LONGTEXT COMMENT 'Texto extraído del documento',
  marco_curricular JSON COMMENT 'Marcos extraídos: metas, contenidos, indicadores',
  fecha_carga TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (planificacion_id) REFERENCES planificaciones(id) ON DELETE CASCADE,
  INDEX idx_usuario (usuario_id),
  INDEX idx_planificacion (planificacion_id)
);

-- ── Tabla 2: IMAGENES_CLASES ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS imagenes_clases (
  id INT PRIMARY KEY AUTO_INCREMENT,
  planificacion_id INT NOT NULL,
  actividad_id INT,
  clase_numero INT NOT NULL,
  tipo_imagen ENUM('dibujo', 'foto', 'tabla', 'ejemplo', 'otro') NOT NULL,
  ruta_imagen VARCHAR(255) NOT NULL COMMENT 'Ruta relativa al servidor',
  descripcion TEXT COMMENT 'Descripción de qué muestra la imagen',
  ordenamiento INT DEFAULT 1,
  fecha_carga TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (planificacion_id) REFERENCES planificaciones(id) ON DELETE CASCADE,
  FOREIGN KEY (actividad_id) REFERENCES actividades(id) ON DELETE SET NULL,
  INDEX idx_planificacion (planificacion_id),
  INDEX idx_clase (clase_numero),
  INDEX idx_ordenamiento (ordenamiento)
);

-- ── Tabla 3: ADECUACIONES_CURRICULARES ───────────────────────────────
CREATE TABLE IF NOT EXISTS adecuaciones_curriculares (
  id INT PRIMARY KEY AUTO_INCREMENT,
  planificacion_original_id INT NOT NULL,
  tipo_adaptacion ENUM('estudiantes_especiales', 'bajo_nivel') NOT NULL,
  titulo VARCHAR(255),
  objetivos_adaptados JSON COMMENT 'Array de objetivos adaptados',
  contenidos_adaptados JSON COMMENT 'Obj: {conceptual, procedimental, actitudinal}',
  actividades_adaptadas JSON COMMENT 'Array de actividades adaptadas',
  notas_diferenciacion TEXT COMMENT 'Notas sobre los cambios realizados',
  fecha_generacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  generado_por ENUM('copiloto_ia', 'manual') DEFAULT 'copiloto_ia',
  FOREIGN KEY (planificacion_original_id) REFERENCES planificaciones(id) ON DELETE CASCADE,
  INDEX idx_planificacion (planificacion_original_id),
  INDEX idx_tipo (tipo_adaptacion)
);

-- ============================================================================
-- CONSULTAS ÚTILES PARA VALIDAR
-- ============================================================================

-- Ver documentos de una planificación:
-- SELECT * FROM documentos_planificacion WHERE planificacion_id = X;

-- Ver imágenes de una clase:
-- SELECT * FROM imagenes_clases WHERE planificacion_id = X AND clase_numero = Y;

-- Ver adecuaciones de una planificación:
-- SELECT * FROM adecuaciones_curriculares WHERE planificacion_original_id = X;

-- ============================================================================
-- NOTAS DE IMPLEMENTACIÓN
-- ============================================================================

-- 1. La columna `marco_curricular` en documentos_planificacion almacena JSON:
--    {
--      "metas": [...],
--      "contenidos": [...],
--      "progresiones": [...],
--      "aprendizajes": [...],
--      "indicadores": [...]
--    }

-- 2. Las rutas de imágenes son relativas: /uploads/imagenes/clase_X_img_Y.jpg
--    El servidor debe configurar acceso a carpeta /uploads/

-- 3. Para adecuaciones, el sistema genera versiones adaptadas automáticamente
--    usando Gemini/OpenAI API, luego se guardan en esta tabla para reutilización

-- 4. Todas las tablas tienen ON DELETE CASCADE para limpiar datos
--    cuando se elimina una planificación
