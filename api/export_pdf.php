<?php
/**
 * PLANEA - Exportar planificación a PDF
 * GET /api/export_pdf.php?plan_id=X
 * 
 * Usa HTML2Canvas + window.print() en el frontend como alternativa ligera.
 * Este endpoint genera HTML formateado listo para impresión/PDF del lado del servidor.
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();
// Verificar autenticación robusta mediante sesión o token Bearer o parámetro GET ?token=
$auth = checkAuth();
$userId = $auth['user_id'];

$planId = isset($_GET['plan_id']) ? (int) $_GET['plan_id'] : 0;

if (!$planId) {
    jsonResponse(['error' => 'plan_id requerido'], 400);
}

$pdo = getPDO();

// Cargar plan completo
$stmt = $pdo->prepare('
    SELECT p.*, u.nombre AS autor_nombre, u.cargo AS autor_cargo, u.email AS autor_email
    FROM planificaciones p
    JOIN usuarios u ON u.id = p.usuario_id
    WHERE p.id = ?
');
$stmt->execute([$planId]);
$plan = $stmt->fetch();

if (!$plan) {
    jsonResponse(['error' => 'Plan no encontrado'], 404);
}

// Cargar relaciones
$plan['objetivos']   = fetchAll($pdo, 'SELECT * FROM objetivos WHERE planificacion_id = ? ORDER BY orden', [$planId]);
$plan['contenidos']  = fetchAll($pdo, 'SELECT * FROM contenidos WHERE planificacion_id = ?', [$planId]);
$plan['actividades'] = fetchAll($pdo, 'SELECT * FROM actividades WHERE planificacion_id = ? ORDER BY fase, orden', [$planId]);
$plan['evaluacion']  = fetchAll($pdo, 'SELECT * FROM evaluacion WHERE planificacion_id = ?', [$planId]);

// ── Retornar JSON con todos los datos para que el frontend renderice el PDF ──
if (($_GET['format'] ?? 'json') === 'json') {
    jsonResponse(['success' => true, 'data' => $plan]);
}

// ── Generar HTML de impresión ──────────────────────────────────────────────
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Planificación - <?= htmlspecialchars($plan['titulo']) ?></title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }
  body { color: #1a1a2e; padding: 20px; font-size: 12px; }
  .header { display: flex; justify-content: space-between; border-bottom: 3px solid #4a00e0; padding-bottom: 12px; margin-bottom: 16px; }
  .logo { font-size: 22px; font-weight: 900; color: #4a00e0; letter-spacing: 2px; }
  h1 { font-size: 16px; margin-bottom: 4px; color: #1a1a2e; }
  h2 { font-size: 13px; background: #4a00e0; color: white; padding: 4px 8px; margin: 12px 0 6px; border-radius: 3px; }
  .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0; }
  .meta-item label { font-weight: bold; font-size: 10px; color: #666; display: block; }
  .meta-item span { font-size: 12px; }
  .estado { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 10px; font-weight: bold; background: #d4edda; color: #155724; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 11px; }
  th { background: #eee; padding: 5px 8px; text-align: left; border: 1px solid #ddd; }
  td { padding: 5px 8px; border: 1px solid #ddd; vertical-align: top; }
  .footer { margin-top: 24px; border-top: 1px solid #ddd; padding-top: 8px; font-size: 10px; color: #666; text-align: center; }
  @media print { body { padding: 10px; } }
</style>
</head>
<body>

<div class="header">
  <div>
    <div class="logo">PLANEA</div>
    <div>Sistema de Planificación Académica</div>
  </div>
  <div style="text-align:right;">
    <strong><?= htmlspecialchars($plan['codigo']) ?></strong><br>
    Versión: <?= htmlspecialchars($plan['version_actual']) ?><br>
    <span class="estado"><?= htmlspecialchars($plan['estado']) ?></span>
  </div>
</div>

<h1><?= htmlspecialchars($plan['titulo']) ?></h1>

<div class="meta-grid">
  <div class="meta-item"><label>Asignatura</label><span><?= htmlspecialchars($plan['asignatura']) ?></span></div>
  <div class="meta-item"><label>Grado/Nivel</label><span><?= htmlspecialchars($plan['grado']) ?></span></div>
  <div class="meta-item"><label>Ciclo Académico</label><span><?= htmlspecialchars($plan['ciclo']) ?></span></div>
  <div class="meta-item"><label>Departamento</label><span><?= htmlspecialchars($plan['departamento'] ?? '—') ?></span></div>
  <div class="meta-item"><label>Docente</label><span><?= htmlspecialchars($plan['autor_nombre']) ?></span></div>
  <div class="meta-item"><label>Duración</label><span><?= htmlspecialchars($plan['duracion_estimada'] ?? '—') ?></span></div>
</div>

<?php if (!empty($plan['objetivos'])): ?>
<h2>OBJETIVOS DE APRENDIZAJE</h2>
<table>
  <tr><th width="8%">#</th><th width="20%">Tipo</th><th>Descripción</th></tr>
  <?php foreach ($plan['objetivos'] as $obj): ?>
  <tr>
    <td><?= htmlspecialchars($obj['num']) ?></td>
    <td><?= ucfirst(htmlspecialchars($obj['tipo'])) ?></td>
    <td><?= htmlspecialchars($obj['descripcion']) ?></td>
  </tr>
  <?php endforeach; ?>
</table>
<?php endif; ?>

<?php if (!empty($plan['actividades'])): ?>
<h2>SECUENCIA DIDÁCTICA</h2>
<table>
  <tr><th width="15%">Fase</th><th width="25%">Actividad</th><th>Descripción</th><th width="12%">Duración</th></tr>
  <?php foreach ($plan['actividades'] as $act): ?>
  <tr>
    <td><?= htmlspecialchars($act['fase']) ?></td>
    <td><?= htmlspecialchars($act['titulo']) ?></td>
    <td><?= htmlspecialchars($act['descripcion'] ?? '') ?></td>
    <td><?= $act['duracion_minutos'] ? $act['duracion_minutos'] . ' min' : '—' ?></td>
  </tr>
  <?php endforeach; ?>
</table>
<?php endif; ?>

<?php if (!empty($plan['evaluacion'])): ?>
<h2>EVALUACIÓN</h2>
<?php foreach ($plan['evaluacion'] as $ev): ?>
<p><strong>Instrumento:</strong> <?= htmlspecialchars($ev['instrumento_sugerido'] ?? '—') ?>
   &nbsp; <strong>Peso:</strong> <?= $ev['peso_porcentual'] ?>%</p>
<p><strong>Indicadores:</strong> <?= htmlspecialchars($ev['indicadores_desempeno'] ?? '—') ?></p>
<?php endforeach; ?>
<?php endif; ?>

<div class="footer">
  Generado por PLANEA — <?= date('d/m/Y H:i') ?> — <?= htmlspecialchars($plan['autor_nombre']) ?>
</div>

<script>window.addEventListener('load', () => window.print());</script>
</body>
</html>
<?php

function fetchAll(PDO $pdo, string $sql, array $params = []): array {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    return $stmt->fetchAll();
}
?>
