#!/bin/bash
# Test planificaciones endpoint en InfinityFree

DOMAIN="https://curriculum.free.nf"
API_URL="$DOMAIN/api/planificaciones.php"

# Primero, registrar un usuario de prueba
echo "=== TEST 1: Registrar usuario ==="

REGISTER_RESPONSE=$(curl -s -X POST "$DOMAIN/api/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User '$(date +%s)'",
    "email": "test'$(date +%s)'@example.com",
    "password": "Test123456789"
  }')

echo "Response: $REGISTER_RESPONSE"

# Extraer token (si la respuesta contiene token)
TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "No token found. Trying to login instead..."
  
  # Login con credenciales de prueba
  LOGIN_RESPONSE=$(curl -s -X POST "$DOMAIN/api/auth.php?action=login" \
    -H "Content-Type: application/json" \
    -d '{
      "email": "test@example.com",
      "password": "TestPass123"
    }')
  
  echo "Login response: $LOGIN_RESPONSE"
  TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
fi

echo "Token: $TOKEN"
echo ""

if [ -z "$TOKEN" ]; then
  echo "❌ No token obtained. Cannot continue."
  exit 1
fi

echo "=== TEST 2: Crear planificación ==="

PLAN_RESPONSE=$(curl -s -X POST "$API_URL" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Plan de Prueba '$(date +%s)'",
    "subject": "Matemáticas",
    "level": "5to Grado",
    "cycle": "2026-I",
    "date": "2026-01-15",
    "duration": "4 semanas",
    "description": "Objetivo general de prueba",
    "contents": {
      "conceptual": "Conceptos básicos...",
      "procedimental": "Procedimientos...",
      "actitudinal": "Actitudes..."
    },
    "objectives": [
      "Objetivo 1",
      "Objetivo 2",
      "Objetivo 3"
    ],
    "activities": [
      {
        "type": "Inicio",
        "title": "Presentación",
        "description": "Presentar tema",
        "duration": "15 min"
      },
      {
        "phase": "Desarrollo",
        "title": "Explicación",
        "description": "Explicar conceptos",
        "duration": "45 min"
      },
      {
        "type": "Cierre",
        "title": "Conclusión",
        "description": "Resumir",
        "duration": "30 min"
      }
    ],
    "criteria": [
      {
        "indicator": "Comprende conceptos",
        "weight": 50,
        "technique": "Examen"
      }
    ],
    "selectedInstrument": "RÚBRICA"
  }')

echo "Response: $PLAN_RESPONSE"
echo ""

PLAN_ID=$(echo "$PLAN_RESPONSE" | grep -o '"id":[0-9]*' | cut -d':' -f2)
echo "Plan ID: $PLAN_ID"
echo ""

if [ -z "$PLAN_ID" ]; then
  echo "❌ Plan creation failed"
  exit 1
fi

echo "=== TEST 3: Leer planificación ==="

READ_RESPONSE=$(curl -s -X GET "$API_URL?id=$PLAN_ID" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $READ_RESPONSE"
echo ""

echo "=== TEST 4: Actualizar planificación ==="

UPDATE_RESPONSE=$(curl -s -X PUT "$API_URL?id=$PLAN_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Plan Actualizado '$(date +%s)'",
    "subject": "Matemáticas Avanzada",
    "level": "6to Grado",
    "cycle": "2026-I"
  }')

echo "Response: $UPDATE_RESPONSE"
echo ""

echo "=== TEST 5: Eliminar planificación ==="

DELETE_RESPONSE=$(curl -s -X DELETE "$API_URL?id=$PLAN_ID" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $DELETE_RESPONSE"
echo ""

echo "✅ All tests completed"
