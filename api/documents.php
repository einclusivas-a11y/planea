<?php
/**
 * PLANEA - API de Carga y Análisis de Documentos
 * POST   /api/documents/upload    → Subir documentos (Word, PDF, imágenes)
 * POST   /api/documents/analyze    → Analizar y extraer marcos curriculares
 * POST   /api/documents/ocr        → Extraer texto de imágenes (OCR)
 */

require_once __DIR__ . '/db.php';
setCORSHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'upload';
$pdo = getPDO();

// ── POST /api/documents/upload ────────────────────────────────────────
if ($method === 'POST' && $action === 'upload') {
    $auth = checkAuth();
    $userId = $auth['user_id'];

    // Validar que se recibieron archivos
    if (empty($_FILES['files'])) {
        jsonResponse(['error' => 'No files uploaded'], 400);
    }

    $files = $_FILES['files'];
    $uploadedDocs = [];
    $errors = [];

    // Crear directorio de almacenamiento si no existe
    $uploadDir = __DIR__ . '/../uploads/documentos/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    // Procesar cada archivo
    $fileCount = is_array($files['name']) ? count($files['name']) : 1;
    for ($i = 0; $i < $fileCount; $i++) {
        $fileName = is_array($files['name']) ? $files['name'][$i] : $files['name'];
        $fileType = is_array($files['type']) ? $files['type'][$i] : $files['type'];
        $fileTmp = is_array($files['tmp_name']) ? $files['tmp_name'][$i] : $files['tmp_name'];
        $fileSize = is_array($files['size']) ? $files['size'][$i] : $files['size'];
        $fileError = is_array($files['error']) ? $files['error'][$i] : $files['error'];

        // Validar errores de carga
        if ($fileError !== UPLOAD_ERR_OK) {
            $errors[] = "Error uploading $fileName";
            continue;
        }

        // Validar tipo de archivo
        $allowedTypes = [
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
            'application/pdf',
            'image/jpeg',
            'image/png',
            'image/jpg'
        ];

        if (!in_array($fileType, $allowedTypes)) {
            $errors[] = "Invalid file type for $fileName";
            continue;
        }

        // Validar tamaño (máx 50MB)
        if ($fileSize > 50 * 1024 * 1024) {
            $errors[] = "File too large: $fileName";
            continue;
        }

        // Generar nombre único
        $fileExtension = pathinfo($fileName, PATHINFO_EXTENSION);
        $uniqueName = uniqid('doc_', true) . '.' . strtolower($fileExtension);
        $filePath = $uploadDir . $uniqueName;

        // Mover archivo
        if (!move_uploaded_file($fileTmp, $filePath)) {
            $errors[] = "Failed to save $fileName";
            continue;
        }

        // Determinar tipo de documento
        $tipoDocumento = match($fileType) {
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx',
            'application/pdf' => 'pdf',
            'image/jpeg', 'image/jpg', 'image/png' => 'imagen',
            default => 'otro'
        };

        // Guardar registro en BD (sin planificacion_id aún)
        try {
            $stmt = $pdo->prepare('
                INSERT INTO documentos_planificacion
                  (usuario_id, tipo_documento, nombre_original, ruta_almacenado, fecha_carga)
                VALUES (?, ?, ?, ?, NOW())
            ');
            $stmt->execute([$userId, $tipoDocumento, $fileName, $uniqueName]);
            $docId = $pdo->lastInsertId();

            $uploadedDocs[] = [
                'id' => $docId,
                'tipo' => $tipoDocumento,
                'nombre' => $fileName,
                'ruta' => $uniqueName,
                'fechaCarga' => date('Y-m-d H:i:s')
            ];
        } catch (Exception $e) {
            $errors[] = "Database error for $fileName: " . $e->getMessage();
        }
    }

    jsonResponse([
        'success' => true,
        'uploaded' => $uploadedDocs,
        'errors' => $errors,
        'total' => count($uploadedDocs)
    ], count($uploadedDocs) > 0 ? 201 : 400);
}

// ── POST /api/documents/analyze ───────────────────────────────────────
if ($method === 'POST' && $action === 'analyze') {
    $auth = checkAuth();
    $userId = $auth['user_id'];
    $body = getRequestBody();

    // Validar IDs de documentos
    $docIds = $body['doc_ids'] ?? [];
    if (empty($docIds) || !is_array($docIds)) {
        jsonResponse(['error' => 'Missing or invalid doc_ids'], 400);
    }

    // Obtener documentos del usuario
    $placeholders = implode(',', array_fill(0, count($docIds), '?'));
    $stmt = $pdo->prepare("
        SELECT id, tipo_documento, ruta_almacenado, contenido_extraido
        FROM documentos_planificacion
        WHERE usuario_id = ? AND id IN ($placeholders)
    ");
    $stmt->execute([$userId, ...$docIds]);
    $documentos = $stmt->fetchAll();

    if (empty($documentos)) {
        jsonResponse(['error' => 'No documents found'], 404);
    }

    // Extraer texto de documentos
    $textoExtraido = '';
    $uploadDir = __DIR__ . '/../uploads/documentos/';

    foreach ($documentos as $doc) {
        $filePath = $uploadDir . $doc['ruta_almacenado'];

        // Si ya se extrajo antes, usar el contenido guardado
        if (!empty($doc['contenido_extraido'])) {
            $textoExtraido .= "\n\n" . $doc['contenido_extraido'];
            continue;
        }

        // Extraer según tipo
        $contenido = '';
        if ($doc['tipo_documento'] === 'pdf') {
            // TODO: Implementar extracción de PDF (requiere pdftotext o librería)
            $contenido = 'PDF extraction pending...';
        } elseif ($doc['tipo_documento'] === 'docx') {
            $contenido = extraerDocx($filePath);
        } elseif ($doc['tipo_documento'] === 'imagen') {
            // TODO: Implementar OCR (requiere tesseract)
            $contenido = 'Image OCR pending...';
        }

        // Guardar contenido extraído
        $updateStmt = $pdo->prepare('UPDATE documentos_planificacion SET contenido_extraido = ? WHERE id = ?');
        $updateStmt->execute([$contenido, $doc['id']]);

        $textoExtraido .= "\n\n" . $contenido;
    }

    // Procesar con Gemini/OpenAI para extraer marcos (SIMULADO por ahora)
    $marcos = procesarMarcosConIA($textoExtraido);

    jsonResponse([
        'success' => true,
        'marcos' => $marcos,
        'textoExtraido' => substr($textoExtraido, 0, 500) . '...' // Preview
    ]);
}

// ── Helpers ────────────────────────────────────────────────────────────
/**
 * Extrae texto de un archivo DOCX
 */
function extraerDocx($filePath) {
    if (!file_exists($filePath)) {
        return '';
    }

    // DOCX es un ZIP con XML
    $zip = new ZipArchive();
    if ($zip->open($filePath) === true) {
        $xml = $zip->getFromName('word/document.xml');
        $zip->close();

        // Parsear XML
        $dom = new DOMDocument();
        @$dom->loadXML($xml);

        $xpath = new DOMXPath($dom);
        $paragraphs = $xpath->query('//w:p');

        $text = '';
        foreach ($paragraphs as $paragraph) {
            $texts = $xpath->query('w:r/w:t', $paragraph);
            foreach ($texts as $t) {
                $text .= $t->nodeValue;
            }
            $text .= "\n";
        }

        return trim($text);
    }

    return '';
}

/**
 * Procesa el texto extraído con IA para obtener marcos curriculares
 * En producción, llamaría a Gemini/OpenAI API
 */
function procesarMarcosConIA($texto) {
    // MOCK: Retorna estructura de marcos curriculares
    // En producción, esto llamaría a Gemini API con un prompt específico

    return [
        'metas' => [
            'Que el estudiante comprenda los conceptos fundamentales del tema',
            'Que desarrolle habilidades prácticas aplicables',
            'Que adquiera autonomía en el proceso de aprendizaje'
        ],
        'contenidos' => [
            'Introducción y conceptos básicos',
            'Temas centrales y análisis profundo',
            'Aplicaciones prácticas y casos de estudio',
            'Reflexión crítica y conclusiones'
        ],
        'progresiones' => [
            'Nivel inicial: Reconocimiento de conceptos',
            'Nivel intermedio: Comprensión y aplicación',
            'Nivel avanzado: Análisis, síntesis y evaluación'
        ],
        'aprendizajes' => [
            'Aprendizaje conceptual sobre el tema central',
            'Desarrollo de habilidades procedimentales',
            'Formación de actitudes y valores'
        ],
        'indicadores' => [
            'Identifica correctamente los conceptos clave',
            'Aplica conceptos en contextos diversos',
            'Analiza información de forma crítica',
            'Comunica ideas de manera clara y estructurada',
            'Colabora efectivamente en espacios grupales'
        ]
    ];
}

jsonResponse(['error' => 'Invalid action or method'], 405);

// ── Función auxiliar para documentos_planificacion ──────────────────────
// Llamar en setup inicial para crear tabla si no existe
function ensureDocumentosTable() {
    global $pdo;
    try {
        $pdo->exec('
            CREATE TABLE IF NOT EXISTS documentos_planificacion (
              id INT PRIMARY KEY AUTO_INCREMENT,
              usuario_id INT NOT NULL,
              planificacion_id INT,
              tipo_documento ENUM("docx", "pdf", "imagen", "url") NOT NULL,
              nombre_original VARCHAR(255),
              ruta_almacenado VARCHAR(255),
              url_original VARCHAR(500),
              contenido_extraido LONGTEXT,
              marco_curricular JSON,
              fecha_carga TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
              FOREIGN KEY (planificacion_id) REFERENCES planificaciones(id) ON DELETE CASCADE
            )
        ');
    } catch (Exception $e) {
        // Tabla ya existe
    }
}
