<?php
/**
 * PLANEA - Configuración de Base de Datos
 * Compatible con MySQL/MariaDB en InfinityFree.com
 * 
 * IMPORTANTE: Reemplaza los valores antes de subir al servidor.
 * NO subas este archivo a repositorios públicos.
 */

define('DB_HOST',     'sql308.infinityfree.com'); // Cambia por tu host de InfinityFree
define('DB_NAME',     'if0_41988836_planea');       // Cambia por tu base de datos
define('DB_USER',     'if0_41988836');              // Cambia por tu usuario
define('DB_PASS',     'sincesar2012');         // Cambia por tu contraseña
define('DB_CHARSET',  'utf8mb4');

// Clave secreta para tokens JWT
define('JWT_SECRET',  'K9v#P2zL7wR5qXmN4jB8sV1fT6yG3cQ9nK2dZ7xH5jL4p');

// URL base del sistema (sin barra final)
define('BASE_URL', 'http://localhost:3000');

// Zona horaria
date_default_timezone_set('America/Argentina/Buenos_Aires'); // Ajusta según tu país

/**
 * Crea un usuario invitado en la base de datos si no existe.
 */
function ensureGuestUser(PDO $pdo): void {
    $guestEmail = 'invitado@planea.local';

    try {
        $stmt = $pdo->prepare('SELECT id FROM usuarios WHERE email = ? LIMIT 1');
        $stmt->execute([$guestEmail]);
        if ($stmt->fetch()) {
            return;
        }

        $passwordHash = password_hash('invitado', PASSWORD_BCRYPT);
        $insert = $pdo->prepare('INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado) VALUES (?, ?, ?, ?, ?, ?, ?)');
        $insert->execute([
            'Usuario Invitado - Copiloto',
            $guestEmail,
            $passwordHash,
            'Invitado',
            'General',
            'docente',
            'ACTIVO'
        ]);
    } catch (PDOException $e) {
        // Si la tabla aún no existe o hay un problema, no bloquear el arranque completo.
    }
}

/**
 * Obtener conexión PDO con atributos de seguridad
 */
function getPDO(): PDO {
    static $pdo = null;
    
    if ($pdo === null) {
        $dsn = sprintf(
            'mysql:host=%s;dbname=%s;charset=%s',
            DB_HOST, DB_NAME, DB_CHARSET
        );
        
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::MYSQL_ATTR_FOUND_ROWS   => true,
            ]);
            ensureGuestUser($pdo);
        } catch (PDOException $e) {
            http_response_code(500);
            header('Content-Type: application/json');
            echo json_encode([
                'error' => 'Error de conexión a la base de datos',
                'code'  => 'DB_CONNECTION_FAILED'
            ]);
            exit;
        }
    }
    
    return $pdo;
}

/**
 * Enviar respuesta JSON estandarizada
 */
function jsonResponse(array $data, int $statusCode = 200): void {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Headers CORS para comunicación con el frontend
 */
function setCORSHeaders(): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed_origins = [
        BASE_URL,
        'https://curriculum.free.nf',
        'http://curriculum.free.nf',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'http://localhost',
        'http://127.0.0.1'
    ];
    
    // Permitir el origin si está en la lista o si contiene "localhost" o "127.0.0.1"
    $is_allowed = false;
    if (!empty($origin)) {
        if (in_array($origin, $allowed_origins)) {
            $is_allowed = true;
        } elseif (strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
            $is_allowed = true;
        }
    }
    
    if ($is_allowed && !empty($origin)) {
        header('Access-Control-Allow-Origin: ' . $origin);
    } else {
        header('Access-Control-Allow-Origin: ' . BASE_URL);
    }
    
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Max-Age: 86400');
    
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}

/**
 * Obtener el body JSON de la petición
 */
function getRequestBody(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

/**
 * Generar un token firmado para evitar problemas de sesión en InfinityFree
 */
function generateToken(int $userId, string $rol): string {
    $payload = json_encode([
        'user_id' => $userId,
        'rol'     => $rol,
        'exp'     => time() + 86400 // Expira en 24 horas
    ]);
    $base64Payload = base64_encode($payload);
    $signature = hash_hmac('sha256', $base64Payload, JWT_SECRET);
    return $base64Payload . '.' . $signature;
}

/**
 * Verificar un token firmado
 */
function verifyToken(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 2) {
        return null;
    }
    list($base64Payload, $signature) = $parts;
    $expectedSignature = hash_hmac('sha256', $base64Payload, JWT_SECRET);
    if (!hash_equals($expectedSignature, $signature)) {
        return null;
    }
    $payload = json_decode(base64_decode($base64Payload), true);
    if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
        return null;
    }
    return $payload;
}

/**
 * Obtener el token Bearer de las cabeceras HTTP
 */
function getBearerToken(): ?string {
    $headers = null;
    if (function_exists('getallheaders')) {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            return $matches[1];
        }
    }
    if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        if (preg_match('/Bearer\s+(.*)$/i', $_SERVER['HTTP_AUTHORIZATION'], $matches)) {
            return $matches[1];
        }
    }
    if (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        if (preg_match('/Bearer\s+(.*)$/i', $_SERVER['REDIRECT_HTTP_AUTHORIZATION'], $matches)) {
            return $matches[1];
        }
    }
    return null;
}

/**
 * Verificar autenticación robusta mediante sesión o token Authorization
 */
function checkAuth(): array {
    // 1. Verificar por sesión PHP
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    
    if (!empty($_SESSION['user_id'])) {
        $userId = (int) $_SESSION['user_id'];
        $userRol = $_SESSION['user_rol'] ?? 'docente';
        session_write_close(); // Cerrar escritura de sesión inmediatamente para evitar bloqueos
        return [
            'user_id'  => $userId,
            'user_rol' => $userRol
        ];
    }
    
    // 2. Verificar por Bearer Token en cabeceras
    $token = getBearerToken();
    if ($token) {
        $payload = verifyToken($token);
        if ($payload) {
            return [
                'user_id'  => (int) $payload['user_id'],
                'user_rol' => $payload['rol']
            ];
        }
    }
    
    // 3. Verificar por parámetro de URL (fallback)
    if (!empty($_GET['token'])) {
        $payload = verifyToken($_GET['token']);
        if ($payload) {
            return [
                'user_id'  => (int) $payload['user_id'],
                'user_rol' => $payload['rol']
            ];
        }
    }

    http_response_code(401);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'No autorizado', 'code' => 'UNAUTHORIZED'], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Verificar autenticación sin forzar salida en caso de no autorizado.
 * Devuelve null si no hay autenticación válida.
 */
function checkAuthOptional(): ?array {
    // 1. Verificar por sesión PHP
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }

    if (!empty($_SESSION['user_id'])) {
        $userId = (int) $_SESSION['user_id'];
        $userRol = $_SESSION['user_rol'] ?? 'docente';
        session_write_close();
        return [
            'user_id'  => $userId,
            'user_rol' => $userRol
        ];
    }

    // 2. Verificar por Bearer Token en cabeceras
    $token = getBearerToken();
    if ($token) {
        $payload = verifyToken($token);
        if ($payload) {
            return [
                'user_id'  => (int) $payload['user_id'],
                'user_rol' => $payload['rol']
            ];
        }
    }

    // 3. Verificar por parámetro de URL (fallback)
    if (!empty($_GET['token'])) {
        $payload = verifyToken($_GET['token']);
        if ($payload) {
            return [
                'user_id'  => (int) $payload['user_id'],
                'user_rol' => $payload['rol']
            ];
        }
    }

    return null;
}

