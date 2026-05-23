-- ============================================================
-- PLANEA - Script SQL Consolidado (V2.4 - Neon Tokyo Edition)
-- Compatible con MySQL 5.7+ / MariaDB (InfinityFree.com)
-- Codificación: utf8mb4 (soporte completo de caracteres especiales)
-- ============================================================

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;

-- Eliminar tablas en orden correcto (respetando claves foráneas)
DROP TABLE IF EXISTS `certificados_cumplimiento`;
DROP TABLE IF EXISTS `historial_escalamientos`;
DROP TABLE IF EXISTS `auditoria_umbrales`;
DROP TABLE IF EXISTS `configuracion_umbrales`;
DROP TABLE IF EXISTS `archivo_historico`;
DROP TABLE IF EXISTS `preferencias_notificaciones`;
DROP TABLE IF EXISTS `notificaciones`;
DROP TABLE IF EXISTS `firmas_digitales`;
DROP TABLE IF EXISTS `historial_versiones`;
DROP TABLE IF EXISTS `comentarios`;
DROP TABLE IF EXISTS `recursos`;
DROP TABLE IF EXISTS `evaluacion`;
DROP TABLE IF EXISTS `actividades`;
DROP TABLE IF EXISTS `contenidos`;
DROP TABLE IF EXISTS `objetivos`;
DROP TABLE IF EXISTS `planificaciones`;
DROP TABLE IF EXISTS `usuarios`;

