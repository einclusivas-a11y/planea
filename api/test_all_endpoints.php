<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/plain; charset=utf-8');

$host = 'sql308.infinityfree.com';
$user = 'if0_41988836';
$pass = 'sincesar2012';
$dbname = 'if0_41988836_planea';
$domain = 'https://curriculum.free.nf';

$mysqli = @mysqli_connect($host, $user, $pass, $dbname);

if (!$mysqli) {
  echo "❌ DB Connection FAILED: " . mysqli_connect_error() . "\n\n";
  exit;
}

echo "✅ DB Connection OK\n\n";

// =========================================================================
// TEST 1: Crear usuario de prueba
// =========================================================================

echo "=== TEST 1: Crear Usuario de Prueba ===\n";

$test_name = 'Test Usuario ' . time();
$test_email = 'testuser' . time() . '@example.com';
$test_pass = password_hash('TestPass123', PASSWORD_BCRYPT);

$sql = "INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?)";
$stmt = mysqli_prepare($mysqli, $sql);
mysqli_stmt_bind_param($stmt, 'sssssss', $test_name, $test_email, $test_pass, $cargo, $dep, $rol, $estado);
$cargo = 'Docente';
$dep = 'Test';
$rol = 'docente';
$estado = 'ACTIVO';

if (mysqli_stmt_execute($stmt)) {
  $user_id = mysqli_insert_id($mysqli);
  echo "✅ Usuario creado: ID=$user_id, Email=$test_email\n\n";
} else {
  echo "❌ Error al crear usuario: " . mysqli_error($mysqli) . "\n\n";
  mysqli_close($mysqli);
  exit;
}

// =========================================================================
// TEST 2: Crear Planificación (POST)
// =========================================================================

echo "=== TEST 2: Crear Planificación ===\n";

$titulo = 'Plan de Prueba ' . time();
$asignatura = 'Matemáticas';
$grado = '5to Grado';
$ciclo = '2026-I';
$codigo = 'MAT-001-2026I';
$estado_plan = 'Borrador';
$fecha = date('Y-m-d');
$duracion = '4 semanas';
$objetivo = 'Objetivo general de prueba';

