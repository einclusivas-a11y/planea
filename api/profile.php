<?php
/**
 * PLANEA - API de Perfil de Usuario
 * GET    /api/profile.php           → Obtener perfil del usuario actual
 * PUT    /api/profile.php           → Actualizar perfil del usuario
 */

require_once __DIR__ . '/db.php';

setCORSHeaders();
$auth = checkAuth();
$userId = $auth['user_id'];
$userRol = $auth['user_rol'];
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getPDO();

function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// ── GET ────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    $stmt = $pdo->prepare('
        SELECT id, nombre, email, cargo, departamento, rol, estado, 
               twoFactorEnabled, ciclo_actual, imagen_perfil
        FROM usuarios
        WHERE id = ?
    ');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
        jsonResponse(['error' => 'Usuario no encontrado'], 404);
    }
    
    // Mapear a nombres de frontend
    jsonResponse([
        'success' => true,
        'user' => [
            'id' => (int) $user['id'],
            'name' => $user['nombre'],
            'email' => $user['email'],
            'cargo' => $user['cargo'],
            'departamento' => $user['departamento'],
            'rol' => $user['rol'],
            'estado' => $user['estado'],
            'twoFactorEnabled' => (bool) $user['twoFactorEnabled'],
            'ciclo' => $user['ciclo_actual'] ?? 'N/A',
            'imgUrl' => $user['imagen_perfil'] ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
        ]
    ]);
}

// ── PUT ────────────────────────────────────────────────────────────────────
if ($method === 'PUT') {
    $body = getRequestBody();
    
    // Normalizar campos recibidos
    $nombre = $body['nombre'] ?? $body['name'] ?? null;
    $cargo = $body['cargo'] ?? $body['position'] ?? null;
    $departamento = $body['departamento'] ?? $body['department'] ?? null;
    $ciclo = $body['ciclo'] ?? $body['academicCycle'] ?? null;
    $imagen = $body['imagen_perfil'] ?? $body['imgUrl'] ?? null;
    $twoFA = $body['twoFactorEnabled'] ?? $body['twoFA'] ?? 0;
    
    // Validación básica
    if (!empty($nombre) && strlen($nombre) < 3) {
        jsonResponse(['error' => 'El nombre debe tener al menos 3 caracteres'], 400);
    }
    
    // Construir UPDATE dinámico solo con campos proporcionados
    $updates = [];
    $params = [];
    
    if (!empty($nombre)) {
        $updates[] = 'nombre = ?';
        $params[] = $nombre;
    }
    
    if (!empty($cargo)) {
        $updates[] = 'cargo = ?';
        $params[] = $cargo;
    }
    
    if (!empty($departamento)) {
        $updates[] = 'departamento = ?';
        $params[] = $departamento;
    }
    
    if (!empty($ciclo)) {
        $updates[] = 'ciclo_actual = ?';
        $params[] = $ciclo;
    }
    
    if (!empty($imagen)) {
        // Validar que sea una URL válida
        if (filter_var($imagen, FILTER_VALIDATE_URL) || $imagen === '') {
            $updates[] = 'imagen_perfil = ?';
            $params[] = $imagen ?: null;
        }
    }
    
    if (isset($twoFA)) {
        $updates[] = 'twoFactorEnabled = ?';
        $params[] = (int) $twoFA;
    }
    
    // Si no hay cambios
    if (empty($updates)) {
        jsonResponse(['error' => 'No se proporcionaron campos para actualizar'], 400);
    }
    
    // Agregar user_id al final de params
    $params[] = $userId;
    
    try {
        $updateSQL = 'UPDATE usuarios SET ' . implode(', ', $updates) . ' WHERE id = ?';
        $stmt = $pdo->prepare($updateSQL);
        $stmt->execute($params);
        
        // Obtener datos actualizados
        $stmtGet = $pdo->prepare('
            SELECT id, nombre, email, cargo, departamento, rol, estado, 
                   twoFactorEnabled, ciclo_actual, imagen_perfil
            FROM usuarios
            WHERE id = ?
        ');
        $stmtGet->execute([$userId]);
        $user = $stmtGet->fetch(PDO::FETCH_ASSOC);
        
        jsonResponse([
            'success' => true,
            'message' => 'Perfil actualizado correctamente',
            'user' => [
                'id' => (int) $user['id'],
                'name' => $user['nombre'],
                'email' => $user['email'],
                'cargo' => $user['cargo'],
                'departamento' => $user['departamento'],
                'rol' => $user['rol'],
                'estado' => $user['estado'],
                'twoFactorEnabled' => (bool) $user['twoFactorEnabled'],
                'ciclo' => $user['ciclo_actual'] ?? 'N/A',
                'imgUrl' => $user['imagen_perfil'] ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
            ]
        ]);
    } catch (Exception $e) {
        jsonResponse(['error' => 'Error al actualizar perfil: ' . $e->getMessage()], 500);
    }
}

// ── Método no permitido ────────────────────────────────────────────────────
jsonResponse(['error' => 'Método no válido. Use GET o PUT.'], 405);
