# Plan de Despliegue a InfinityFree

## Cambios Realizados

### 1. Frontend (React + Vite)
- **Estado:** Build completado exitosamente
- **Archivos:** `dist/*` (index.html, assets/*.js, assets/*.css)
- **Cambios en componentes:**
  - ProfileView.tsx: Ahora llama a `api/profile.php` para guardar cambios

### 2. Backend (PHP)
- **Nuevo archivo:** `api/profile.php`
  - GET: Obtiene perfil del usuario autenticado
  - PUT: Actualiza perfil del usuario autenticado
  - Maneja autenticación via Bearer token
  - Valida entrada y retorna errores específicos

### 3. Scripts de Test
- `api/test_all_endpoints.php` - Test completo de BD
- `api/test_planificaciones_endpoint.php` - Test del endpoint planificaciones
- `test_api.sh` - Test cURL del API HTTP

## Archivos a Copiar a InfinityFree

### A. Frontend (reemplazar en htdocs/)
```
dist/index.html
dist/assets/*
```

### B. Backend (copiar a htdocs/api/)
```
api/profile.php (NUEVO)
api/auth.php (SIN CAMBIOS, pero verificado)
api/db.php (SIN CAMBIOS, pero verificado)
api/planificaciones.php (SIN CAMBIOS, pero verificado)
api/recursos.php (SIN CAMBIOS, pero verificado)
```

### C. Scripts de Test (opcional, para debugging)
```
api/test_all_endpoints.php
api/test_planificaciones_endpoint.php
api/test_register.php
api/debug_test.php
```

## Instrucciones de Despliegue

### Opción 1: Vía cPanel File Manager
1. Acceder a cPanel de InfinityFree
2. Abrir File Manager
3. Navegar a `public_html/`
4. Seleccionar todo en `dist/` y copiar a raíz
5. Copiar `api/profile.php` a carpeta `api/`
6. Verificar permisos (755 para carpetas, 644 para archivos)

### Opción 2: Vía FTP/SFTP
```bash
cd dist/
ftp upload *.* public_html/
ftp upload assets/* public_html/assets/
ftp upload api/profile.php public_html/api/
```

### Opción 3: Vía cPanel Terminal
```bash
cp -r dist/* public_html/
cp api/profile.php public_html/api/
chmod 755 public_html/api
chmod 644 public_html/api/*.php
```

## Verificación Post-Despliegue

### 1. Verificar frontend
```
https://curriculum.free.nf/
- Debe cargar la aplicación
- No debe haber errores en consola (F12)
```

### 2. Verificar autenticación
```bash
curl -X POST "https://curriculum.free.nf/api/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPass123"}'
```

### 3. Verificar nuevo endpoint de perfil
```bash
# Obtener token primero
TOKEN="<token_obtenido_del_login>"

# GET perfil
curl -X GET "https://curriculum.free.nf/api/profile.php" \
  -H "Authorization: Bearer $TOKEN"

# PUT para actualizar
curl -X PUT "https://curriculum.free.nf/api/profile.php" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Nuevo Nombre","cargo":"Docente"}'
```

### 4. Verificar planificaciones
```bash
curl -X GET "https://curriculum.free.nf/api/planificaciones.php" \
  -H "Authorization: Bearer $TOKEN"
```

## Problemas Potenciales y Soluciones

### Problema: "Cannot access api/profile.php"
**Solución:** 
- Verificar que el archivo se copió correctamente
- Revisar permisos: `chmod 644 api/profile.php`
- Verificar .htaccess permite .php

### Problema: "Unauthorized" al acceder a profile.php
**Solución:**
- Verificar que el token se envía correctamente en header
- Revisar que el header Authorization contiene: `Bearer <token>`
- Verificar session está correctamente iniciada

### Problema: 500 Error Internal Server Error
**Solución:**
- Revisar logs de PHP en cPanel
- Verificar que la tabla `usuarios` tiene columnas:
  - `nombre`, `email`, `cargo`, `departamento`, `rol`, `estado`
  - `twoFactorEnabled`, `ciclo_actual`, `imagen_perfil`
- Si faltan columnas, ejecutar:
  ```sql
  ALTER TABLE usuarios ADD COLUMN twoFactorEnabled TINYINT DEFAULT 0;
  ALTER TABLE usuarios ADD COLUMN ciclo_actual VARCHAR(20) DEFAULT 'N/A';
  ALTER TABLE usuarios ADD COLUMN imagen_perfil VARCHAR(500);
  ```

### Problema: CORS errors
**Solución:**
- Verificar que `setCORSHeaders()` se ejecuta en profile.php
- Verificar Origin header en request
- Revisar whitelist en db.php

## Base de Datos - Cambios Requeridos (si no existen)

Las siguientes columnas se esperan en tabla `usuarios`:
```sql
-- Ejecutar solo si no existen:
ALTER TABLE usuarios ADD COLUMN twoFactorEnabled TINYINT DEFAULT 0;
ALTER TABLE usuarios ADD COLUMN ciclo_actual VARCHAR(20);
ALTER TABLE usuarios ADD COLUMN imagen_perfil VARCHAR(500);
```

## Timeline Estimado

- **Frontend:** ~5 minutos (copiar dist/)
- **Backend:** ~2 minutos (copiar profile.php)
- **Verificación:** ~10 minutos (probar endpoints)
- **Total:** ~20 minutos

## Rollback Plan

Si algo va mal:
1. Guardar versión actual de `dist/` y `api/` localmente
2. Restaurar versión anterior desde cPanel backups
3. Verificar que sitio vuelve a funcionar
4. Investigar error y reintentar despliegue

## Post-Despliegue

1. Solicitar al usuario que pruebe:
   - Login
   - Crear planificación
   - Editar perfil
   - Cargar recursos
   
2. Revisar console del navegador (F12) para errores

3. Revisar logs del servidor si hay problemas

4. Validar que los datos se guardan en BD:
   ```bash
   curl "https://curriculum.free.nf/api/planificaciones.php" \
     -H "Authorization: Bearer $TOKEN" | head -20
   ```

## Notas Importantes

- Los scripts de test (test_all_endpoints.php) pueden dejarse en servidor para debugging pero no son necesarios para producción
- El archivo `profile.php` es crítico para que funcione "Editar Perfil"
- Sin este cambio, los cambios en el perfil no se guardan en BD
- Las columnas faltantes en tabla `usuarios` pueden causar errores 500

---

**Próximos pasos:** Ejecutar despliegue y validar con usuario
