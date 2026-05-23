import React, { useState } from 'react';
import { Download, Copy, CheckCircle, Zap, Users, TrendingDown } from 'lucide-react';
import { AdecuacionCurricular } from '../types';

interface Fase5Props {
  adecuaciones: AdecuacionCurricular[];
  isGenerating?: boolean;
  onGenerarAdecuaciones?: (tipos: ('estudiantes_especiales' | 'bajo_nivel')[]) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const Fase5_AdaptationsGenerator: React.FC<Fase5Props> = ({
  adecuaciones,
  isGenerating = false,
  onGenerarAdecuaciones,
  onNext,
  onPrevious,
}) => {
  const [selectedTypes, setSelectedTypes] = useState<Set<'estudiantes_especiales' | 'bajo_nivel'>>(
    new Set()
  );
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const toggleTipo = (tipo: 'estudiantes_especiales' | 'bajo_nivel') => {
    const newSet = new Set(selectedTypes);
    if (newSet.has(tipo)) {
      newSet.delete(tipo);
    } else {
      newSet.add(tipo);
    }
    setSelectedTypes(newSet);
  };

  const handleGenerarAdecuaciones = () => {
    if (selectedTypes.size === 0) {
      alert('Por favor selecciona al menos un tipo de adecuación');
      return;
    }
    onGenerarAdecuaciones?.([...selectedTypes]);
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const downloadAdecuacion = (adec: AdecuacionCurricular) => {
    const content = `
ADECUACIÓN CURRICULAR: ${adec.titulo}
Tipo: ${adec.tipo_adaptacion === 'estudiantes_especiales' ? 'Para Estudiantes Especiales' : 'Para Bajo Nivel'}
Generado: ${new Date(adec.fecha_generacion).toLocaleDateString('es-ES')}

OBJETIVOS ADAPTADOS:
${adec.objetivos_adaptados?.map((obj: string) => `• ${obj}`).join('\n') || 'Sin objetivos adaptados'}

CONTENIDOS ADAPTADOS:
Conceptual: ${adec.contenidos_adaptados?.conceptual || 'N/A'}
Procedimental: ${adec.contenidos_adaptados?.procedimental || 'N/A'}
Actitudinal: ${adec.contenidos_adaptados?.actitudinal || 'N/A'}

ACTIVIDADES ADAPTADAS:
${adec.actividades_adaptadas?.map((act: string) => `• ${act}`).join('\n') || 'Sin actividades adaptadas'}

NOTAS DE DIFERENCIACIÓN:
${adec.notas_diferenciacion || 'Sin notas adicionales'}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `adecuacion-${adec.tipo_adaptacion}-${Date.now()}.txt`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Fase 5: Generador de Adecuaciones</h2>
        <p className="text-gray-600 mt-1">
          Genera automáticamente versiones adaptadas de tu planificación para diferentes grupos de estudiantes
        </p>
      </div>

      {/* Selector de tipos */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">¿Qué adecuaciones necesitas?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Opción 1 */}
          <div
            onClick={() => toggleTipo('estudiantes_especiales')}
            className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              selectedTypes.has('estudiantes_especiales')
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-300 bg-white hover:border-purple-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${
                  selectedTypes.has('estudiantes_especiales')
                    ? 'bg-purple-500 border-purple-500'
                    : 'border-gray-300'
                }`}
              >
                {selectedTypes.has('estudiantes_especiales') && (
                  <CheckCircle className="w-4 h-4 text-white" />
                )}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Estudiantes Especiales
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Adaptación para estudiantes con NEE, discapacidad o dificultades específicas
                </p>
              </div>
            </div>
          </div>

          {/* Opción 2 */}
          <div
            onClick={() => toggleTipo('bajo_nivel')}
            className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              selectedTypes.has('bajo_nivel')
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 bg-white hover:border-green-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${
                  selectedTypes.has('bajo_nivel')
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300'
                }`}
              >
                {selectedTypes.has('bajo_nivel') && (
                  <CheckCircle className="w-4 h-4 text-white" />
                )}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-green-600" />
                  Bajo Nivel Académico
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Versión simplificada con vocabulario más accesible y actividades básicas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Botón de generación */}
        <button
          onClick={handleGenerarAdecuaciones}
          disabled={isGenerating || selectedTypes.size === 0}
          className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition ${
            isGenerating || selectedTypes.size === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
          }`}
        >
          <Zap className="w-5 h-5" />
          {isGenerating ? 'Generando adecuaciones...' : 'Generar Adecuaciones con IA'}
        </button>
      </div>

      {/* Adecuaciones generadas */}
      {adecuaciones.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Adecuaciones Generadas</h3>

          {adecuaciones.map((adec) => (
            <div key={adec.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Header de la tarjeta */}
              <div
                className={`px-6 py-4 ${
                  adec.tipo_adaptacion === 'estudiantes_especiales'
                    ? 'bg-purple-50 border-b border-purple-200'
                    : 'bg-green-50 border-b border-green-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{adec.titulo}</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {adec.tipo_adaptacion === 'estudiantes_especiales'
                        ? '👥 Para Estudiantes Especiales'
                        : '📊 Para Bajo Nivel Académico'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        copyToClipboard(
                          `Objetivos: ${adec.objetivos_adaptados?.join(', ')}`,
                          adec.id
                        )
                      }
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                      title="Copiar contenido"
                    >
                      {copiedId === adec.id ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                    <button
                      onClick={() => downloadAdecuacion(adec)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                      title="Descargar"
                    >
                      <Download className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Contenido */}
              <div className="px-6 py-4 space-y-4">
                {/* Objetivos */}
                {adec.objetivos_adaptados && Array.isArray(adec.objetivos_adaptados) && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Objetivos Adaptados</h5>
                    <ul className="space-y-1">
                      {adec.objetivos_adaptados.map((obj: string, idx: number) => (
                        <li key={idx} className="text-sm text-gray-700 flex gap-2">
                          <span className="text-blue-600">•</span> {obj}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Contenidos */}
                {adec.contenidos_adaptados && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Contenidos Adaptados</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      {adec.contenidos_adaptados.conceptual && (
                        <div className="bg-blue-50 p-3 rounded">
                          <p className="font-medium text-blue-900">Conceptual</p>
                          <p className="text-blue-800 text-xs mt-1">
                            {adec.contenidos_adaptados.conceptual}
                          </p>
                        </div>
                      )}
                      {adec.contenidos_adaptados.procedimental && (
                        <div className="bg-green-50 p-3 rounded">
                          <p className="font-medium text-green-900">Procedimental</p>
                          <p className="text-green-800 text-xs mt-1">
                            {adec.contenidos_adaptados.procedimental}
                          </p>
                        </div>
                      )}
                      {adec.contenidos_adaptados.actitudinal && (
                        <div className="bg-orange-50 p-3 rounded">
                          <p className="font-medium text-orange-900">Actitudinal</p>
                          <p className="text-orange-800 text-xs mt-1">
                            {adec.contenidos_adaptados.actitudinal}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Actividades */}
                {adec.actividades_adaptadas && Array.isArray(adec.actividades_adaptadas) && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Actividades Adaptadas</h5>
                    <ul className="space-y-1">
                      {adec.actividades_adaptadas.map((act: string, idx: number) => (
                        <li key={idx} className="text-sm text-gray-700 flex gap-2">
                          <span className="text-green-600">→</span> {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Notas */}
                {adec.notas_diferenciacion && (
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                    <h5 className="font-medium text-yellow-900 text-sm">Notas de Diferenciación</h5>
                    <p className="text-yellow-800 text-sm mt-1">{adec.notas_diferenciacion}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info box */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-gray-800">
          ✨ <strong>Generación con IA:</strong> Las adecuaciones se generan automáticamente usando
          algoritmos de IA. Puedes editarlas manualmente si lo necesitas. Guarda todo al finalizar
          para descargar un documento PDF con todas las versiones adaptadas.
        </p>
      </div>

      {/* Botones de navegación */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={onPrevious}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          ← Anterior
        </button>
        <div className="flex-1" />
        <button
          onClick={onNext}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition font-medium"
        >
          Finalizar y Guardar ✓
        </button>
      </div>
    </div>
  );
};
