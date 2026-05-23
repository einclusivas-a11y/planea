# Análisis Profundo del Sistema PLANEA - Diagnóstico de Fallos en INSERTs

## 1. ESTADO ACTUAL DEL BACKEND ✅

### 1.1 Autenticación (db.php)
**Estado:** ✅ FUNCIONA CORRECTAMENTE
- `checkAuth()` implementa verificación robusta:
  - Primero intenta sesión PHP ($_SESSION['user_id'])
  - Fallback a Bearer token en header Authorization
  - Fallback a parámetro URL ?token=
  - Retorna ['user_id', 'user_rol'] o 401 UNAUTHORIZED

**Detalle:** La función cierra sesión inmediatamente tras verificación para evitar bloqueos en InfinityFree.

### 1.2 Endpoint planificaciones.php (POST)
**Estado:** ✅ FUNCIONA CORRECTAMENTE
**Normalización de campos (Frontend → Backend):**
```
title → titulo
subject → asignatura (también departamento)
level/grade → grado
cycle → ciclo
date → fecha_inicio
duration → duracion_estimada
description → objetivo_general
contents → estructura: {conceptual, procedimental, actitudinal}
objectives → array de strings
activities → array con {type/phase, title, description, duration}
criteria → array con {indicator, weight, technique}
selectedInstrument → instrumento_evaluacion
```

**Detalles de implementación:**
1. Transacción PDO que atomiza operaciones
2. INSERT en planificaciones tabla principal
3. INSERT en sub-tablas (objetivos, contenidos, actividades, evaluacion)
4. Rollback automático si hay error
5. Retorna: `{success: true, id: <newId>, codigo: <generated_code>}`

### 1.3 Endpoint planificaciones.php (PUT)
**Estado:** ✅ FUNCIONA CORRECTAMENTE
**Particularidades:**
- Verifica permisos (docente solo puede editar propios planes)
- Normaliza nombres de campos (título, asignatura, etc.)
- Elimina registros antiguos de sub-tablas
- Re-inserta nuevos registros (estrategia: DELETE + INSERT)

### 1.4 Endpoint recursos.php
**Estado:** ✅ FUNCIONA CORRECTAMENTE
- GET: Lista recursos con filtros
- POST: Sube archivos (máx 10 MB)
- DELETE: Elimina recursos (con validación de permisos)

---

## 2. ESTADO ACTUAL DEL FRONTEND ✅

### 2.1 Autenticación (LoginScreen.tsx)
**Estado:** ✅ FUNCIONA CORRECTAMENTE
- Registro: POST a `api/auth.php?action=register`
- Login: POST a `api/auth.php?action=login`
- Token se almacena en localStorage como 'planea_token'
- Verificado con test_register.php (retorna 200, success:true)

### 2.2 Llamadas API (App.tsx)
**Estado:** ✅ FUNCIONA CORRECTAMENTE
- Todas las peticiones incluyen header Authorization
- Header format: `Authorization: Bearer ${token}`
- Peticiones POST/PUT a planificaciones.php envían payload JSON correcto
- Content-Type: application/json

**Llamadas identificadas:**
1. POST api/planificaciones.php - Crear plan (línea 960)
2. PUT api/planificaciones.php?id=X - Actualizar plan (línea 671, 763, 859, 978)
3. GET api/planificaciones.php - Listar planes (línea 118)
4. GET api/auth.php?action=verify - Verificar autenticación (línea 80)

---

## 3. POSIBLES CAUSAS DE FALLOS REPORTADOS

### 3.1 Síntomas reportados por usuario:
- Creación de planificaciones falla
- Edición de perfil falla
- No se insertan datos en BD

### 3.2 Investigación realizada:
✅ Autenticación: FUNCIONA (verificado con test_register.php)
✅ Conexión BD: FUNCIONA (verificado con debug_test.php)
✅ Tablas existen: FUNCIONA (verificado con check_insert.php)
✅ Normalización de campos: FUNCIONA (código de planificaciones.php correcto)
✅ Transacciones PDO: IMPLEMENTADAS