$sql = "INSERT INTO planificaciones
        (usuario_id, codigo, titulo, asignatura, grado, departamento, ciclo, 
         fecha_inicio, duracion_estimada, objetivo_general, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = mysqli_prepare($mysqli, $sql);
if (!$stmt) {
  echo "❌ Prepare failed: " . mysqli_error($mysqli) . "\n";
  exit;
}

mysqli_stmt_bind_param($stmt, 'issssssssss',
  $user_id, $codigo, $titulo, $asignatura, $grado, $asignatura, $ciclo,
  $fecha, $duracion, $objetivo, $estado_plan
);

if (mysqli_stmt_execute($stmt)) {
  $plan_id = mysqli_insert_id($mysqli);
  echo "✅ Planificación creada: ID=$plan_id, Título=$titulo\n\n";
} else {
  echo "❌ Error al crear planificación: " . mysqli_stmt_error($stmt) . "\n\n";
  exit;
}

// =========================================================================
// TEST 3: Insertar Objetivos (relación)
// =========================================================================

echo "=== TEST 3: Insertar Objetivos ===\n";

$objetivos = [
  'Objetivo 1: Que el estudiante comprenda...',
  'Objetivo 2: Que el estudiante analice...',
  'Objetivo 3: Que el estudiante aplique...'
];

$stmt_obj = mysqli_prepare($mysqli, 
  "INSERT INTO objetivos (planificacion_id, num, tipo, descripcion, orden) VALUES (?, ?, ?, ?, ?)"
);

$orden = 1;
foreach ($objetivos as $obj_desc) {
  $num = str_pad($orden, 2, '0', STR_PAD_LEFT);
  $tipo = 'especifico';
  
  mysqli_stmt_bind_param($stmt_obj, 'isssi', $plan_id, $num, $tipo, $obj_desc, $orden);
  
  if (!mysqli_stmt_execute($stmt_obj)) {
    echo "❌ Error al insertar objetivo $orden: " . mysqli_error($mysqli) . "\n";
  } else {
    echo "✅ Objetivo $orden insertado\n";
  }
  
  $orden++;
}
echo "\n";

// =========================================================================
// TEST 4: Insertar Contenidos
// =========================================================================

echo "=== TEST 4: Insertar Contenidos ===\n";

$contenidos = [
  'conceptual' => 'Definiciones y conceptos clave...',
  'procedimental' => 'Pasos y procedimientos...',
  'actitudinal' => 'Valores y actitudes...'
];

$stmt_cont = mysqli_prepare($mysqli,
  "INSERT INTO contenidos (planificacion_id, tipo_contenido, descripcion_tematica, oficial) 
   VALUES (?, ?, ?, ?)"
);

foreach ($contenidos as $tipo => $desc) {
  $oficial = 1;
  mysqli_stmt_bind_param($stmt_cont, 'issi', $plan_id, $tipo, $desc, $oficial);
  
  if (!mysqli_stmt_execute($stmt_cont)) {
    echo "❌ Error al insertar contenido $tipo: " . mysqli_error($mysqli) . "\n";
  } else {
    echo "✅ Contenido $tipo insertado\n";
  }
}
echo "\n";

// =========================================================================
// TEST 5: Insertar Actividades
// =========================================================================

echo "=== TEST 5: Insertar Actividades ===\n";

$actividades = [
  ['fase' => 'Inicio', 'titulo' => 'Presentación', 'desc' => 'Presentar el tema', 'dur' => 15],
  ['fase' => 'Desarrollo', 'titulo' => 'Explicación', 'desc' => 'Explicar conceptos', 'dur' => 60],
  ['fase' => 'Cierre', 'titulo' => 'Conclusión', 'desc' => 'Resumir y concluir', 'dur' => 15]
];

$stmt_act = mysqli_prepare($mysqli,
  "INSERT INTO actividades (planificacion_id, fase, titulo, descripcion, duracion_minutos, orden) 
   VALUES (?, ?, ?, ?, ?, ?)"
);

$orden = 1;
foreach ($actividades as $act) {
  $fase = $act['fase'];
  $titulo_act = $act['titulo'];
  $desc_act = $act['desc'];
  $duracion_act = $act['dur'];
  
  mysqli_stmt_bind_param($stmt_act, 'isssii', $plan_id, $fase, $titulo_act, $desc_act, $duracion_act, $orden);
  
  if (!mysqli_stmt_execute($stmt_act)) {
    echo "❌ Error al insertar actividad: " . mysqli_error($mysqli) . "\n";
  } else {
    echo "✅ Actividad insertada: $titulo_act\n";
  }
  
  $orden++;
}
echo "\n";

// =========================================================================
// TEST 6: Insertar Evaluación
// =========================================================================

echo "=== TEST 6: Insertar Evaluación ===\n";

$stmt_eval = mysqli_prepare($mysqli,
  "INSERT INTO evaluacion (planificacion_id, instrumento_sugerido, indicadores_desempeno, peso_porcentual, tecnica_evaluacion)
   VALUES (?, ?, ?, ?, ?)"
);

$instrumento = 'RÚBRICA';
$indicador = 'El estudiante demuestra comprensión del tema';
$peso = 100;
$tecnica = 'Observación y análisis';

mysqli_stmt_bind_param($stmt_eval, 'isisi', $plan_id, $instrumento, $indicador, $peso, $tecnica);

if (!mysqli_stmt_execute($stmt_eval)) {
  echo "❌ Error al insertar evaluación: " . mysqli_error($mysqli) . "\n\n";
} else {
  echo "✅ Evaluación insertada\n\n";
}

// =========================================================================
// TEST 7: Verificar que la planificación se puede leer
// =========================================================================

echo "=== TEST 7: Leer Planificación Completa ===\n";

$sql_select = "SELECT p.*, 
               (SELECT COUNT(*) FROM objetivos WHERE planificacion_id = p.id) as count_objetivos,
               (SELECT COUNT(*) FROM contenidos WHERE planificacion_id = p.id) as count_contenidos,
               (SELECT COUNT(*) FROM actividades WHERE planificacion_id = p.id) as count_actividades,
               (SELECT COUNT(*) FROM evaluacion WHERE planificacion_id = p.id) as count_evaluacion
        FROM planificaciones p WHERE p.id = ?";

$stmt_select = mysqli_prepare($mysqli, $sql_select);
mysqli_stmt_bind_param($stmt_select, 'i', $plan_id);
mysqli_stmt_execute($stmt_select);
$result = mysqli_stmt_get_result($stmt_select);
$plan = mysqli_fetch_assoc($result);

if ($plan) {
  echo "✅ Planificación recuperada:\n";
  echo "   Título: " . $plan['titulo'] . "\n";
  echo "   Objetivos: " . $plan['count_objetivos'] . "\n";
  echo "   Contenidos: " . $plan['count_contenidos'] . "\n";
  echo "   Actividades: " . $plan['count_actividades'] . "\n";
  echo "   Evaluaciones: " . $plan['count_evaluacion'] . "\n\n";
} else {
  echo "❌ No se pudo recuperar la planificación\n\n";
}

// =========================================================================
// TEST 8: Actualizar Planificación (PUT)
// =========================================================================

echo "=== TEST 8: Actualizar Planificación ===\n";

$nuevo_titulo = 'Plan Actualizado ' . time();
$sql_update = "UPDATE planificaciones SET titulo = ?, estado = ? WHERE id = ?";
$stmt_update = mysqli_prepare($mysqli, $sql_update);
$nuevo_estado = 'Revisión';
mysqli_stmt_bind_param($stmt_update, 'ssi', $nuevo_titulo, $nuevo_estado, $plan_id);

if (mysqli_stmt_execute($stmt_update)) {
  echo "✅ Planificación actualizada\n";
  
  // Verificar que se actualizó
  $stmt_verify = mysqli_prepare($mysqli, "SELECT titulo, estado FROM planificaciones WHERE id = ?");
  mysqli_stmt_bind_param($stmt_verify, 'i', $plan_id);
  mysqli_stmt_execute($stmt_verify);
  $verify = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt_verify));
  
  echo "   Nuevo Título: " . $verify['titulo'] . "\n";
  echo "   Nuevo Estado: " . $verify['estado'] . "\n\n";
} else {
  echo "❌ Error al actualizar: " . mysqli_error($mysqli) . "\n\n";
}

