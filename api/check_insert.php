<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/plain; charset=utf-8');

$host = 'sql308.infinityfree.com';
$user = 'if0_41988836';
$pass = 'sincesar2012';
$dbname = 'if0_41988836_planea';

$mysqli = @mysqli_connect($host, $user, $pass, $dbname);

if (!$mysqli) {
  echo "CONEXION FALLIDA: " . mysqli_connect_error() . "\n";
  exit;
}

echo "=== PASO 1: Verificar tabla usuarios ===\n";
$res = @mysqli_query($mysqli, "SHOW TABLES LIKE 'usuarios'");
if (!$res) {
  echo "Error en SHOW TABLES: " . mysqli_error($mysqli) . "\n";
  exit;
}

if (mysqli_num_rows($res) == 0) {
  echo "TABLA usuarios NO EXISTE\n";
  exit;
}

echo "Tabla usuarios EXISTE\n\n";

echo "=== PASO 2: Estructura de tabla ===\n";
$res = @mysqli_query($mysqli, "DESCRIBE usuarios");
if (!$res) {
  echo "Error en DESCRIBE: " . mysqli_error($mysqli) . "\n";
  exit;
}

while ($row = mysqli_fetch_assoc($res)) {
  echo $row['Field'] . " (" . $row['Type'] . ")\n";
}

echo "\n=== PASO 3: Probar INSERT ===\n";
$test_email = 'test_' . time() . '@test.local';
$test_password = password_hash('testpass123', PASSWORD_BCRYPT);
$test_nombre = 'Usuario Test';

$sql = "INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = mysqli_prepare($mysqli, $sql);

if (!$stmt) {
  echo "Error en PREPARE: " . mysqli_error($mysqli) . "\n";
  exit;
}

$cargo = 'Docente';
$departamento = null;
$rol = 'docente';
$estado = 'ACTIVO';

$bind = mysqli_stmt_bind_param($stmt, 'sssssss',
  $test_nombre,
  $test_email,
  $test_password,
  $cargo,
  $departamento,
  $rol,
  $estado
);

if (!$bind) {
  echo "Error en BIND_PARAM: " . mysqli_stmt_error($stmt) . "\n";
  exit;
}

echo "Intentando insertar: " . $test_nombre . " / " . $test_email . "\n";

$exec = mysqli_stmt_execute($stmt);

if (!$exec) {
  echo "INSERT FALLIDO: " . mysqli_stmt_error($stmt) . "\n";
  exit;
}

echo "INSERT EXITOSO\n";
echo "ID generado: " . mysqli_stmt_insert_id($stmt) . "\n";

mysqli_stmt_close($stmt);

echo "\n=== PASO 4: Verificar usuario insertado ===\n";
$res = @mysqli_query($mysqli, "SELECT id, nombre, email FROM usuarios WHERE email = '" . $test_email . "'");
if ($res && mysqli_num_rows($res) > 0) {
  $row = mysqli_fetch_assoc($res);
  echo "Usuario encontrado: ID=" . $row['id'] . ", Nombre=" . $row['nombre'] . ", Email=" . $row['email'] . "\n";
} else {
  echo "No se encontró usuario después del INSERT\n";
}

mysqli_close($mysqli);
echo "\nDONE\n";