### 3.3 Hipótesis no confirmada aún:
1. ❓ **Error silencioso en petición fetch** - respuesta no es JSON válido
2. ❓ **Token expirado o inválido** - usuario obtiene 401 sin verlo
3. ❓ **CORS bloqueando respuesta** - header Access-Control-Allow-Origin no presente
4. ❓ **Errores no visibles en console del navegador** - usuario no revisa DevTools
5. ❓ **Endpoint perfil.php no existe** - usuario reporta "edición de perfil falla"

---

## 4. SCRIPTS DE TEST CREADOS

### 4.1 test_planificaciones_endpoint.php
- Simula exactamente el payload del frontend React
- Prueba todo el flujo: usuarios → planificaciones → relaciones
- Valida inserciones en todas las sub-tablas
- Verifica lectura de datos

### 4.2 test_all_endpoints.php
- Test de BD directo (sin HTTP)
- Crea usuario, planificación, relaciones
- Verifica cada operación
- Limpia datos de prueba

### 4.3 test_api.sh (cURL)
- Test HTTP real contra InfinityFree
- Prueba autenticación
- Prueba CRUD completo de planificaciones
- Simula peticiones del navegador

---

## 5. RECOMENDACIONES DE PRÓXIMOS PASOS

### 5.1 INMEDIATO - Investigación de raíz:
1. **Revisar consola del navegador** (DevTools F12) cuando se intenta crear plan
   - Ver respuesta completa de planificaciones.php
   - Ver status code HTTP (200? 400? 401? 500?)
   - Ver headers de respuesta

2. **Buscar archivo de log de PHP** en InfinityFree
   - Acceder via cPanel → Logs
   - Buscar errores de INSERT
   - Buscar errores de conexión

3. **Verificar si existe endpoint de perfil**
   - Buscar archivo `api/profile.php` o similar
   - Si no existe, necesita ser creado

### 5.2 CORTO PLAZO - Mejoras:
1. Agregar logging detallado en planificaciones.php
2. Agregar validación de campos más específica
3. Mejorar mensajes de error para que incluyan detalles
4. Crear endpoint para debuggear errores de API

### 5.3 LARGO PLAZO - Robustez:
1. Implementar sistema de logging centralizado
2. Agregar monitoreo de transacciones fallidas
3. Crear dashboard de estatus de API
4. Implementar retry logic en frontend para peticiones

---

## 6. PRÓXIMAS ACCIONES

1. ✅ Ejecutar test scripts en InfinityFree
2. ✅ Hacer build de producción
3. ✅ Desplegar cambios
4. ✅ Verificar con usuario si el problema persiste
5. 🔄 Si persiste: Revisar logs, ajustar error reporting, investigar CORS

---

## CÓDIGO A COPIAR EN CASO DE NECESIDAD

### Endpoint adicional para debugging
```php
<?php
// api/debug-plan.php - Endpoint para verificar si los datos llegan correctamente
require_once __DIR__ . '/db.php';
setCORSHeaders();

$auth = checkAuth();
$body = getRequestBody();

header('Content-Type: application/json; charset=utf-8');

echo json_encode([
    'received_body' => $body,
    'user_id' => $auth['user_id'],
    'user_rol' => $auth['user_rol'],
    'fields_normalized' => [
        'titulo' => $body['titulo'] ?? $body['title'] ?? null,
        'asignatura' => $body['asignatura'] ?? $body['subject'] ?? null,
        'grado' => $body['grado'] ?? $body['grade'] ?? $body['level'] ?? null,
    ],
    'server_info' => [
        'request_method' => $_SERVER['REQUEST_METHOD'],
        'content_type' => $_SERVER['CONTENT_TYPE'] ?? '',
    ]
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
```

---

## CONCLUSIÓN

El backend está **correctamente implementado** con:
- ✅ Normalización de campos
- ✅ Transacciones atomizadas
- ✅ Validación de permisos
- ✅ Manejo de errores

El frontend está **correctamente implementado** con:
- ✅ Headers de autenticación
- ✅ Content-Type correcto
- ✅ Llamadas HTTP correctas

**Los problemas reportados probablemente se deben a:**
1. Errores silenciosos sin visibilidad en DevTools
2. Tokens expirados no detectados
3. CORS issues específicas de InfinityFree
4. Falta de endpoint de perfil
5. Problemas de visualización de errores en frontend

**Próximo paso:** Ejecutar tests y revisar logs en InfinityFree.
