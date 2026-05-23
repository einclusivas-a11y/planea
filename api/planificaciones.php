<?php
/**
 * PLANEA - API de Planificaciones
 * GET    /api/planificaciones.php          → Listar (con filtros)
 * GET    /api/planificaciones.php?id=X     → Obtener una planificación
 * POST   /api/planificaciones.php          → Crear nueva
 * PUT    /api/planificaciones.php?id=X     → Actualizar
 * DELETE /api/planificaciones.php?id=X     → Eliminar
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();

$pdo = getPDO();

// Intentar obtener autenticación si existe, pero no forzarla.
$auth = checkAuthOptional();
if ($auth) {
    $userId = $auth['user_id'];
    $userRol = $auth['user_rol'];
} else {
    // Intentar localizar un usuario invitado en la BD
    $guestEmail = 'invitado@planea.local';
    $stmt = $pdo->prepare('SELECT id, rol FROM usuarios WHERE email = ? LIMIT 1');
    $stmt->execute([$guestEmail]);
    $guest = $stmt->fetch();
    if ($guest) {
        $userId = (int) $guest['id'];
        $userRol = $guest['rol'];
    } else {
        // Crear usuario invitado por defecto (rol: docente)
        $pwdHash = password_hash('invitado', PASSWORD_BCRYPT);
        $insert = $pdo->prepare('INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado) VALUES (?, ?, ?, ?, ?, ?, ?)');
        $insert->execute(['Usuario Invitado - Copiloto', $guestEmail, $pwdHash, 'Invitado', 'General', 'docente', 'ACTIVO']);
        $userId = (int) $pdo->lastInsertId();
        $userRol = 'docente';
    }
}
$method  = $_SERVER['REQUEST_METHOD'];
$id      = isset($_GET['id']) ? (int) $_GET['id'] : null;

// ── GET ────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    if ($id) {
        // Obtener planificación completa con sub-relaciones
        $stmt = $pdo->prepare("\n            SELECT p.*, u.nombre AS autor_nombre, u.email AS autor_email, u.cargo AS autor_cargo,\n               CASE WHEN u.email = 'invitado@planea.local' THEN 1 ELSE 0 END AS autor_es_invitado\n            FROM planificaciones p\n            JOIN usuarios u ON u.id = p.usuario_id\n            WHERE p.id = ?\n        ");
        $stmt->execute([$id]);
        $plan = $stmt->fetch();
        
        if (!$plan) {
            jsonResponse(['error' => 'Planificación no encontrada'], 404);
        }
        
        // Cargar relaciones
        $plan['objetivos']  = fetchRelated($pdo, 'objetivos', 'planificacion_id', $id);
        $plan['contenidos'] = fetchRelated($pdo, 'contenidos', 'planificacion_id', $id);
        $plan['actividades'] = fetchRelated($pdo, 'actividades', 'planificacion_id', $id, 'ORDER BY fase, orden');
        $plan['evaluacion'] = fetchRelated($pdo, 'evaluacion', 'planificacion_id', $id);
        $plan['comentarios'] = fetchComentarios($pdo, $id);
        
        jsonResponse(['success' => true, 'data' => $plan]);
    }
    
    // Listar planificaciones con filtros opcionales
    $where   = [];
    $params  = [];
    
    // Los docentes solo ven sus propios planes
    if ($userRol === 'docente') {
        $where[] = 'p.usuario_id = ?';
        $params[] = $userId;
    }
    
    // Filtros opcionales desde la query string
    if (!empty($_GET['estado'])) {
        $where[] = 'p.estado = ?';
        $params[] = $_GET['estado'];
    }
    if (!empty($_GET['ciclo'])) {
        $where[] = 'p.ciclo = ?';
        $params[] = $_GET['ciclo'];
    }
    if (!empty($_GET['departamento'])) {
        $where[] = 'p.departamento = ?';
        $params[] = $_GET['departamento'];
    }
    if (!empty($_GET['q'])) {
        $where[] = '(p.titulo LIKE ? OR p.asignatura LIKE ?)';
        $params[] = '%' . $_GET['q'] . '%';
        $params[] = '%' . $_GET['q'] . '%';
    }
    
    $whereSQL = count($where) ? 'WHERE ' . implode(' AND ', $where) : '';
    $limit    = min((int)($_GET['limit'] ?? 20), 100);
    $offset   = (int)($_GET['offset'] ?? 0);
    
    $stmt = $pdo->prepare("
        SELECT p.id, p.codigo, p.titulo, p.asignatura, p.grado, p.ciclo,
               p.estado, p.progreso, p.version_actual, p.created_at, p.updated_at,
               u.nombre AS autor_nombre, u.email AS autor_email, u.departamento AS autor_departamento,
               CASE WHEN u.email = 'invitado@planea.local' THEN 1 ELSE 0 END AS autor_es_invitado
        FROM planificaciones p
        JOIN usuarios u ON u.id = p.usuario_id
        $whereSQL
        ORDER BY p.updated_at DESC
        LIMIT $limit OFFSET $offset
    ");
    $stmt->execute($params);
    $plans = $stmt->fetchAll();
    
    // Contar total para paginación
    $countStmt = $pdo->prepare("SELECT COUNT(*) FROM planificaciones p $whereSQL");
    $countStmt->execute($params);
    $total = (int) $countStmt->fetchColumn();
    
    jsonResponse([
        'success' => true,
        'data'    => $plans,
        'total'   => $total,
        'limit'   => $limit,
        'offset'  => $offset
    ]);
}

// ── POST ───────────────────────────────────────────────────────────────────
if ($method === 'POST') {
    $body = getRequestBody();
    
    // DEBUG: Guardar lo que se recibe
    error_log('DEBUG POST - Body recibido: ' . json_encode($body));
    file_put_contents(__DIR__ . '/../debug_post.log', '[' . date('Y-m-d H:i:s') . '] POST body: ' . json_encode($body) . PHP_EOL, FILE_APPEND);
    
    // Normalizar llaves recibidas del frontend
    $titulo = $body['titulo'] ?? $body['title'] ?? null;
    $asignatura = $body['asignatura'] ?? $body['subject'] ?? $body['departamento'] ?? null;
    $grado = $body['grado'] ?? $body['grade'] ?? $body['level'] ?? null;
    $ciclo = $body['ciclo'] ?? $body['cycle'] ?? '2026-I';
    $departamento = $body['departamento'] ?? $body['subject'] ?? null;
    
    file_put_contents(__DIR__ . '/../debug_post.log', '[' . date('Y-m-d H:i:s') . '] Normalized - titulo: ' . ($titulo ?? 'NULL') . ', asignatura: ' . ($asignatura ?? 'NULL') . ', grado: ' . ($grado ?? 'NULL') . PHP_EOL, FILE_APPEND);
    
    if (empty($titulo) || empty($asignatura) || empty($grado)) {
        jsonResponse(['error' => "Campos obligatorios faltantes: titulo, asignatura, grado"], 400);
    }
    
    // Generar código único
    $prefix  = strtoupper(substr(preg_replace('/[^A-Z]/i', '', $asignatura), 0, 3));
    if (empty($prefix)) {
        $prefix = 'GEN';
    }
    $cicloCode = str_replace('-', '', $ciclo);
    $code    = $prefix . '-' . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT) . '-' . $cicloCode;
    
    // Normalizar tipo_contenido
    $tipoContenidoArray = [];
    if (!empty($body['tipo_contenido'])) {
        if (is_array($body['tipo_contenido'])) {
            if (isset($body['tipo_contenido']['conceptual']) || isset($body['tipo_contenido']['procedimental']) || isset($body['tipo_contenido']['actitudinal'])) {
                if (!empty($body['tipo_contenido']['conceptual'])) $tipoContenidoArray[] = 'conceptual';
                if (!empty($body['tipo_contenido']['procedimental'])) $tipoContenidoArray[] = 'procedimental';
                if (!empty($body['tipo_contenido']['actitudinal'])) $tipoContenidoArray[] = 'actitudinal';
            } else {
                $tipoContenidoArray = $body['tipo_contenido'];
            }
        } else {
            $tipoContenidoArray = explode(',', $body['tipo_contenido']);
        }
    }
    $tipoContenido = !empty($tipoContenidoArray) ? implode(',', array_filter(array_map('trim', $tipoContenidoArray))) : null;

    // Normalizar instrumento_evaluacion
    $instrumento = 'RÚBRICA';
    $frontendInstrumento = $body['instrumento_evaluacion'] ?? $body['selectedInstrument'] ?? null;
    if (!empty($frontendInstrumento)) {
        $val = strtoupper(trim($frontendInstrumento));
        $valNoAccents = strtr($val, ['Á'=>'A','É'=>'E','Í'=>'I','Ó'=>'O','Ú'=>'U']);
        if (in_array($valNoAccents, ['RUBRICA', 'ESCALA ESTIMATIVA', 'LISTA DE COTEJO', 'PORTFOLIO'])) {
            $instrumento = ($valNoAccents === 'RUBRICA') ? 'RÚBRICA' : $valNoAccents;
        }
    }
    
    // Normalizar estado: validar contra estados permitidos en BD
    $estado = 'Borrador';
    $statusValue = $body['estado'] ?? $body['status'] ?? 'Borrador';
    $validStates = ['Borrador', 'En Revisión', 'Aprobado', 'Rechazado', 'Archivado'];
    
    // Normalizar estados del frontend
    if (strtolower($statusValue) === 'publicado') {
        $statusValue = 'Aprobado';
    }
    
    // Validar que sea un estado válido
    if (in_array($statusValue, $validStates)) {
        $estado = $statusValue;
    }

    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare('
            INSERT INTO planificaciones
              (usuario_id, codigo, titulo, asignatura, grado, departamento, ciclo,
               fecha_inicio, duracion_estimada, objetivo_general, tipo_contenido,
               instrumento_evaluacion, indicadores_evaluacion, estado)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ');
        
        $stmt->execute([
            $userId,
            $code,
            $titulo,
            $asignatura,
            $grado,
            $departamento,
            $ciclo,
            $body['fecha_inicio'] ?? $body['date'] ?? $body['fecha'] ?? null,
            $body['duracion_estimada'] ?? $body['duration'] ?? null,
            $body['objetivo_general'] ?? $body['description'] ?? null,
            $tipoContenido,
            $instrumento,
            $body['indicadores_evaluacion'] ?? $body['indicadores'] ?? null,
            $estado
        ]);
        
        $newId = (int) $pdo->lastInsertId();
        
        // 1. Guardar Objetivos
        $objectives = $body['objectives'] ?? $body['objetivos'] ?? null;
        if (!empty($objectives) && is_array($objectives)) {
            $stmtObj = $pdo->prepare('INSERT INTO objetivos (planificacion_id, num, tipo, descripcion, orden) VALUES (?, ?, ?, ?, ?)');
            $orden = 1;
            foreach ($objectives as $objText) {
                if (empty(trim($objText))) continue;
                $num = str_pad($orden, 2, '0', STR_PAD_LEFT);
                $stmtObj->execute([$newId, $num, 'especifico', trim($objText), $orden]);
                $orden++;
            }
        }
        
        // 2. Guardar Contenidos
        if (!empty($body['contents']) && is_array($body['contents'])) {
            $stmtCont = $pdo->prepare('INSERT INTO contenidos (planificacion_id, tipo_contenido, descripcion_tematica, oficial) VALUES (?, ?, ?, ?)');
            foreach (['conceptual', 'procedimental', 'actitudinal'] as $tipoVal) {
                if (!empty($body['contents'][$tipoVal])) {
                    $stmtCont->execute([$newId, $tipoVal, $body['contents'][$tipoVal], 1]);
                }
            }
        }
        
        // 3. Guardar Actividades
        $activities = $body['activities'] ?? $body['actividades'] ?? null;
        if (!empty($activities) && is_array($activities)) {
            $stmtAct = $pdo->prepare('INSERT INTO actividades (planificacion_id, fase, titulo, descripcion, duracion_minutos, orden) VALUES (?, ?, ?, ?, ?, ?)');
            $orden = 1;
            foreach ($activities as $act) {
                $fase = ucfirst(strtolower($act['type'] ?? $act['phase'] ?? 'Inicio'));
                if (!in_array($fase, ['Inicio', 'Desarrollo', 'Cierre'])) {
                    $fase = 'Inicio';
                }
                $actTitulo = $act['title'] ?? 'Actividad';
                $actDesc = $act['description'] ?? null;
                $durStr = $act['duration'] ?? '0';
                $durMin = (int) filter_var($durStr, FILTER_SANITIZE_NUMBER_INT);
                
                $stmtAct->execute([$newId, $fase, $actTitulo, $actDesc, $durMin, $orden]);
                $orden++;
            }
        }
        
        // 4. Guardar Criterios / Evaluación
        $criteriaData = $body['criteria'] ?? $body['evaluacion'] ?? null;
        if (!empty($criteriaData) && is_array($criteriaData)) {
            $stmtEval = $pdo->prepare('INSERT INTO evaluacion (planificacion_id, instrumento_sugerido, indicadores_desempeno, peso_porcentual, tecnica_evaluacion) VALUES (?, ?, ?, ?, ?)');
            foreach ($criteriaData as $crit) {
                $indicator = $crit['indicator'] ?? $crit['indicadores_desempeno'] ?? '';
                $weight = (int) ($crit['weight'] ?? $crit['peso_porcentual'] ?? 100);
                $technique = $crit['technique'] ?? $crit['tecnica_evaluacion'] ?? '';
                $stmtEval->execute([$newId, $instrumento, $indicator, $weight, $technique]);
            }
        }

        $pdo->commit();
        jsonResponse(['success' => true, 'id' => $newId, 'codigo' => $code], 201);
    } catch (Exception $e) {
        $pdo->rollBack();
        jsonResponse(['error' => 'Error al crear la planificación: ' . $e->getMessage()], 500);
    }
}

// ── PUT ────────────────────────────────────────────────────────────────────
if ($method === 'PUT' && $id) {
    $body = getRequestBody();
    
    // Verificar que el plan existe y pertenece al usuario (o es coord/director)
    $stmt = $pdo->prepare('SELECT usuario_id, estado FROM planificaciones WHERE id = ?');
    $stmt->execute([$id]);
    $plan = $stmt->fetch();
    
    if (!$plan) {
        jsonResponse(['error' => 'Planificación no encontrada'], 404);
    }
    
    if ($plan['usuario_id'] != $userId && $userRol === 'docente') {
        jsonResponse(['error' => 'Sin permisos para editar este plan'], 403);
    }
    
    // Normalizar llaves recibidas para PUT
    if (isset($body['title'])) $body['titulo'] = $body['title'];
    if (isset($body['subject'])) {
        $body['asignatura'] = $body['subject'];
        $body['departamento'] = $body['subject'];
    }
    if (isset($body['level'])) $body['grado'] = $body['level'];
    if (isset($body['grade'])) $body['grado'] = $body['grade'];
    if (isset($body['cycle'])) $body['ciclo'] = $body['cycle'];
    if (isset($body['date'])) $body['fecha_inicio'] = $body['date'];
    if (isset($body['fecha'])) $body['fecha_inicio'] = $body['fecha'];
    if (isset($body['duration'])) $body['duracion_estimada'] = $body['duration'];
    if (isset($body['description'])) $body['objetivo_general'] = $body['description'];
    
    // Normalizar status: validar contra estados permitidos en BD
    if (isset($body['status'])) {
        $statusValue = $body['status'];
        $validStates = ['Borrador', 'En Revisión', 'Aprobado', 'Rechazado', 'Archivado'];
        
        // Normalizar estados del frontend
        if (strtolower($statusValue) === 'publicado') {
            $statusValue = 'Aprobado';
        }
        
        // Validar que sea un estado válido
        if (in_array($statusValue, $validStates)) {
            $body['estado'] = $statusValue;
        } else {
            // Si no es válido, mantener el estado actual
            unset($body['status']);
        }
    }
    
    // Normalizar tipo_contenido
    if (isset($body['tipo_contenido'])) {
        $tipoContenidoArray = [];
        if (is_array($body['tipo_contenido'])) {
            if (isset($body['tipo_contenido']['conceptual']) || isset($body['tipo_contenido']['procedimental']) || isset($body['tipo_contenido']['actitudinal'])) {
                if (!empty($body['tipo_contenido']['conceptual'])) $tipoContenidoArray[] = 'conceptual';
                if (!empty($body['tipo_contenido']['procedimental'])) $tipoContenidoArray[] = 'procedimental';
                if (!empty($body['tipo_contenido']['actitudinal'])) $tipoContenidoArray[] = 'actitudinal';
            } else {
                $tipoContenidoArray = $body['tipo_contenido'];
            }
        } else {
            $tipoContenidoArray = explode(',', $body['tipo_contenido']);
        }
        $body['tipo_contenido'] = !empty($tipoContenidoArray) ? implode(',', array_filter(array_map('trim', $tipoContenidoArray))) : null;
    }

    // Normalizar instrumento_evaluacion
    $instrumento = 'RÚBRICA';
    if (isset($body['instrumento_evaluacion']) || isset($body['selectedInstrument'])) {
        $frontendInstrumento = $body['instrumento_evaluacion'] ?? $body['selectedInstrument'] ?? 'RÚBRICA';
        $val = strtoupper(trim($frontendInstrumento));
        $valNoAccents = strtr($val, ['Á'=>'A','É'=>'E','Í'=>'I','Ó'=>'O','Ú'=>'U']);
        if (in_array($valNoAccents, ['RUBRICA', 'ESCALA ESTIMATIVA', 'LISTA DE COTEJO', 'PORTFOLIO'])) {
            $body['instrumento_evaluacion'] = ($valNoAccents === 'RUBRICA') ? 'RÚBRICA' : $valNoAccents;
            $instrumento = $body['instrumento_evaluacion'];
        }
    }

    // Campos permitidos para actualización
    $allowed = ['titulo', 'asignatura', 'grado', 'departamento', 'ciclo',
                'fecha_inicio', 'duracion_estimada', 'objetivo_general',
                'tipo_contenido', 'instrumento_evaluacion', 'indicadores_evaluacion',
                'estado', 'progreso', 'descripcion_tematica'];
    
    $sets   = [];
    $params = [];
    foreach ($allowed as $field) {
        if (array_key_exists($field, $body)) {
            $sets[]   = "$field = ?";
            $params[] = $body[$field];
        }
    }
    
    if (empty($sets) && !isset($body['objectives']) && !isset($body['objetivos']) && !isset($body['contents']) && !isset($body['activities']) && !isset($body['criteria']) && !isset($body['evaluacion'])) {
        jsonResponse(['error' => 'No hay campos para actualizar'], 400);
    }
    
    $pdo->beginTransaction();
    try {
        if (!empty($sets)) {
            $params[] = $id;
            $pdo->prepare('UPDATE planificaciones SET ' . implode(', ', $sets) . ' WHERE id = ?')
                ->execute($params);
        }
        
        // 1. Actualizar Objetivos
        $objectives = $body['objectives'] ?? $body['objetivos'] ?? null;
        if (isset($objectives) && is_array($objectives)) {
            $pdo->prepare('DELETE FROM objetivos WHERE planificacion_id = ?')->execute([$id]);
            $stmtObj = $pdo->prepare('INSERT INTO objetivos (planificacion_id, num, tipo, descripcion, orden) VALUES (?, ?, ?, ?, ?)');
            $orden = 1;
            foreach ($objectives as $objText) {
                if (empty(trim($objText))) continue;
                $num = str_pad($orden, 2, '0', STR_PAD_LEFT);
                $stmtObj->execute([$id, $num, 'especifico', trim($objText), $orden]);
                $orden++;
            }
        }
        
        // 2. Actualizar Contenidos
        if (isset($body['contents']) && is_array($body['contents'])) {
            $pdo->prepare('DELETE FROM contenidos WHERE planificacion_id = ?')->execute([$id]);
            $stmtCont = $pdo->prepare('INSERT INTO contenidos (planificacion_id, tipo_contenido, descripcion_tematica, oficial) VALUES (?, ?, ?, ?)');
            foreach (['conceptual', 'procedimental', 'actitudinal'] as $tipoVal) {
                if (!empty($body['contents'][$tipoVal])) {
                    $stmtCont->execute([$id, $tipoVal, $body['contents'][$tipoVal], 1]);
                }
            }
        }
        
        // 3. Actualizar Actividades
        $activities = $body['activities'] ?? $body['actividades'] ?? null;
        if (isset($activities) && is_array($activities)) {
            $pdo->prepare('DELETE FROM actividades WHERE planificacion_id = ?')->execute([$id]);
            $stmtAct = $pdo->prepare('INSERT INTO actividades (planificacion_id, fase, titulo, descripcion, duracion_minutos, orden) VALUES (?, ?, ?, ?, ?, ?)');
            $orden = 1;
            foreach ($activities as $act) {
                $fase = ucfirst(strtolower($act['type'] ?? $act['phase'] ?? 'Inicio'));
                if (!in_array($fase, ['Inicio', 'Desarrollo', 'Cierre'])) {
                    $fase = 'Inicio';
                }
                $actTitulo = $act['title'] ?? 'Actividad';
                $actDesc = $act['description'] ?? null;
                $durStr = $act['duration'] ?? '0';
                $durMin = (int) filter_var($durStr, FILTER_SANITIZE_NUMBER_INT);
                
                $stmtAct->execute([$id, $fase, $actTitulo, $actDesc, $durMin, $orden]);
                $orden++;
            }
        }
        
        // 4. Actualizar Criterios / Evaluación
        $criteriaData = $body['criteria'] ?? $body['evaluacion'] ?? null;
        if (isset($criteriaData) && is_array($criteriaData)) {
            $pdo->prepare('DELETE FROM evaluacion WHERE planificacion_id = ?')->execute([$id]);
            $stmtEval = $pdo->prepare('INSERT INTO evaluacion (planificacion_id, instrumento_sugerido, indicadores_desempeno, peso_porcentual, tecnica_evaluacion) VALUES (?, ?, ?, ?, ?)');
            foreach ($criteriaData as $crit) {
                $indicator = $crit['indicator'] ?? $crit['indicadores_desempeno'] ?? '';
                $weight = (int) ($crit['weight'] ?? $crit['peso_porcentual'] ?? 100);
                $technique = $crit['technique'] ?? $crit['tecnica_evaluacion'] ?? '';
                $stmtEval->execute([$id, $instrumento, $indicator, $weight, $technique]);
            }
        }
        
        $pdo->commit();
        jsonResponse(['success' => true, 'updated' => $id]);
    } catch (Exception $e) {
        $pdo->rollBack();
        jsonResponse(['error' => 'Error al actualizar la planificación: ' . $e->getMessage()], 500);
    }
}

// ── DELETE ─────────────────────────────────────────────────────────────────
if ($method === 'DELETE' && $id) {
    $stmt = $pdo->prepare('SELECT usuario_id FROM planificaciones WHERE id = ?');
    $stmt->execute([$id]);
    $plan = $stmt->fetch();

    if (!$plan) {
        jsonResponse(['error' => 'Planificación no encontrada'], 404);
    }

    if ($userRol === 'docente') {
        if ($plan['usuario_id'] != $userId) {
            jsonResponse(['error' => 'Sin permisos para eliminar esta planificación'], 403);
        }
    } elseif (!in_array($userRol, ['admin', 'director'])) {
        jsonResponse(['error' => 'Sin permisos para eliminar'], 403);
    }
    
    $pdo->prepare('DELETE FROM planificaciones WHERE id = ?')->execute([$id]);
    jsonResponse(['success' => true, 'deleted' => $id]);
}

jsonResponse(['error' => 'Método no permitido'], 405);

// ── Helpers ────────────────────────────────────────────────────────────────
function fetchRelated(PDO $pdo, string $table, string $fk, int $id, string $order = ''): array {
    $stmt = $pdo->prepare("SELECT * FROM `$table` WHERE `$fk` = ? $order");
    $stmt->execute([$id]);
    return $stmt->fetchAll();
}

function fetchComentarios(PDO $pdo, int $planId): array {
    $stmt = $pdo->prepare('
        SELECT c.*, u.nombre AS autor_nombre, u.rol AS autor_rol
        FROM comentarios c
        JOIN usuarios u ON u.id = c.autor_id
        WHERE c.planificacion_id = ?
        ORDER BY c.created_at ASC
    ');
    $stmt->execute([$planId]);
    return $stmt->fetchAll();
}
