import React, { useState, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { CopilotoFormData, DocumentoBibliorafico, MarcosCurriculares, ModeloOrganizativo, ImagenClase, AdecuacionCurricular, Activity } from '../types';
import Fase1_ModeloOrganizativo from './Fase1_ModeloOrganizativo';
import Fase2_CargaDocumentos from './Fase2_CargaDocumentos';
import Fase3_AlignmentEngine from './Fase3_AlignmentEngine';
import { Fase4_ImageGallery } from './Fase4_ImageGallery';
import { Fase5_AdaptationsGenerator } from './Fase5_AdaptationsGenerator';

interface CopilotoIAFlowProps {
  onComplete: (formData: CopilotoFormData) => void;
  onCancel: () => void;
}

type CopilotoPhase = 1 | 2 | 3 | 4 | 5;

export default function CopilotoIAFlow({ onComplete, onCancel }: CopilotoIAFlowProps) {
  const [currentPhase, setCurrentPhase] = useState<CopilotoPhase>(1);
  const [formData, setFormData] = useState<CopilotoFormData>({
    documentos: [],
    marcos: undefined,
    imagenesClases: [],
    adecuaciones: []
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const phaseLabels: Record<CopilotoPhase, string> = {
    1: 'Modelo Organizativo',
    2: 'Documentos Bibliográficos',
    3: 'Alineación Automática',
    4: 'Elementos Gráficos',
    5: 'Adecuaciones'
  };

  const phaseDescriptions: Record<CopilotoPhase, string> = {
    1: 'Elige la estructura de tu planificación',
    2: 'Carga documentos para análisis automático',
    3: 'Alineación con marcos curriculares',
    4: 'Integra imágenes para cada clase',
    5: 'Genera adecuaciones automáticas'
  };

  const handleNext = useCallback(async () => {
    setErrors([]);

    // Validaciones por fase
    if (currentPhase === 1) {
      if (!formData.modeloOrganizativo) {
        setErrors(['Debes seleccionar un modelo organizativo']);
        return;
      }
    }

    if (currentPhase === 2) {
      if (formData.documentos.length === 0) {
        setErrors(['Debes cargar al menos un documento']);
        return;
      }
    }

    // Avanzar a siguiente fase
    if (currentPhase < 5) {
      setCurrentPhase((currentPhase + 1) as CopilotoPhase);
    } else {
      // Finalizar: asegurar campos mínimos antes de devolver datos al padre
      const enrichedForm = {
        ...formData,
        // campos que el backend espera
        titulo: formData.titulo || 'Planificación generada por Copiloto IA',
        subject: formData.subject || (formData as any).departamento || 'General',
        level: formData.level || (formData as any).grado || 'Intermedio'
      };
      onComplete(enrichedForm);
    }
  }, [currentPhase, formData, onComplete]);

  const handleBack = useCallback(() => {
    if (currentPhase > 1) {
      setCurrentPhase((currentPhase - 1) as CopilotoPhase);
      setErrors([]);
    }
  }, [currentPhase]);

  const handleModeloSelected = (modelo: ModeloOrganizativo) => {
    setFormData(prev => ({
      ...prev,
      modeloOrganizativo: modelo
    }));
  };

  const handleDocumentosUpdated = (documentos: DocumentoBibliorafico[]) => {
    setFormData(prev => ({
      ...prev,
      documentos
    }));
  };

  const handleMarcosUpdated = (marcos: MarcosCurriculares) => {
    setFormData(prev => ({
      ...prev,
      marcos
    }));
  };

  const handleAlignmentGenerated = (result: { objetivos: string[]; contenidos: { conceptual: string; procedimental: string; actitudinal: string }; actividades: string[]; metasAlineadas?: string[] }) => {
    setFormData(prev => ({
      ...prev,
      objetivos: result.objetivos,
      contenidos: result.contenidos,
      actividades: result.actividades.map((a, idx) => ({ id: `${Date.now()}-${idx}`, title: a, duration: '', description: a })),
      // store metas alineadas for later reference
      marcos: prev.marcos ? { ...prev.marcos, metasAlineadas: result.metasAlineadas || [] } as MarcosCurriculares : prev.marcos
    }));
  };

  const handleImagenesUpdated = (imagenes: ImagenClase[]) => {
    setFormData(prev => ({
      ...prev,
      imagenesClases: imagenes
    }));
  };

  const handleAdecuacionesUpdated = (adecuaciones: AdecuacionCurricular[]) => {
    setFormData(prev => ({
      ...prev,
      adecuaciones
    }));
  };

  const handleGenerarAdecuaciones = (tipos: ('estudiantes_especiales' | 'bajo_nivel')[]) => {
    setIsLoading(true);
    // Simular generación de adecuaciones con IA
    setTimeout(() => {
      const nuevasAdecuaciones: AdecuacionCurricular[] = tipos.map(tipo => ({
        id: Date.now() + Math.random(),
        planificacion_original_id: 0,
        tipo_adaptacion: tipo,
        titulo: `Adecuación para ${tipo === 'estudiantes_especiales' ? 'Estudiantes Especiales' : 'Bajo Nivel Académico'}`,
        objetivos_adaptados: formData.objetivos ? formData.objetivos.slice() : [],
        contenidos_adaptados: {
          conceptual: formData.contenidos?.conceptual || 'Contenidos conceptuales adaptados',
          procedimental: 'Actividades prácticas simplificadas',
          actitudinal: 'Valores y actitudes reforzadas'
        },
        actividades_adaptadas: ['Actividad 1 adaptada', 'Actividad 2 adaptada', 'Actividad 3 adaptada'],
        notas_diferenciacion: 'Se han adaptado los objetivos y actividades considerando el nivel del estudiante.',
        fecha_generacion: new Date(),
        generado_por: 'copiloto_ia'
      }));
      handleAdecuacionesUpdated(nuevasAdecuaciones);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00346f] to-[#002450] rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 font-display">Copiloto Curricular IA</h1>
                <p className="text-xs text-slate-500">Fase {currentPhase} de 5: {phaseLabels[currentPhase]}</p>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="text-slate-500 hover:text-slate-900 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            {(Object.keys(phaseLabels) as unknown as CopilotoPhase[]).map((phase) => (
              <div key={phase} className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    phase < currentPhase
                      ? 'bg-emerald-500 text-white'
                      : phase === currentPhase
                      ? 'bg-[#00346f] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {phase < currentPhase ? <CheckCircle2 className="w-5 h-5" /> : phase}
                </div>
                <span className="text-[10px] font-bold text-slate-600 mt-1 text-center leading-tight">
                  {phaseLabels[phase]}
                </span>
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00346f] to-[#0050d8] transition-all duration-300"
              style={{ width: `${(currentPhase / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Errors */}
        {errors.length > 0 && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              {errors.map((error, idx) => (
                <p key={idx} className="text-sm text-red-700 font-medium">
                  {error}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Phase Content */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 font-display">{phaseLabels[currentPhase]}</h2>
            <p className="text-sm text-slate-600 mt-2">{phaseDescriptions[currentPhase]}</p>
          </div>

          {currentPhase === 1 && (
            <Fase1_ModeloOrganizativo
              selected={formData.modeloOrganizativo}
              onSelect={handleModeloSelected}
            />
          )}

          {currentPhase === 2 && (
            <Fase2_CargaDocumentos
              documentos={formData.documentos}
              isLoading={isLoading}
              onDocumentosChange={handleDocumentosUpdated}
              onMarcosExtracted={handleMarcosUpdated}
            />
          )}

          {currentPhase === 3 && (
            <Fase3_AlignmentEngine
              documentos={formData.documentos}
              marcos={formData.marcos}
              modeloOrganizativo={formData.modeloOrganizativo}
              onAligned={handleAlignmentGenerated}
              onNext={handleNext}
              onPrevious={handleBack}
            />
          )}

          {currentPhase === 4 && (
            <Fase4_ImageGallery
              imagenesClases={formData.imagenesClases || []}
              onImagenesChange={handleImagenesUpdated}
              onNext={handleNext}
              onPrevious={handleBack}
            />
          )}

          {currentPhase === 5 && (
            <Fase5_AdaptationsGenerator
              adecuaciones={formData.adecuaciones || []}
              isGenerating={isLoading}
              onGenerarAdecuaciones={handleGenerarAdecuaciones}
              onNext={handleNext}
              onPrevious={handleBack}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentPhase === 1}
            className="flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-bold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>

          <button
            onClick={handleNext}
            disabled={isLoading}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#00346f] to-[#0050d8] text-white rounded-lg font-bold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {currentPhase === 5 ? 'Finalizar' : 'Siguiente'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
