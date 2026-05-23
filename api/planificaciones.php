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
session_start();

// Verificar autenticación
if (empty($_SESSION['user_id'])) {
    jsonResponse(['error' => 'No autorizado'], 401);
}

$userId = (int) $_SESSION['user_id'];
$userRol = $_SESSION['user_rol'] ?? 'docente';
$method  = $_SERVER['REQUEST_METHOD'];
$id      = isset($_GET['id']) ? (int) $_GET['id'] : null;
$pdo     = getPDO();

// ── GET ────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    if ($id) {
        // Obtener planificación completa con sub-relaciones
        $stmt = $pdo->prepare('
            SELECT p.*, u.nombre AS autor_nombre, u.cargo AS autor_cargo
            FROM planificaciones p
            JOIN usuarios u ON u.id = p.usuario_id
            WHERE p.id = ?
        ');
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
               u.nombre AS autor_nombre, u.departamento AS autor_departamento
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
    
    $required = ['titulo', 'asignatura', 'grado', 'ciclo'];
    foreach ($required as $field) {
        if (empty($body[$field])) {
            jsonResponse(['error' => "Campo obligatorio: $field"], 400);
        }
    }
    
    // Generar código único
    $prefix  = strtoupper(substr(preg_replace('/[^A-Z]/i', '', $body['asignatura']), 0, 3));
    $cicloCode = str_replace('-', '', $body['ciclo']);
    $code    = $prefix . '-' . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT) . '-' . $cicloCode;
    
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
        $body['titulo'],
        $body['asignatura'],
        $body['grado'],
        $body['departamento'] ?? null,
        $body['ciclo'],
        $body['fecha_inicio'] ?? null,
        $body['duracion_estimada'] ?? null,
        $body['objetivo_general'] ?? null,
        $body['tipo_contenido'] ?? null,
        $body['instrumento_evaluacion'] ?? 'RÚBRICA',
        $body['indicadores_evaluacion'] ?? null,
        'Borrador'
    ]);
    
    $newId = (int) $pdo->lastInsertId();
    
    jsonResponse(['success' => true, 'id' => $newId, 'codigo' => $code], 201);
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
    
    if (empty($sets)) {
        jsonResponse(['error' => 'No hay campos para actualizar'], 400);
    }
    
    $params[] = $id;
    $pdo->prepare('UPDATE planificaciones SET ' . implode(', ', $sets) . ' WHERE id = ?')
        ->execute($params);
    
    jsonResponse(['success' => true, 'updated' => $id]);
}

// ── DELETE ─────────────────────────────────────────────────────────────────
if ($method === 'DELETE' && $id) {
    // Solo admin o director pueden eliminar
    if (!in_array($userRol, ['admin', 'director'])) {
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
