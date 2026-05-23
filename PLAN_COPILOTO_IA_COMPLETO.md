# PLAN INTEGRAL: COPILOTO CURRICULAR IA
**Versión**: 1.0 | **Fecha**: 25/05/2026 | **Estado**: Especificación de Diseño

---

## 1. VISIÓN GENERAL

Transformar el "PlannerCreatorView" actual en un **Copiloto Curricular IA** que implemente un flujo de 5 fases para generar planificaciones educativas alineadas automáticamente con marcos curriculares, enriquecidas con documentos bibliográficos y adecuaciones para estudiantes con capacidades especiales.

---

## 2. ARQUITECTURA DE 5 FASES

```
┌─────────────────────────────────────────────────────────────────┐
│ FASE 1: MODELO ORGANIZATIVO                                     │
│ (Selector de estructura: Unidad, Proyecto, Secuencia, Taller)   │
└─────────────────────────┬───────────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│ FASE 2: CARGA DE DOCUMENTOS BIBLIOGRÁFICOS                      │
│ • .docx, PDF, imágenes                                          │
│ • URLs de Google Drive                                          │
│ • Análisis automático de marco curricular estándar              │
└─────────────────────────┬───────────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│ FASE 3: ARTICULACIÓN Y ALINEACIÓN                               │
│ • Extraer: metas, contenidos, progresiones, aprendizajes        │
│ • Alinear con modelo organizativo + documentos + formulario     │
│ • Generar estructura inicial de planificación                   │
└─────────────────────────┬───────────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│ FASE 4: INTEGRACIÓN DE ELEMENTOS GRÁFICOS                       │
│ • Galería de imágenes por clase/actividad                       │
│ • Indexar: dibujos, fotos, tablas, ejemplos gráficos            │
│ • Cada actividad puede tener múltiples imágenes                 │
└─────────────────────────┬───────────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│ FASE 5: GENERACIÓN DE ADECUACIONES CURRICULARES                 │
│ • Crear versión adaptada para estudiantes especiales            │
│ • Crear versión para bajo nivel educativo                       │
│ • Mantener contenidos core, adaptar dificultad/profundidad      │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                    PLANIFICACIÓN FINAL
                    + Adecuaciones
                    + Referencias de imágenes
```

---

## 3. COMPONENTES FRONTEND A CREAR

### 3.1 CopilotoIAFlow.tsx (Nuevo - Contenedor Principal)
```typescript
// Orquesta las 5 fases
// Props: onComplete(planificacion), onCancel()
// Estados:
// - currentPhase: 1 | 2 | 3 | 4 | 5
// - formData: datos acumulados
// - documentos: archivos procesados
// - marcos: información extraída
// - adecuaciones: versiones generadas
```

### 3.2 Fase1_ModeloOrganizativo.tsx (Nuevo)
```typescript
// Selector de tipo de estructura
// Opciones: Unidad, Proyecto, Secuencia, Taller
// Cada uno con descripción e icono
```

### 3.3 Fase2_CargaDocumentos.tsx (Nuevo)
```typescript
// Zona de drag-drop + selector de archivos
// Soporta:
// - .docx, .pdf, imágenes
// - Pega URL de Google Drive
// Vista previa de documentos
// Botón: "Analizar documentos"
```

### 3.4 Fase3_AlignmentEngine.tsx (Nuevo)
```typescript
// Muestra:
// - Marcos extraídos del drive
// - Metas/contenidos/progresiones
// Permite ajustar manualmente
// Vista de "alineación" visual
// Generador de estructura inicial de plan
```

### 3.5 Fase4_ImageGallery.tsx (Nuevo)
```typescript
// Por cada clase/actividad:
// - Galería de imágenes
// - Botones: Cargar imagen, Usar de biblioteca
// - Preview del contexto (tipo de imagen esperada)
// Drag-drop para ordenar
```

### 3.6 Fase5_AdaptationsGenerator.tsx (Nuevo)
```typescript
// Muestra la planificación generada
// Botón: "Generar Adecuaciones"
// Preview de:
// - Versión estándar
// - Versión para estudiantes especiales
// - Versión para bajo nivel educativo
// Descargar/guardar opciones
```

---

## 4. BACKEND APIs A CREAR

### 4.1 `/api/documents/upload` (POST)
```php
// Input:
// - file: FormData con archivo(s)
// - type: 'docx' | 'pdf' | 'image' | 'url'

// Output:
// - success: bool
// - document_id: string
// - preview: { title, pages, extracted_text }
// - status: 'processed' | 'pending'
```

### 4.2 `/api/documents/analyze` (POST)
```php
// Input:
// - document_ids: string[]
// - curriculum_framework: 'minedu_2023' (enum)

// Output:
// - success: bool
// - data: {
//     metas: string[],
//     contenidos: string[],
//     progresiones: string[],
//     aprendizajes: string[],
//     indicadores: string[]
//   }
```

