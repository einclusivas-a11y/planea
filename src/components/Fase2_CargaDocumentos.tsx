import React, { useCallback, useState } from 'react';
import { Upload, X, Loader2, CheckCircle2, AlertCircle, FileText, Image as ImageIcon } from 'lucide-react';
import { DocumentoBibliorafico, MarcosCurriculares } from '../types';

interface Fase2Props {
  documentos: DocumentoBibliorafico[];
  isLoading: boolean;
  onDocumentosChange: (documentos: DocumentoBibliorafico[]) => void;
  onMarcosExtracted: (marcos: MarcosCurriculares) => void;
}

export default function Fase2_CargaDocumentos({
  documentos,
  isLoading,
  onDocumentosChange,
  onMarcosExtracted
}: Fase2Props) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const tiposSoportados = ['.docx', '.pdf', '.jpg', '.png', '.jpeg', 'URL Google Drive'];

  // Validar tipos de archivo
  const validarArchivo = (file: File): boolean => {
    const tiposValidos = [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/jpg'
    ];

    if (!tiposValidos.includes(file.type)) {
      setUploadError(`Tipo de archivo no soportado: ${file.name}`);
      return false;
    }

    if (file.size > 50 * 1024 * 1024) {
      setUploadError(`Archivo muy grande: ${file.name} (máx 50MB)`);
      return false;
    }

    return true;
  };

  // Manejar drop de archivos
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      setUploadError(null);

      const files = Array.from(e.dataTransfer.files);
      procesarArchivos(files);
    },
    []
  );

  // Manejar selección de archivos
  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.currentTarget.files || []);
      setUploadError(null);
      procesarArchivos(files);
    },
    []
  );

  // Procesar archivos
  const procesarArchivos = (files: File[]) => {
    const archivosValidos: DocumentoBibliorafico[] = [];

    files.forEach((file) => {
      if (validarArchivo(file)) {
        // Crear documento en memoria (en producción iría al backend)
        const nuevoDocumento: DocumentoBibliorafico = {
          id: `doc-${Date.now()}-${Math.random()}`,
          tipo: obtenerTipo(file),
          nombre: file.name,
          ruta: URL.createObjectURL(file), // URL temporal
          fechaCarga: new Date().toISOString(),
          contenidoExtraido: '' // Será llenado después de procesar
        };
        archivosValidos.push(nuevoDocumento);
      }
    });

    if (archivosValidos.length > 0) {
      onDocumentosChange([...documentos, ...archivosValidos]);
    }
  };

  // Obtener tipo de documento
  const obtenerTipo = (file: File): 'docx' | 'pdf' | 'imagen' | 'url' => {
    if (file.type.includes('word')) return 'docx';
    if (file.type.includes('pdf')) return 'pdf';
    if (file.type.includes('image')) return 'imagen';
    return 'url';
  };

  // Eliminar documento
  const handleEliminarDocumento = (id: string) => {
    onDocumentosChange(documentos.filter(doc => doc.id !== id));
  };

  // Analizar documentos (simular)
  const handleAnalizarDocumentos = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      // Simular análisis - en producción llamaría a /api/documents/analyze
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock de marcos extraídos
      const marcosSimulados: MarcosCurriculares = {
        metas: [
          'Que el estudiante comprenda los conceptos fundamentales',
          'Que desarrolle habilidades prácticas aplicables',
          'Que adquiera autonomía en el aprendizaje'
        ],
        contenidos: [
          'Introducción al tema',
          'Conceptos clave',
          'Aplicaciones prácticas',
          'Análisis crítico'
        ],
        progresiones: [
          'Nivel inicial: Reconocimiento',
          'Nivel intermedio: Comprensión',
          'Nivel avanzado: Análisis y síntesis'
        ],
        aprendizajes: [
          'Aprendizaje conceptual del tema',
          'Desarrollo de habilidades procedimentales',
          'Formación de actitudes positivas'
        ],
        indicadores: [
          'Identifica conceptos clave',
          'Aplica conceptos en contextos reales',
          'Analiza críticamente información',
          'Comunica ideas con claridad'
        ]
      };

      onMarcosExtracted(marcosSimulados);
    } catch (error) {
      setUploadError('Error al analizar documentos');
    } finally {
      setIsAnalyzing(false);
    }
  }, [onMarcosExtracted]);

  return (
    <div className="space-y-6">
      {/* Instrucciones */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          Carga documentos bibliográficos (Word, PDF, imágenes o URL de Google Drive) que serán analizados automáticamente para extraer objetivos, contenidos e indicadores curriculares.
        </p>
      </div>

      {/* Errores */}
      {uploadError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{uploadError}</p>
        </div>
      )}

      {/* Zona de Drop */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all ${
          dragActive
            ? 'border-[#00346f] bg-blue-50'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400'
        }`}
      >
        <input
          type="file"
          multiple
          accept=".docx,.pdf,.jpg,.jpeg,.png"
          onChange={handleFileSelect}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />

        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
        <h3 className="font-bold text-slate-900 mb-1">Arrastra documentos aquí</h3>
        <p className="text-sm text-slate-600 mb-4">o haz clic para seleccionar archivos</p>

        <div className="flex flex-wrap justify-center gap-2">
          {tiposSoportados.map((tipo) => (
            <span
              key={tipo}
              className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs text-slate-600"
            >
              {tipo}
            </span>
          ))}
        </div>
      </div>

      {/* Lista de documentos */}
      {documentos.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900">Documentos cargados ({documentos.length})</h3>
          <div className="space-y-2">
            {documentos.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 group hover:border-slate-300 transition-all">
                <div className="flex items-center gap-3 flex-1">
                  {doc.tipo === 'docx' && <FileText className="w-5 h-5 text-blue-500" />}
                  {doc.tipo === 'pdf' && <FileText className="w-5 h-5 text-red-500" />}
                  {doc.tipo === 'imagen' && <ImageIcon className="w-5 h-5 text-green-500" />}
                  {doc.tipo === 'url' && <Upload className="w-5 h-5 text-purple-500" />}

                  <div className="flex-1">
                    <p className="font-semibold text-sm text-slate-900">{doc.nombre}</p>
                    <p className="text-xs text-slate-500">
                      {doc.tipo.toUpperCase()} • {new Date(doc.fechaCarga).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleEliminarDocumento(doc.id)}
                  className="p-1 hover:bg-red-100 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Botón de análisis */}
      {documentos.length > 0 && (
        <button
          onClick={handleAnalizarDocumentos}
          disabled={isAnalyzing}
          className="w-full py-3 bg-gradient-to-r from-[#00346f] to-[#0050d8] text-white rounded-lg font-bold hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analizando documentos...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Analizar y Extraer Marcos Curriculares
            </>
          )}
        </button>
      )}

      {/* Consejo */}
      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
        <p className="text-sm text-emerald-900 font-medium mb-2">💡 Consejo:</p>
        <p className="text-sm text-emerald-800">
          Para mejores resultados, carga documentos que contengan información sobre objetivos curriculares, contenidos temáticos, indicadores de logro y progresiones de aprendizaje.
        </p>
      </div>
    </div>
  );
}
