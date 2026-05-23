<?php
/**
 * PLANEA - Script de Debug Simple
 * Usa MySQLi en lugar de PDO para máxima compatibilidad
 */

header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 0);

$debug = [];

// Credenciales (hardcodeadas para debug)
$host = 'sql308.infinityfree.com';
$user = 'if0_41988836';
$pass = 'sincesar2012';
$dbname = 'if0_41988836_planea';

$debug['timestamp'] = date('Y-m-d H:i:s');
$debug['php_version'] = phpversion();

// ============================================================
// 1. Intentar conexión con mysqli
// ============================================================

$debug['mysqli_connection'] = 'Testing...';
$mysqli = @mysqli_connect($host, $user, $pass, $dbname);

if (mysqli_connect_errno()) {
    $debug['mysqli_connection'] = 'FAILED';
    $debug['mysqli_error'] = mysqli_connect_error();
    $debug['error_code'] = mysqli_connect_errno();
    
    http_response_code(200);
    echo json_encode($debug, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

$debug['mysqli_connection'] = 'OK';

// ============================================================
// 2. Verificar tabla usuarios
// ============================================================

$debug['usuarios_table'] = 'Checking...';
$result = @mysqli_query($mysqli, "SHOW TABLES LIKE 'usuarios'");

if ($result && mysqli_num_rows($result) > 0) {
    $debug['usuarios_table'] = 'EXISTS';
    
    // Obtener columnas
    $cols_result = @mysqli_query($mysqli, "DESCRIBE usuarios");
    if ($cols_result) {
        $debug['usuarios_columns'] = [];
        while ($row = mysqli_fetch_assoc($cols_result)) {
            $debug['usuarios_columns'][] = [
                'field' => $row['Field'],
                'type'  => $row['Type'],
                'null'  => $row['Null'],
                'key'   => $row['Key']
            ];
        }
    }
} else {
    $debug['usuarios_table'] = 'NOT FOUND';
    http_response_code(200);
    echo json_encode($debug, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

// ============================================================
// 3. Contar usuarios registrados
// ============================================================

$debug['usuarios_count'] = 'Checking...';
$count_result = @mysqli_query($mysqli, "SELECT COUNT(*) as cnt FROM usuarios");

if ($count_result) {
    $row = mysqli_fetch_assoc($count_result);
    $debug['usuarios_count'] = (int)$row['cnt'];
} else {
    $debug['usuarios_count'] = 'ERROR: ' . mysqli_error($mysqli);
}

// ============================================================
// 4. Test de INSERT (con rollback)
// ============================================================

$debug['insert_test'] = 'Testing...';

try {
    mysqli_autocommit($mysqli, false);
    
    $test_email = 'test_' . time() . '@test.local';
    $hashedPwd = password_hash('testpass123', PASSWORD_BCRYPT);
    
    $sql = "INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = mysqli_prepare($mysqli, $sql);
    
    if ($stmt) {
        mysqli_stmt_bind_param($stmt, 'sssssss',
            $nombre,
            $test_email,
            $hashedPwd,
            $cargo,
            $departamento,
            $rol,
            $estado
        );
        
        $nombre      = 'Test User';
        $cargo       = 'Docente';
        $departamento = null;
        $rol         = 'docente';
        $estado      = 'ACTIVO';
        
        if (mysqli_stmt_execute($stmt)) {
            $debug['insert_test'] = 'OK - Insert funciona';
            mysqli_rollback($mysqli);
        } else {
            $debug['insert_test'] = 'FAILED: ' . mysqli_stmt_error($stmt);
            mysqli_rollback($mysqli);
        }
        
        mysqli_stmt_close($stmt);
    } else {
        $debug['insert_test'] = 'PREPARE FAILED: ' . mysqli_error($mysqli);
        mysqli_rollback($mysqli);
    }
    
    mysqli_autocommit($mysqli, true);
} catch (Exception $e) {
    mysqli_rollback($mysqli);
    $debug['insert_test'] = 'ERROR: ' . $e->getMessage();
}

// ============================================================
// 5. Información del servidor
// ============================================================

$debug['server_info'] = [
    'mysql_version'  => mysqli_get_server_info($mysqli),
    'host_info'      => mysqli_get_host_info($mysqli),
    'db_selected'    => $dbname
];

mysqli_close($mysqli);

// ============================================================
// 6. Responder
// ============================================================

http_response_code(200);
echo json_encode($debug, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
