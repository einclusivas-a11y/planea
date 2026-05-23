<?php
/**
 * PLANEA - API de Notificaciones
 * GET  /api/notificaciones.php           → Obtener notificaciones del usuario
 * POST /api/notificaciones.php?action=read&id=X → Marcar como leída
 * POST /api/notificaciones.php?action=read_all  → Marcar todas como leídas
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();
session_start();

if (empty($_SESSION['user_id'])) {
    jsonResponse(['error' => 'No autorizado'], 401);
}

$userId = (int) $_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'list';
$pdo    = getPDO();

// ── GET - Listar notificaciones ────────────────────────────────────────────
if ($method === 'GET') {
    $soloNoLeidas = isset($_GET['unread']) ? 1 : null;
    $limit  = min((int)($_GET['limit'] ?? 20), 100);
    
    $where = 'destinatario_id = ?';
    $params = [$userId];
    
    if ($soloNoLeidas !== null) {
        $where .= ' AND leida = 0';
    }
    
    $stmt = $pdo->prepare("
        SELECT id, tipo, titulo, mensaje, enlace, plan_id, leida, created_at
        FROM notificaciones
        WHERE $where
        ORDER BY created_at DESC
        LIMIT $limit
    ");
    $stmt->execute($params);
    $notifs = $stmt->fetchAll();
    
    // Contar no leídas
    $countStmt = $pdo->prepare('SELECT COUNT(*) FROM notificaciones WHERE destinatario_id = ? AND leida = 0');
    $countStmt->execute([$userId]);
    $unreadCount = (int) $countStmt->fetchColumn();
    
    jsonResponse([
        'success'      => true,
        'data'         => $notifs,
        'unread_count' => $unreadCount
    ]);
}

// ── POST - Marcar como leída(s) ────────────────────────────────────────────
if ($method === 'POST') {
    if ($action === 'read' && isset($_GET['id'])) {
        $notifId = (int) $_GET['id'];
        $pdo->prepare('UPDATE notificaciones SET leida = 1 WHERE id = ? AND destinatario_id = ?')
            ->execute([$notifId, $userId]);
        jsonResponse(['success' => true]);
    }
    
    if ($action === 'read_all') {
        $pdo->prepare('UPDATE notificaciones SET leida = 1 WHERE destinatario_id = ?')
            ->execute([$userId]);
        jsonResponse(['success' => true]);
    }
}

jsonResponse(['error' => 'Acción no válida'], 400);