### 4.3 `/api/drive/fetch-curriculum` (GET)
```php
// Obtiene marcos curriculares de:
// https://drive.google.com/drive/folders/1pN38DSqvdoXNFbs-RodFBjzrokd-nplp?usp=drive_link

// Parámetros:
// - curriculum_year: 2023 | 2024 | 2025
// - subject: 'Matemáticas' | 'Lengua' | etc

// Output:
// - success: bool
// - data: { metas, contenidos, progresiones, ... }
// - cached_at: timestamp
```

### 4.4 `/api/alignment/generate` (POST)
```php
// Input:
// - modelo_organizativo: 'unidad' | 'proyecto' | etc
// - documentos_info: { metas, contenidos, ... }
// - formulario_datos: { nivel, asignatura, ... }
// - user_curriculum_id: string

// Output:
// - success: bool
// - planificacion_draft: {
//     titulo: string,
//     objetivos: string[],
//     contenidos: { conceptual, procedimental, actitudinal },
//     actividades: Activity[],
//     metas_alineadas: string[]
//   }
```

### 4.5 `/api/adaptations/generate` (POST)
```php
// Input:
// - planificacion_id: int
// - adaptation_type: 'estudiantes_especiales' | 'bajo_nivel'

// Output:
// - success: bool
// - adaptacion: {
//     titulo: string,
//     objetivos_adaptados: string[],
//     contenidos_adaptados: object,
//     actividades_adaptadas: Activity[],
//     notas_diferenciacion: string
//   }
```

---

## 5. CAMBIOS EN BASE DE DATOS

### 5.1 Nueva tabla: `documentos_planificacion`
```sql
CREATE TABLE documentos_planificacion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  planificacion_id INT NOT NULL,
  tipo_documento ENUM('docx', 'pdf', 'imagen', 'url') NOT NULL,
  nombre_original VARCHAR(255),
  ruta_almacenado VARCHAR(255),
  url_original VARCHAR(500),
  contenido_extraido LONGTEXT,
  marco_curricular JSON,
  fecha_carga TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (planificacion_id) REFERENCES planificaciones(id) ON DELETE CASCADE
);
```

### 5.2 Nueva tabla: `imagenes_clases`
```sql
CREATE TABLE imagenes_clases (
  id INT PRIMARY KEY AUTO_INCREMENT,
  planificacion_id INT NOT NULL,
  actividad_id INT,
  clase_numero INT,
  tipo_imagen ENUM('dibujo', 'foto', 'tabla', 'ejemplo', 'otro'),
  ruta_imagen VARCHAR(255) NOT NULL,
  descripcion TEXT,
  ordenamiento INT,
  fecha_carga TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (planificacion_id) REFERENCES planificaciones(id) ON DELETE CASCADE,
  FOREIGN KEY (actividad_id) REFERENCES actividades(id) ON DELETE SET NULL
);
```

### 5.3 Nueva tabla: `adecuaciones_curriculares`
```sql
CREATE TABLE adecuaciones_curriculares (
  id INT PRIMARY KEY AUTO_INCREMENT,
  planificacion_original_id INT NOT NULL,
  tipo_adaptacion ENUM('estudiantes_especiales', 'bajo_nivel') NOT NULL,
  titulo VARCHAR(255),
  objetivos_adaptados JSON,
  contenidos_adaptados JSON,
  actividades_adaptadas JSON,
  notas_diferenciacion TEXT,
  fecha_generacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (planificacion_original_id) REFERENCES planificaciones(id) ON DELETE CASCADE
);
```

---

## 6. CAMBIOS EN TIPOS (src/types.ts)

```typescript
// Nueva interfaz para documentos
export interface DocumentoBibliorafico {
  id: string;
  tipo: 'docx' | 'pdf' | 'imagen' | 'url';
  nombre: string;
  ruta?: string;
  url?: string;
  contenidoExtraido?: string;
  marcosCurriculares?: {
    metas: string[];
    contenidos: string[];
    progresiones: string[];
    aprendizajes: string[];
    indicadores: string[];
  };
  fechaCarga: string;
}

// Nueva interfaz para imágenes de clase
export interface ImagenClase {
  id: string;
  actividadId?: string;
  claseNumero: number;
  tipo: 'dibujo' | 'foto' | 'tabla' | 'ejemplo' | 'otro';
  ruta: string;
  descripcion?: string;
  ordenamiento: number;
}

// Nueva interfaz para adecuaciones
export interface AdecuacionCurricular {
  id: string;
  planificacionOriginalId: string;
  tipo: 'estudiantes_especiales' | 'bajo_nivel';
  titulo: string;
  objetivos: string[];
  contenidos: {
    conceptual: string;
    procedimental: string;
    actitudinal: string;
  };
  actividades: Activity[];
  notasDiferenciacion: string;
}

// Extender Planification
export interface Planification {
  // ... campos existentes ...
  documentos?: DocumentoBibliorafico[];
  imagenesClases?: ImagenClase[];
  adecuaciones?: AdecuacionCurricular[];
  modeloOrganizativo?: 'unidad' | 'proyecto' | 'secuencia' | 'taller';
  metasAlineadas?: string[];
}
```

