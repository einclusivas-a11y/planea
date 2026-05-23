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

    // Generar token de sesión simple (para InfinityFree sin JWT library)
    $token = bin2hex(random_bytes(32));
    $expiry = date('Y-m-d H:i:s', strtotime('+24 hours'));
    
    // Guardar token en sesión PHP (alternativa ligera para InfinityFree)
    session_start();
    $_SESSION['user_id']   = $user['id'];
    $_SESSION['user_rol']  = $user['rol'];
    $_SESSION['token']     = $token;
    $_SESSION['expires']   = $expiry;

    // Limpiar datos sensibles
    unset($user['password']);

    jsonResponse([
        'success' => true,
        'token'   => $token,
        'user'    => $user,
        'expires' => $expiry
    ]);
}

// ── POST /api/auth.php?action=logout ───────────────────────────────────────
if ($action === 'logout' && $method === 'POST') {
    session_start();
    session_destroy();
    jsonResponse(['success' => true, 'message' => 'Sesión cerrada']);
}

// ── GET /api/auth.php?action=verify ────────────────────────────────────────
if ($action === 'verify' && $method === 'GET') {
    session_start();
    
    if (empty($_SESSION['user_id'])) {
        jsonResponse(['authenticated' => false], 401);
    }
    
    $pdo = getPDO();
    $stmt = $pdo->prepare(
        'SELECT id, nombre, email, cargo, departamento, rol, avatar_url, ciclo_activo
         FROM usuarios WHERE id = ? AND estado = "ACTIVO" LIMIT 1'
    );
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch();
    
    if (!$user) {
        jsonResponse(['authenticated' => false], 401);
    }
    
    jsonResponse(['authenticated' => true, 'user' => $user]);
}

jsonResponse(['error' => 'Acción no válida'], 400);