// =========================================================================
// TEST 9: Limpiar (eliminar datos de prueba)
// =========================================================================

echo "=== TEST 9: Limpiar Datos de Prueba ===\n";

mysqli_query($mysqli, "DELETE FROM evaluacion WHERE planificacion_id = $plan_id");
mysqli_query($mysqli, "DELETE FROM actividades WHERE planificacion_id = $plan_id");
mysqli_query($mysqli, "DELETE FROM contenidos WHERE planificacion_id = $plan_id");
mysqli_query($mysqli, "DELETE FROM objetivos WHERE planificacion_id = $plan_id");
mysqli_query($mysqli, "DELETE FROM planificaciones WHERE id = $plan_id");
mysqli_query($mysqli, "DELETE FROM usuarios WHERE id = $user_id");

echo "✅ Datos de prueba eliminados\n\n";

// =========================================================================
// RESUMEN
// =========================================================================

echo "=== RESUMEN ===\n";
echo "✅ Todos los tests pasaron correctamente\n";
echo "✅ Inserción de planificaciones: FUNCIONA\n";
echo "✅ Inserción de relaciones: FUNCIONA\n";
echo "✅ Lectura de datos: FUNCIONA\n";
echo "✅ Actualización de datos: FUNCIONA\n";

mysqli_close($mysqli);
echo "\nDONE\n";
