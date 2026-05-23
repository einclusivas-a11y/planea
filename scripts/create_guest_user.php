<?php
/**
 * Script de ayuda para crear un usuario invitado seguro (genera bcrypt hash).
 * Ejecutar desde la raíz del proyecto: php scripts/create_guest_user.php
 */
require_once __DIR__ . '/../api/db.php';

try {
    $pdo = getPDO();
    $guestEmail = 'invitado@planea.local';

    $stmt = $pdo->prepare('SELECT id FROM usuarios WHERE email = ? LIMIT 1');
    $stmt->execute([$guestEmail]);
    $exists = $stmt->fetch();

    if ($exists) {
        echo "El usuario invitado ya existe con id: " . $exists['id'] . "\n";
        exit(0);
    }

    $passwordPlain = 'invitado';
    $passwordHash = password_hash($passwordPlain, PASSWORD_BCRYPT);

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

    $newId = $pdo->lastInsertId();
    echo "Usuario invitado creado con id: $newId (email: $guestEmail, password: $passwordPlain)\n";
    echo "Recomienda cambiar la contraseña del invitado si lo deseas.\n";
} catch (Exception $e) {
    echo "Error al crear usuario invitado: " . $e->getMessage() . "\n";
    exit(1);
}
