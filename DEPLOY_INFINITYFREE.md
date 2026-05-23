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
   - **Host**: `sql307.infinityfree.com` (varía)
   - **Nombre de BD**: `if0_XXXXXX_planea`
   - **Usuario**: `if0_XXXXXX`
   - **Contraseña**: la que elegiste
3. Abre **phpMyAdmin** desde el panel
4. Selecciona tu base de datos
5. Ve a la pestaña **SQL** y pega todo el contenido de `database/planea_install.sql`
6. Haz clic en **Ejecutar**

---

## Paso 2: Configurar el Backend PHP

1. Abre `api/db.php` y actualiza las constantes:

```php
define('DB_HOST',  'sql307.infinityfree.com'); // Tu host real
define('DB_NAME',  'if0_XXXXXX_planea');       // Tu base de datos
define('DB_USER',  'if0_XXXXXX');              // Tu usuario MySQL
define('DB_PASS',  'TU_PASSWORD_REAL');        // Tu contraseña
define('BASE_URL', 'https://tudominio.infinityfreeapp.com');
```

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

Visita estas URLs en tu navegador:

| URL | Resultado esperado |
|-----|-------------------|
| `tudominio.com` | Pantalla de login de PLANEA |
| `tudominio.com/api/auth.php?action=verify` | `{"authenticated":false}` |
| `tudominio.com/api/planificaciones.php` | `{"error":"No autorizado"}` |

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

### Error 500 al cargar la API
- Verifica que los datos en `db.php` sean correctos
- Revisa los logs de error en el panel de InfinityFree

### Error "Class not found" o "Function undefined"
- InfinityFree usa PHP 7.4 — el código generado es compatible
- Verifica que los archivos PHP se subieron correctamente

### Página en blanco (React)
- Verifica que el `.htaccess` esté en `htdocs/`
- Asegúrate de que los archivos de `dist/assets/` se subieron

### La sesión se pierde constantemente
- InfinityFree tiene límite de sesiones — usa `session_write_close()` al final de cada request