-- ============================================================
-- TABLA 1: usuarios
-- Núcleo de autenticación y gestión de identidad
-- ============================================================
CREATE TABLE `usuarios` (
  `id`               INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  `nombre`           VARCHAR(150)     NOT NULL,
  `email`            VARCHAR(100)     NOT NULL UNIQUE,
  `password`         VARCHAR(255)     NOT NULL COMMENT 'Hash bcrypt',
  `cargo`            VARCHAR(100)     DEFAULT NULL COMMENT 'Ej: Docente, Coordinador, Director',
  `departamento`     VARCHAR(100)     DEFAULT NULL,
  `rol`              ENUM('docente','coordinador','director','admin') NOT NULL DEFAULT 'docente',
  `avatar_url`       VARCHAR(500)     DEFAULT NULL,
  `ciclo_activo`     VARCHAR(20)      DEFAULT '2026-I',
  `estado`           ENUM('ACTIVO','INACTIVO','SUSPENDIDO') NOT NULL DEFAULT 'ACTIVO',
  `two_factor`       TINYINT(1)       NOT NULL DEFAULT 0,
  `idioma`           ENUM('es','en')  NOT NULL DEFAULT 'es',
  `created_at`       TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`       TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_email` (`email`),
  INDEX `idx_rol`   (`rol`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Tabla de usuarios del sistema PLANEA';


-- ============================================================
-- TABLA 2: planificaciones
-- Cabecera principal de cada planificación académica
-- ============================================================
CREATE TABLE `planificaciones` (
  `id`                  INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `usuario_id`          INT UNSIGNED  NOT NULL,
  `codigo`              VARCHAR(30)   NOT NULL UNIQUE COMMENT 'Código único ej: MAT-001-2026I',
  `titulo`              VARCHAR(255)  NOT NULL,
  `asignatura`          VARCHAR(100)  NOT NULL,
  `grado`               VARCHAR(50)   NOT NULL,
  `departamento`        VARCHAR(100)  DEFAULT NULL,
  `ciclo`               VARCHAR(20)   NOT NULL DEFAULT '2026-I',
  `fecha_inicio`        DATE          DEFAULT NULL,
  `duracion_estimada`   VARCHAR(50)   DEFAULT NULL COMMENT 'Ej: 4 semanas',
  `objetivo_general`    TEXT          DEFAULT NULL,
  `tipo_contenido`      SET('conceptual','procedimental','actitudinal') DEFAULT NULL,
  `descripcion_tematica` LONGTEXT     DEFAULT NULL,
  `instrumento_evaluacion` ENUM('RÚBRICA','ESCALA ESTIMATIVA','LISTA DE COTEJO','PORTFOLIO') DEFAULT 'RÚBRICA',
  `indicadores_evaluacion` TEXT       DEFAULT NULL,
  `progreso`            TINYINT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'Porcentaje 0-100',
  `estado`              ENUM('Borrador','En Revisión','Aprobado','Rechazado','Archivado') NOT NULL DEFAULT 'Borrador',
  `version_actual`      VARCHAR(10)   NOT NULL DEFAULT 'v1.0',
  `created_at`          TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`          TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_plan_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_plan_estado`    (`estado`),
  INDEX `idx_plan_ciclo`     (`ciclo`),
  INDEX `idx_plan_usuario`   (`usuario_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Planificaciones académicas - tabla principal';


-- ============================================================
-- TABLA 3: objetivos
-- Objetivos específicos de cada planificación
-- ============================================================
CREATE TABLE `objetivos` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `num`              VARCHAR(5)    NOT NULL DEFAULT '01' COMMENT 'Número de orden ej: 01, 02',
  `tipo`             ENUM('general','especifico') NOT NULL DEFAULT 'especifico',
  `descripcion`      TEXT          NOT NULL,
  `orden`            TINYINT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_obj_plan` FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  INDEX `idx_obj_plan` (`planificacion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Objetivos de aprendizaje por planificación';


-- ============================================================
-- TABLA 4: contenidos
-- Contenidos y saberes de cada planificación
-- ============================================================
CREATE TABLE `contenidos` (
  `id`                    INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id`      INT UNSIGNED  NOT NULL,
  `tipo_contenido`        SET('conceptual','procedimental','actitudinal') NOT NULL,
  `descripcion_tematica`  LONGTEXT      DEFAULT NULL,
  `eje_bloque`            VARCHAR(200)  DEFAULT NULL,
  `oficial`               TINYINT(1)    NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_cont_plan` FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  INDEX `idx_cont_plan` (`planificacion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Contenidos y saberes asociados a cada plan';


-- ============================================================
-- TABLA 5: actividades
-- Secuencia didáctica: inicio, desarrollo y cierre
-- ============================================================
CREATE TABLE `actividades` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `fase`             ENUM('Inicio','Desarrollo','Cierre') NOT NULL DEFAULT 'Inicio',
  `titulo`           VARCHAR(255)  NOT NULL,
  `descripcion`      TEXT          DEFAULT NULL,
  `duracion_minutos` SMALLINT UNSIGNED DEFAULT 0,
  `recursos_adjuntos` TEXT         DEFAULT NULL COMMENT 'Lista de archivos separados por coma',
  `orden`            TINYINT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_act_plan` FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  INDEX `idx_act_plan` (`planificacion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Secuencia didáctica de actividades por plan';


-- ============================================================
-- TABLA 6: evaluacion
-- Criterios e instrumentos de evaluación
-- ============================================================
CREATE TABLE `evaluacion` (
  `id`                      INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id`        INT UNSIGNED  NOT NULL,
  `instrumento_sugerido`    VARCHAR(100)  DEFAULT NULL,
  `indicadores_desempeno`   TEXT          DEFAULT NULL,
  `peso_porcentual`         TINYINT UNSIGNED DEFAULT 100,
  `tecnica_evaluacion`      VARCHAR(150)  DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_eval_plan` FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  INDEX `idx_eval_plan` (`planificacion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Criterios e instrumentos de evaluación';


-- ============================================================
-- TABLA 7: recursos
-- Biblioteca de archivos adjuntos institucionales
-- ============================================================
CREATE TABLE `recursos` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `usuario_id`       INT UNSIGNED  NOT NULL,
  `planificacion_id` INT UNSIGNED  DEFAULT NULL COMMENT 'NULL si es recurso de biblioteca general',
  `nombre`           VARCHAR(255)  NOT NULL,
  `tipo`             ENUM('pdf','video','docx','pptx','zip','imagen','otro') NOT NULL DEFAULT 'pdf',
  `descripcion`      TEXT          DEFAULT NULL,
  `categoria`        ENUM('Todos','Documentos','Presentaciones','Multimedia','Otros') NOT NULL DEFAULT 'Documentos',
  `ruta_archivo`     VARCHAR(500)  NOT NULL,
  `tamanio_bytes`    INT UNSIGNED  DEFAULT 0,
  `etiquetas`        TEXT          DEFAULT NULL COMMENT 'JSON array de etiquetas',
  `version`          VARCHAR(20)   DEFAULT '1.0',
  `created_at`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_rec_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rec_plan`    FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE SET NULL,
  INDEX `idx_rec_usuario` (`usuario_id`),
  INDEX `idx_rec_tipo`    (`tipo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Biblioteca de recursos pedagógicos y archivos';


-- ============================================================
-- TABLA 8: comentarios
-- Sistema de feedback colaborativo por sección del plan
-- ============================================================
CREATE TABLE `comentarios` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `autor_id`         INT UNSIGNED  NOT NULL,
  `categoria`        ENUM('objetivos','contenidos','actividades','evaluacion','general') NOT NULL DEFAULT 'general',
  `texto`            TEXT          NOT NULL,
  `estado`           ENUM('Pendiente','Resuelto') NOT NULL DEFAULT 'Pendiente',
  `comentario_padre` INT UNSIGNED  DEFAULT NULL COMMENT 'Para hilos de respuesta',
  `created_at`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_com_plan`   FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_com_autor`  FOREIGN KEY (`autor_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_com_padre`  FOREIGN KEY (`comentario_padre`) REFERENCES `comentarios` (`id`) ON DELETE SET NULL,
  INDEX `idx_com_plan`   (`planificacion_id`),
  INDEX `idx_com_estado` (`estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Sistema de comentarios y feedback por plan';


-- ============================================================
-- TABLA 9: historial_versiones
-- Control de versiones de las planificaciones (snapshots JSON)
-- ============================================================
CREATE TABLE `historial_versiones` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `version`          VARCHAR(10)   NOT NULL COMMENT 'Ej: v1.0, v2.3',
  `autor_id`         INT UNSIGNED  NOT NULL,
  `comentario`       TEXT          DEFAULT NULL,
  `snapshot_json`    LONGTEXT      NOT NULL COMMENT 'Snapshot completo del plan en JSON',
  `created_at`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_hv_plan`  FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_hv_autor` FOREIGN KEY (`autor_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_hv_plan` (`planificacion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Historial de versiones con snapshots completos';


-- ============================================================
-- TABLA 10: firmas_digitales
-- Integridad criptográfica y validación de planes
-- ============================================================
CREATE TABLE `firmas_digitales` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `firmante_id`      INT UNSIGNED  NOT NULL,
  `hash_sha256`      VARCHAR(128)  NOT NULL COMMENT 'Hash SHA-256 del contenido del plan',
  `tipo_accion`      ENUM('FIRMA','REVOCACION','VALIDACION') NOT NULL DEFAULT 'FIRMA',
  `estado`           ENUM('Válida','Revocada','Expirada') NOT NULL DEFAULT 'Válida',
  `firma_timestamp`  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ip_origen`        VARCHAR(45)   DEFAULT NULL COMMENT 'IPv4 o IPv6',
  `notas`            TEXT          DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_fd_plan`     FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_fd_firmante` FOREIGN KEY (`firmante_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_fd_plan`    (`planificacion_id`),
  INDEX `idx_fd_estado`  (`estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Firmas digitales y sello de integridad SHA-256';


-- ============================================================
-- TABLA 11: notificaciones
-- Centro de alertas del sistema
-- ============================================================
CREATE TABLE `notificaciones` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `destinatario_id`  INT UNSIGNED  NOT NULL,
  `tipo`             ENUM('observacion','correccion','aprobacion','firma','sistema','migracion') NOT NULL,
  `titulo`           VARCHAR(255)  NOT NULL,
  `mensaje`          TEXT          NOT NULL,
  `enlace`           VARCHAR(500)  DEFAULT NULL COMMENT 'URL interna de navegación directa',
  `plan_id`          INT UNSIGNED  DEFAULT NULL,
  `leida`            TINYINT(1)    NOT NULL DEFAULT 0,
  `created_at`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_not_dest` FOREIGN KEY (`destinatario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_not_plan` FOREIGN KEY (`plan_id`) REFERENCES `planificaciones` (`id`) ON DELETE SET NULL,
  INDEX `idx_not_dest`  (`destinatario_id`),
  INDEX `idx_not_leida` (`leida`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Centro de notificaciones del sistema';


-- ============================================================
-- TABLA 12: preferencias_notificaciones
-- Configuración individual de alertas por usuario
-- ============================================================
CREATE TABLE `preferencias_notificaciones` (
  `id`                      INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `usuario_id`              INT UNSIGNED  NOT NULL UNIQUE,
  `revisiones_academicas`   TINYINT(1)    NOT NULL DEFAULT 1,
  `comentarios_feedback`    TINYINT(1)    NOT NULL DEFAULT 1,
  `alertas_sistema`         TINYINT(1)    NOT NULL DEFAULT 1,
  `alertas_firma`           TINYINT(1)    NOT NULL DEFAULT 1,
  `alertas_migracion`       TINYINT(1)    NOT NULL DEFAULT 1,
  `frecuencia`              ENUM('Inmediato','Resumen Diario','Semanal') NOT NULL DEFAULT 'Inmediato',
  `email_activo`            TINYINT(1)    NOT NULL DEFAULT 1,
  `updated_at`              TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_pn_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Preferencias de notificaciones por usuario';


-- ============================================================
-- TABLA 13: archivo_historico
-- Gestión de ciclos pasados y planes archivados
-- ============================================================
CREATE TABLE `archivo_historico` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id` INT UNSIGNED  NOT NULL,
  `archivado_por`    INT UNSIGNED  NOT NULL,
  `ciclo_origen`     VARCHAR(20)   NOT NULL,
  `motivo`           TEXT          DEFAULT NULL,
  `archivado_en`     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_ah_plan`  FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ah_autor` FOREIGN KEY (`archivado_por`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_ah_ciclo` (`ciclo_origen`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de planes archivados al finalizar cada ciclo';


-- ============================================================
-- TABLA 14: configuracion_umbrales
-- Parámetros de alertas y criticidad del sistema
-- ============================================================
CREATE TABLE `configuracion_umbrales` (
  `id`                    INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `dias_media`            TINYINT UNSIGNED NOT NULL DEFAULT 3,
  `dias_alta`             TINYINT UNSIGNED NOT NULL DEFAULT 7,
  `dias_critica`          TINYINT UNSIGNED NOT NULL DEFAULT 12,
  `auto_notificar`        TINYINT(1)    NOT NULL DEFAULT 1,
  `notificar_rectorado`   TINYINT(1)    NOT NULL DEFAULT 0,
  `reglas_por_depto`      TEXT          DEFAULT NULL COMMENT 'JSON: reglas específicas por departamento',
  `actualizado_por`       INT UNSIGNED  DEFAULT NULL,
  `updated_at`            TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_cu_autor` FOREIGN KEY (`actualizado_por`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Configuración de umbrales de alerta del sistema';


-- ============================================================
-- TABLA 15: historial_escalamientos
-- Registro de intervenciones por retrasos críticos
-- ============================================================
CREATE TABLE `historial_escalamientos` (
  `id`                  INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `planificacion_id`    INT UNSIGNED  DEFAULT NULL,
  `departamento`        VARCHAR(100)  NOT NULL,
  `tema`                VARCHAR(255)  DEFAULT NULL,
  `retraso_dias`        TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `prioridad`           ENUM('MEDIA','ALTA','CRÍTICA') NOT NULL DEFAULT 'ALTA',
  `supervisor_id`       INT UNSIGNED  NOT NULL,
  `estado`              ENUM('PENDIENTE','EN PROCESO','RESUELTO') NOT NULL DEFAULT 'PENDIENTE',
  `observaciones`       TEXT          DEFAULT NULL,
  `resuelto_en`         TIMESTAMP     DEFAULT NULL,
  `created_at`          TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_he_plan` FOREIGN KEY (`planificacion_id`) REFERENCES `planificaciones` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_he_sup`  FOREIGN KEY (`supervisor_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_he_estado`   (`estado`),
  INDEX `idx_he_prioridad`(`prioridad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Historial de escalamientos por retrasos institucionales';


-- ============================================================
-- TABLA 16: auditoria_umbrales
-- Trazabilidad de cambios en configuración de alertas
-- ============================================================
CREATE TABLE `auditoria_umbrales` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `usuario_id`       INT UNSIGNED  NOT NULL,
  `accion`           VARCHAR(100)  NOT NULL COMMENT 'Ej: SENSITIVITY_REDUCED, THRESHOLD_UPDATE',
  `estado_anterior`  TEXT          DEFAULT NULL COMMENT 'JSON del estado previo',
  `estado_nuevo`     TEXT          DEFAULT NULL COMMENT 'JSON del estado nuevo',
  `ip_acceso`        VARCHAR(45)   DEFAULT NULL,
  `severidad`        ENUM('CRITICAL','NORMAL','CREATION') NOT NULL DEFAULT 'NORMAL',
  `created_at`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_au_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_au_severidad` (`severidad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Auditoría de cambios en umbrales y configuración de alertas';


-- ============================================================
-- TABLA 17: certificados_cumplimiento
-- Certificados oficiales emitidos por ciclo académico
-- ============================================================
CREATE TABLE `certificados_cumplimiento` (
  `id`               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `usuario_id`       INT UNSIGNED  NOT NULL,
  `ciclo`            VARCHAR(20)   NOT NULL,
  `departamento`     VARCHAR(100)  DEFAULT NULL,
  `codigo_cert`      VARCHAR(30)   NOT NULL UNIQUE COMMENT 'Token único ej: PLC-2526-X9F2',
  `url_descarga`     VARCHAR(500)  DEFAULT NULL,
  `qr_verificacion`  VARCHAR(500)  DEFAULT NULL COMMENT 'URL o contenido del código QR',
  `emitido_en`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_cc_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  INDEX `idx_cc_ciclo`   (`ciclo`),
  INDEX `idx_cc_usuario` (`usuario_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Certificados de cumplimiento emitidos al cierre del ciclo';


-- ============================================================
-- Reactivar claves foráneas
-- ============================================================
SET foreign_key_checks = 1;


-- ============================================================
-- DATOS INICIALES (Seed Data)
-- Usuario administrador inicial y configuración por defecto
-- ============================================================

-- Usuario de prueba: Dr. Castillo (contraseña: Admin2026!)
-- Hash generado con: password_hash('Admin2026!', PASSWORD_BCRYPT)
INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `cargo`, `departamento`, `rol`, `estado`) VALUES
(1, 'Dr. Gabriel Castillo', 'gabriel.castillo@planea.edu',
 '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uSc/kMCkY',
 'Director de Calidad Académica', 'Dirección General', 'director', 'ACTIVO');

-- Usuario docente de prueba
INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `cargo`, `departamento`, `rol`, `estado`) VALUES
(2, 'Prof. Elena Kairo', 'elena.kairo@planea.edu',
 '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uSc/kMCkY',
 'Docente', 'Ciencias Naturales', 'docente', 'ACTIVO');

-- Configuración inicial de umbrales
INSERT INTO `configuracion_umbrales` (`dias_media`, `dias_alta`, `dias_critica`, `auto_notificar`, `actualizado_por`) VALUES
(3, 7, 12, 1, 1);

-- Preferencias de notificaciones por defecto para usuarios iniciales
INSERT INTO `preferencias_notificaciones` (`usuario_id`, `revisiones_academicas`, `comentarios_feedback`, `alertas_sistema`) VALUES
(1, 1, 1, 1),
(2, 1, 1, 1);

-- Plan de prueba inicial
INSERT INTO `planificaciones` (`usuario_id`, `codigo`, `titulo`, `asignatura`, `grado`, `departamento`, `ciclo`, `estado`, `progreso`) VALUES
(2, 'QUI-001-2026I', 'Estructura Atómica', 'Química Avanzada', '4to Medio', 'Ciencias Naturales', '2026-I', 'Aprobado', 100);
