<?php
/**
 * PLANEA - Autenticación de Usuarios
 * Endpoints: POST /api/auth.php (login | logout | verify)
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();

$action = $_GET['action'] ?? 'login';
$method = $_SERVER['REQUEST_METHOD'];

// ── POST /api/auth.php?action=login ────────────────────────────────────────
if ($action === 'login' && $method === 'POST') {
    $body = getRequestBody();
    $email    = trim($body['email'] ?? '');
    $password = trim($body['password'] ?? '');

    if (empty($email) || empty($password)) {
        jsonResponse(['error' => 'Email y contraseña son obligatorios'], 400);
    }

    $pdo = getPDO();
    $stmt = $pdo->prepare(
        'SELECT id, nombre, email, password, cargo, departamento, rol, avatar_url, ciclo_activo, estado
         FROM usuarios WHERE email = ? AND estado = "ACTIVO" LIMIT 1'
    );
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password'])) {
        jsonResponse(['error' => 'Credenciales inválidas'], 401);
    }

    // Generar token firmado (para InfinityFree)
    $token = generateToken((int)$user['id'], $user['rol']);
    $expiry = date('Y-m-d H:i:s', strtotime('+24 hours'));
    
    // Guardar también en la sesión por compatibilidad
    session_start();
    $_SESSION['user_id']   = $user['id'];
    $_SESSION['user_rol']  = $user['rol'];
    $_SESSION['token']     = $token;
    $_SESSION['expires']   = $expiry;
    session_write_close(); // Guardar y liberar lock de sesión de inmediato

    // Limpiar datos sensibles
    unset($user['password']);

    jsonResponse([
        'success' => true,
        'token'   => $token,
        'user'    => $user,
        'expires' => $expiry
    ]);
}

// ── POST /api/auth.php?action=register ───────────────────────────────────
if ($action === 'register' && $method === 'POST') {
    $body = getRequestBody();
    $nombre   = trim($body['name'] ?? '');
    $email    = trim($body['email'] ?? '');
    $password = trim($body['password'] ?? '');

    if (empty($nombre) || empty($email) || empty($password)) {
        jsonResponse(['error' => 'Nombre, email y contraseña son obligatorios'], 400);
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(['error' => 'El email ingresado no es válido'], 400);
    }

    if (strlen($password) < 8) {
        jsonResponse(['error' => 'La contraseña debe tener al menos 8 caracteres'], 400);
    }

    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
    $pdo = getPDO();

    try {
        $stmt = $pdo->prepare(
            'INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado)
             VALUES (?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $nombre,
            $email,
            $hashedPassword,
            'Docente',
            null,
            'docente',
            'ACTIVO'
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'Usuario docente registrado con éxito. Ahora puedes iniciar sesión.'
        ]);
    } catch (PDOException $e) {
        // Log detallado para debugging
        error_log("Registration error: " . $e->getMessage());
        error_log("Error info: " . json_encode($e->errorInfo));
        
        if (isset($e->errorInfo[1]) && $e->errorInfo[1] === 1062) {
            jsonResponse(['error' => 'El email ya está registrado'], 409);
        }
        
        // Devolver más información si está en modo desarrollo
        $debug_msg = (defined('DEBUG_MODE') && DEBUG_MODE) 
            ? 'Error: ' . $e->errorInfo[2] ?? 'Error desconocido'
            : 'Error interno al crear el usuario';
        
        jsonResponse(['error' => $debug_msg], 500);
    }
}

// ── POST /api/auth.php?action=logout ───────────────────────────────────────
if ($action === 'logout' && $method === 'POST') {
    session_start();
    session_destroy();
    jsonResponse(['success' => true, 'message' => 'Sesión cerrada']);
}

// ── GET /api/auth.php?action=verify ────────────────────────────────────────
if ($action === 'verify' && $method === 'GET') {
    $auth = checkAuth(); // Valida sesión o token Bearer
    
    $pdo = getPDO();
    $stmt = $pdo->prepare(
        'SELECT id, nombre, email, cargo, departamento, rol, avatar_url, ciclo_activo
         FROM usuarios WHERE id = ? AND estado = "ACTIVO" LIMIT 1'
    );
    $stmt->execute([$auth['user_id']]);
    $user = $stmt->fetch();
    
    if (!$user) {
        jsonResponse(['authenticated' => false], 401);
    }
    
    jsonResponse(['authenticated' => true, 'user' => $user]);
}

jsonResponse(['error' => 'Acción no válida'], 400);