---

## 7. FLUJO DE USUARIO (Rediseñado)

### Actual (PlannerCreatorView)
```
1. Escribir tema → 2. Click "Sugerir por IA" → 3. Llenar campos → 4. Guardar
```

### Nuevo (CopilotoIAFlow)
```
1. Seleccionar modelo organizativo (Unidad/Proyecto/Secuencia/Taller)
   ↓
2. Cargar documentos (.docx, PDF, imágenes, URLs drive)
   ↓
3. Sistema analiza marcos curriculares estándar del drive
   ↓
4. Alinea documentos + modelo + marco → genera estructura
   ↓
5. Por cada clase: cargar imágenes relevantes (galería)
   ↓
6. Generar automáticamente:
   - Planificación estándar
   - Versión para estudiantes especiales
   - Versión para bajo nivel educativo
   ↓
7. Guardar/descargar/compartir
```

---

## 8. INTEGRACIÓN CON App.tsx

### Cambio actual
```tsx
{activePlannerView === 'copilot' && (
  <PlannerCreatorView ... />
)}
```

### Nuevo
```tsx
{activePlannerView === 'copilot' && (
  <CopilotoIAFlow
    onComplete={(plan, adaptaciones) => {
      // Guardar plan + adecuaciones
      // Actualizar vista
    }}
    onCancel={() => setActivePlannerView('selector')}
  />
)}
```

---

## 9. PRIORIDADES DE IMPLEMENTACIÓN

### Fase A: MVP (Semana 1-2)
- ✅ Fase 1: Selector de modelo organizativo
- ✅ Fase 2: Carga de documentos (.docx, PDF)
- ✅ Componente básico de preview
- ✅ API de análisis de documentos

### Fase B: Integración (Semana 3)
- ✅ Fase 3: Alineación automática
- ✅ Fase 4: Galería de imágenes básica
- ✅ APIs de Google Drive (fetch curriculum)

### Fase C: Adecuaciones (Semana 4)
- ✅ Fase 5: Generación de adecuaciones
- ✅ APIs LLM para adaptaciones
- ✅ Preview y descarga de adecuaciones

### Fase D: Refinamientos (Semana 5+)
- ✅ OCR para imágenes
- ✅ URL de Google Drive parsing
- ✅ Caché y performance

---

## 10. DEPENDENCIAS EXTERNAS

### APIs
- **Google Drive API**: Autenticación OAuth2 + lectura de documentos
- **Gemini/OpenAI API**: Análisis de documentos, generación de adecuaciones
- **Documentación**: python-docx, fpdf2, pytesseract

### NPM Packages
- `react-dropzone` - Drag-drop de archivos
- `react-pdf` - Visor de PDFs
- `zustand` - State management para el flujo de fases
- `recharts` - Gráficos de alineación

---

## 11. CONSIDERACIONES TÉCNICAS

### Performance
- Lazy load de componentes por fase
- Caché de marcos curriculares
- Procesamiento de documentos en backend (no frontend)

### Seguridad
- Validación de tipos MIME
- Límite de tamaño de archivos (50MB)
- Autenticación para Google Drive
- Rate limiting en APIs

### UX
- Indicador de progreso por fase
- Mensajes de error claros
- Opción de "guardar borrador" en cada fase
- Vista previa de resultado final antes de guardar

---

## 12. ROADMAP

| Tarea | Prioridad | Estimado | Dependencias |
|-------|-----------|----------|--------------|
| Crear CopilotoIAFlow.tsx | P0 | 4h | - |
| Fase 1: Selector modelo | P0 | 2h | CopilotoIAFlow |
| Fase 2: Upload documentos | P0 | 6h | API upload |
| API: /documents/upload | P0 | 4h | DB schema |
| Fase 3: Alignment engine | P1 | 8h | API analyze |
| API: /alignment/generate | P1 | 6h | Gemini API |
| API: /drive/fetch-curriculum | P1 | 4h | Google Drive API |
| Fase 4: Image gallery | P1 | 4h | DB schema |
| Fase 5: Adaptations gen | P2 | 6h | LLM integration |
| API: /adaptations/generate | P2 | 4h | LLM API |
| Testing + refinamientos | P2 | 8h | Todas |

---

## 13. PRÓXIMOS PASOS

1. **Aprobación del plan**: Validar con stakeholders
2. **Setup de infraestructura**: Google Drive API, Gemini API keys
3. **Iniciar Fase A: MVP**
   - Crear CopilotoIAFlow.tsx
   - Implementar Fase 1 y 2
   - Crear APIs backend básicas
4. **Testing iterativo**: Validar con usuarios reales
5. **Expansión gradual**: Fases B, C, D

---

**Documento Preparado Por**: GitHub Copilot  
**Para Revisión y Aprobación**
