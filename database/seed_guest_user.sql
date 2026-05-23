-- Seed para crear usuario invitado (alternativa manual si no puedes ejecutar el script PHP)
-- Recomendada: ejecutar `php scripts/create_guest_user.php` desde la raíz del proyecto.

-- En MySQL/MariaDB puedes ejecutar (si tienes un hash bcrypt):
-- INSERT INTO usuarios (nombre, email, password, cargo, departamento, rol, estado)
-- VALUES ('Usuario Invitado - Copiloto', 'invitado@planea.local', '$2y$10$XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', 'Invitado', 'General', 'docente', 'ACTIVO');

-- Si no tienes un hash, usa el script PHP para generar el hash correctamente:
-- php scripts/create_guest_user.php
