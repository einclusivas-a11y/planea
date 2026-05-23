# Guía de Validación y Fix - Error de Registro en InfinityFree

## 🔍 Paso 1: Validar la Conexión a la BD

Sube el archivo `api/debug.php` a InfinityFree y accede a:
```
https://curriculum.free.nf/api/debug.php
```

Este script te mostrará:
- ✅ Estado de conexión a la BD
- ✅ Estructura de tabla `usuarios`
- ✅ Cantidad de usuarios registrados
- ✅ Configuración actual

---

## 🛠️ Paso 2: Si la tabla `usuarios` no existe

Si `debug.php` muestra `TABLE NOT FOUND`, debes crear las tablas ejecutando el script SQL:

### Opción A: Vía phpMyAdmin (Recomendado)
1. Accede a **cPanel** → **phpMyAdmin**
2. Selecciona tu base de datos `if0_41988836_planea`
3. Haz clic en **SQL** (pestaña superior)
4. Abre el archivo `database/planea_install.sql` desde tu computadora
5. Copia TODO el contenido
6. Pega en la ventana SQL de phpMyAdmin
7. Haz clic en **Ejecutar**

### Opción B: Vía FTP + phpMyAdmin
1. Sube `database/planea_install.sql` a InfinityFree
2. En phpMyAdmin → **SQL**
3. Haz clic en **Seleccionar archivo** y elige `planea_install.sql` desde el servidor
4. Haz clic en **Ejecutar**

---

## 🧪 Paso 3: Verificar que funciona

Después de ejecutar el SQL:
1. Accede nuevamente a `api/debug.php` 
2. Verifica que `usuarios_table` sea `OK`
3. Intenta registrar un usuario desde `https://curriculum.free.nf`

---

## 🔧 Paso 4: Si sigue fallando

Revisa `api/debug.php` nuevamente e identifica:
- **Database connection**: ¿Conecta correctamente?
- **usuarios_table**: ¿La tabla existe?
- **insert_test**: ¿Puedo insertar registros?

Si `insert_test` falla, el error indicará qué está mal (columnas faltantes, tipos incompatibles, etc.)

---

## 📝 Nota sobre las credenciales

Si necesitas verificar que `db.php` tiene credenciales correctas:
- **DB_HOST**: `sql308.infinityfree.com`
- **DB_NAME**: `if0_41988836_planea`
- **DB_USER**: `if0_41988836`
- **DB_PASS**: Verifica en cPanel → MySQL Databases

En cPanel, haz clic en **Manage** al lado de tu BD para confirmar usuario y contraseña.

---

## 🔒 Seguridad: Eliminar `debug.php` después

Una vez que valides todo y funcione, **elimina `api/debug.php`** del servidor para evitar exponer información de configuración.
