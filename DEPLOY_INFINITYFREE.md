# 📦 PLANEA - Guía de Instalación en InfinityFree.com

## Requisitos Previos
- Cuenta activa en [InfinityFree.com](https://infinityfree.com)
- Base de datos MySQL creada desde el panel de control
- Cliente FTP (FileZilla) o gestor de archivos del panel

---

## Estructura de archivos a subir

```
htdocs/                    ← Raíz del sitio en InfinityFree
├── index.html             ← Build de React (generado por npm run build)
├── assets/                ← JS/CSS compilados
├── .htaccess              ← Copiar de public/.htaccess
├── uploads/               ← Crear manualmente, permisos 755
│   └── recursos/
└── api/                   ← Backend PHP
    ├── db.php
    ├── auth.php
    ├── planificaciones.php
    ├── notificaciones.php
    ├── recursos.php
    └── export_pdf.php
```

---

## Paso 1: Configurar la Base de Datos

1. En el panel de InfinityFree, ve a **MySQL Databases**
2. Crea una nueva base de datos y anota:
   - **Host**: `sql308.infinityfree.com` (varía según asignación)
   - **Nombre de BD**: `if0_XXXXXX_planea`
   - **Usuario**: `if0_XXXXXX`
   - **Contraseña**: la que elegiste
3. Abre **phpMyAdmin** desde el panel
4. Selecciona tu base de datos
5. Ve a la pestaña **SQL** y pega todo el contenido de `database/planea_install.sql`
6. Haz clic en **Ejecutar**
7. Verifica que se crean las tablas sin errores

---

## Paso 2: Configurar el Backend PHP

1. Abre `api/db.php` y actualiza las constantes:

```php
define('DB_HOST',  'sql308.infinityfree.com'); // Tu host real (verifica en el panel)
define('DB_NAME',  'if0_XXXXXX_planea');       // Tu base de datos
define('DB_USER',  'if0_XXXXXX');              // Tu usuario MySQL
define('DB_PASS',  'TU_PASSWORD_REAL');        // Tu contraseña MySQL
define('BASE_URL', 'https://tudominio.infinityfreeapp.com'); // Tu dominio (sin barra final)
```

> 💡 Para obtener el host correcto, accede a **cPanel** → **MySQL Databases** → haz clic en **Manage** junto a tu BD y verifica el Host que aparece.

---

## Paso 3: Build del Frontend React

Ejecuta en tu computadora local:

```bash
npm install
npm run build
```

Esto genera la carpeta `dist/` con los archivos compilados.

---

## Paso 4: Subir archivos por FTP

1. Abre FileZilla y conecta a tu FTP de InfinityFree
2. Sube **todo el contenido de `dist/`** a `htdocs/`
3. Sube la carpeta `api/` a `htdocs/api/`
4. Sube el archivo `public/.htaccess` a `htdocs/.htaccess`
5. Crea la carpeta `htdocs/uploads/recursos/` con permisos **755**

---

## Paso 5: Actualizar la URL de la API en el Frontend

Antes del build, edita `src/config.ts` (o crea el archivo):

```typescript
export const API_BASE = 'https://tudominio.infinityfreeapp.com/api';
```

Reemplaza todas las llamadas a la API con:
```typescript
import { API_BASE } from '../config';
fetch(`${API_BASE}/planificaciones.php`)
```

---

## Paso 6: Verificar la instalación

### 6.1 - Script de Debug (Recomendado)
Antes de probar el login, sube `api/debug.php` y accede a:
```
https://tudominio.com/api/debug.php
```

Este script muestra:
- ✅ Conexión a BD (OK/FAILED)
- ✅ Tabla `usuarios` (OK/NOT FOUND)
- ✅ Posibilidad de insertar registros
- ✅ Cantidad de usuarios actuales

**Después de validar, elimina `api/debug.php` del servidor por seguridad.**

### 6.2 - URLs básicas de prueba
Visita estas URLs en tu navegador:

| URL | Resultado esperado |
|-----|-------------------|
| `tudominio.com` | Pantalla de login de PLANEA |
| `tudominio.com/api/auth.php?action=verify` | `{"authenticated":false}` |
| `tudominio.com/api/planificaciones.php` | `{"error":"No autorizado"}` |

### 6.3 - Probar registro de usuario
1. En la pantalla de login, haz clic en **"Crear cuenta"**
2. Completa el formulario:
   - Nombre: Tu nombre completo
   - Email: Tu correo (único)
   - Contraseña: Mínimo 8 caracteres
   - Confirmar: Repite la contraseña
3. Haz clic en **"Registrarse"**
4. Si ves "Usuario docente registrado con éxito", ¡funciona!
5. Prueba iniciar sesión con las credenciales que creaste

---

## Credenciales iniciales

| Campo | Valor |
|-------|-------|
| Email | `gabriel.castillo@planea.edu` |
| Contraseña | `Admin2026!` |

> ⚠️ **Cambia la contraseña inmediatamente** después del primer inicio de sesión.

---

## Limitaciones de InfinityFree a tener en cuenta

| Limitación | Detalle |
|------------|---------|
| Tamaño máximo de subida | 10 MB por archivo |
| Sin acceso SSH | Solo FTP y phpMyAdmin |
| Sin `cron jobs` gratuitos | Las tareas programadas deben ser manuales |
| PHP 7.4+ disponible | Compatible con todo el código generado |
| Sin `composer` en servidor | No usar librerías externas sin vendor/ |

---

## Solución de problemas comunes

### Error "No se pudo registrar el usuario. Intenta de nuevo más tarde."
**Causa más probable**: La tabla `usuarios` no existe en la BD.

**Solución:**
1. Accede a `api/debug.php`
2. Si `usuarios_table` dice `TABLE NOT FOUND`, ejecuta el SQL:
   - Ve a phpMyAdmin → tu BD → pestaña **SQL**
   - Pega el contenido de `database/planea_install.sql`
   - Haz clic en **Ejecutar**
3. Vuelve a probar el registro

**Si persiste el error:**
- Verifica las credenciales en `api/db.php` (DB_HOST, DB_NAME, DB_USER, DB_PASS)
- Usa `api/debug.php` para identificar qué exactamente está fallando
- Revisa los logs del servidor desde el panel de InfinityFree

### Error 500 al cargar la API
- Verifica que los datos en `db.php` sean correctos
- Revisa los logs de error en el panel de InfinityFree
- Asegúrate de que `api/debug.php` devuelve información de conexión

### Error "Class not found" o "Function undefined"
- InfinityFree usa PHP 7.4 — el código generado es compatible
- Verifica que los archivos PHP se subieron correctamente

### Página en blanco (React)
- Verifica que el `.htaccess` esté en `htdocs/`
- Asegúrate de que los archivos de `dist/assets/` se subieron

### La sesión se pierde constantemente
- InfinityFree tiene límite de sesiones — usa `session_write_close()` al final de cada request
