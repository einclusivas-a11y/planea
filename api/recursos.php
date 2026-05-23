<?php
/**
 * PLANEA - API de Recursos Pedagógicos
 * GET    /api/recursos.php            → Listar recursos (filtros)
 * POST   /api/recursos.php            → Subir nuevo recurso
 * DELETE /api/recursos.php?id=X       → Eliminar recurso
 * 
 * Nota InfinityFree: Límite de subida = 10 MB por archivo
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();
session_start();

if (empty($_SESSION['user_id'])) {
    jsonResponse(['error' => 'No autorizado'], 401);
}

$userId = (int) $_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'];
$pdo    = getPDO();

// Directorio de subida
define('UPLOAD_DIR', __DIR__ . '/../uploads/recursos/');

// ── GET ────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    $where  = [];
    $params = [];
    
    if (!empty($_GET['categoria'])) {
        $where[]  = 'r.categoria = ?';
        $params[] = $_GET['categoria'];
    }
    if (!empty($_GET['tipo'])) {
        $where[]  = 'r.tipo = ?';
        $params[] = $_GET['tipo'];
    }
    if (!empty($_GET['q'])) {
        $where[]  = '(r.nombre LIKE ? OR r.descripcion LIKE ?)';
        $params[] = '%' . $_GET['q'] . '%';
        $params[] = '%' . $_GET['q'] . '%';
    }
    
    $whereSQL = count($where) ? 'WHERE ' . implode(' AND ', $where) : '';
    $limit    = min((int)($_GET['limit'] ?? 20), 100);
    $offset   = (int)($_GET['offset'] ?? 0);
    
    $stmt = $pdo->prepare("
        SELECT r.*, u.nombre AS subido_por
        FROM recursos r
        JOIN usuarios u ON u.id = r.usuario_id
        $whereSQL
        ORDER BY r.created_at DESC
        LIMIT $limit OFFSET $offset
    ");
    $stmt->execute($params);
    $recursos = $stmt->fetchAll();
    
    jsonResponse(['success' => true, 'data' => $recursos]);
}

// ── POST - Subir archivo ───────────────────────────────────────────────────
if ($method === 'POST') {
    if (empty($_FILES['archivo'])) {
        jsonResponse(['error' => 'No se proporcionó ningún archivo'], 400);
    }
    
    $file     = $_FILES['archivo'];
    $nombre   = strip_tags($_POST['nombre'] ?? pathinfo($file['name'], PATHINFO_FILENAME));
    $categoria = $_POST['categoria'] ?? 'Documentos';
    $descripcion = strip_tags($_POST['descripcion'] ?? '');
    $planId   = !empty($_POST['planificacion_id']) ? (int)$_POST['planificacion_id'] : null;
    
    // Validar tamaño (10 MB máximo)
    if ($file['size'] > 10 * 1024 * 1024) {
        jsonResponse(['error' => 'El archivo supera los 10 MB permitidos'], 400);
    }
    
    // Detectar tipo
    $ext  = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $tiposPermitidos = ['pdf', 'docx', 'pptx', 'zip', 'jpg', 'jpeg', 'png', 'mp4'];
    
    if (!in_array($ext, $tiposPermitidos)) {
        jsonResponse(['error' => "Tipo de archivo no permitido: .$ext"], 400);
    }
    
    // Crear directorio si no existe
    if (!is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0755, true);
    }
    
    // Nombre seguro y único
    $nombreArchivo = uniqid('rec_') . '_' . preg_replace('/[^a-z0-9._-]/i', '_', $file['name']);
    $rutaDestino   = UPLOAD_DIR . $nombreArchivo;
    
    if (!move_uploaded_file($file['tmp_name'], $rutaDestino)) {
        jsonResponse(['error' => 'Error al guardar el archivo'], 500);
    }
    
    // Determinar tipo canónico
    $tipoMap = ['jpg' => 'imagen', 'jpeg' => 'imagen', 'png' => 'imagen', 'mp4' => 'video'];
    $tipo    = $tipoMap[$ext] ?? ($ext === 'docx' ? 'docx' : ($ext === 'pptx' ? 'pptx' : $ext));
    
    $stmt = $pdo->prepare('
        INSERT INTO recursos (usuario_id, planificacion_id, nombre, tipo, descripcion, categoria, ruta_archivo, tamanio_bytes)
        VALUES (?,?,?,?,?,?,?,?)
    ');
    $stmt->execute([
        $userId, $planId, $nombre, $tipo, $descripcion, $categoria,
        'uploads/recursos/' . $nombreArchivo, $file['size']
    ]);
    
    jsonResponse([
        'success' => true,
        'id'      => (int) $pdo->lastInsertId(),
        'ruta'    => 'uploads/recursos/' . $nombreArchivo
    ], 201);
}

// ── DELETE ─────────────────────────────────────────────────────────────────
if ($method === 'DELETE' && isset($_GET['id'])) {
    $id = (int) $_GET['id'];
    
    // Solo el propietario o admin puede eliminar
    $stmt = $pdo->prepare('SELECT usuario_id, ruta_archivo FROM recursos WHERE id = ?');
    $stmt->execute([$id]);
    $rec = $stmt->fetch();
    
    if (!$rec) {
        jsonResponse(['error' => 'Recurso no encontrado'], 404);
    }
    
    if ($rec['usuario_id'] != $userId && !in_array($_SESSION['user_rol'], ['admin', 'director'])) {
        jsonResponse(['error' => 'Sin permisos'], 403);
    }
    
    // Eliminar archivo físico
    $rutaFisica = __DIR__ . '/../' . $rec['ruta_archivo'];
    if (file_exists($rutaFisica)) {
        unlink($rutaFisica);
    }
    
    $pdo->prepare('DELETE FROM recursos WHERE id = ?')->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Método no válido'], 405);
