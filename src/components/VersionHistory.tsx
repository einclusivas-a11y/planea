import React, { useState } from 'react';
import { PlanEstudio, VersionInfo } from '../types';
import { VERSIONES_HISTORIAL } from '../data';
import { 
  ArrowLeft, 
  FileText, 
  RotateCcw, 
  BookOpen, 
  CheckCircle2, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';

interface VersionHistoryProps {
  currentPlan: PlanEstudio;
  pastPlan: PlanEstudio;
  onRestore: (plan: PlanEstudio) => void;
  onGoBack: () => void;
  selectedSubject: 'celulas' | 'logica';
  setSelectedSubject: (subj: 'celulas' | 'logica') => void;
}

export const VersionHistory: React.FC<VersionHistoryProps> = ({
  currentPlan,
  pastPlan,
  onRestore,
  onGoBack,
  selectedSubject,
  setSelectedSubject
}) => {
  const [selectedVersionId, setSelectedVersionId] = useState<string>('v3.2');
  const [hoveredVersion, setHoveredVersion] = useState<VersionInfo | null>(null);
  const [showTooltip, setShowTooltip] = useState<boolean>(false);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });
  const [restoredMessage, setRestoredMessage] = useState<string | null>(null);

  const handleMouseEnter = (event: React.MouseEvent, version: VersionInfo) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltipPos({
      top: rect.top + window.scrollY,
      left: rect.right + 12
    });
    setHoveredVersion(version);
    setShowTooltip(true);
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  const handleRestoreClick = () => {
    onRestore(pastPlan);
    setRestoredMessage('La versión seleccionada ha sido restaurada con éxito como borrador activo!');
    setTimeout(() => {
      setRestoredMessage(null);
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9ff] text-[#111c2d] font-inter">
      {/* Top Header */}
      <header className="flex justify-between items-center w-full px-8 h-16 bg-white border-b border-[#c2c6d3] shadow-[0px_4px_20px_rgba(0,0,0,0.03)] sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button 
            onClick={onGoBack}
            className="p-2 hover:bg-[#f0f3ff] rounded-full transition-colors cursor-pointer"
            id="btn_back_history"
          >
            <ArrowLeft className="w-5 h-5 text-[#00346f]" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-xl font-montserrat font-bold text-[#00346f] tracking-tight">
              Historial de Versiones
            </h2>
            <p className="text-xs text-[#737783] md:hidden">
              Asignatura: {currentPlan.materia}
            </p>
          </div>
        </div>

        {/* Plan switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#737783] hidden md:inline">
              Materia de Diagnóstico:
            </span>
            <select 
              value={selectedSubject} 
              onChange={(e) => setSelectedSubject(e.target.value as 'celulas' | 'logica')}
              className="bg-white border border-[#c2c6d3] text-xs font-semibold rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00346f]"
            >
              <option value="celulas">Ciencias Naturales - 8vo Biol.</option>
              <option value="logica">Lógica Formal - 3ero Sec.</option>
            </select>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <span className="text-xs text-[#737783] font-medium border-l border-[#c2c6d3] pl-4">
              Planificación activa: <span className="font-semibold text-[#111c2d]">{currentPlan.materia} - {currentPlan.grado}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
        {/* Left Side: Version list */}
        <section className="w-full md:w-80 border-r border-[#c2c6d3] bg-white flex flex-col shrink-0">
          <div className="p-4 border-b border-[#c2c6d3]">
            <h3 className="text-sm font-bold text-[#00346f] uppercase tracking-wider mb-1">
              Versiones Guardadas
            </h3>
            <p className="text-xs text-[#737783]">
              Pasa el cursor para ver explicaciones. Selecciona para simular comparación.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Version items */}
            {VERSIONES_HISTORIAL.map((item) => {
              const isSelected = item.version === 'v4.0' || (item.version === selectedVersionId);
              const isActiveVersion = item.version === 'v4.0';
              
              return (
                <div 
                  key={item.version}
                  onClick={() => {
                    if (item.version !== 'v4.0') {
                      setSelectedVersionId(item.version);
                    }
                  }}
                  onMouseEnter={(e) => handleMouseEnter(e, item)}
                  onMouseLeave={handleMouseLeave}
                  className={`p-4 border-b border-[#c2c6d3]/30 cursor-pointer transition-all relative ${
                    isActiveVersion 
                      ? 'bg-[#e7eeff] border-l-4 border-[#00346f]'
                      : item.version === selectedVersionId
                      ? 'bg-[#f0f3ff] border-l-4 border-[#505f76] font-medium'
                      : 'hover:bg-[#f9f9ff]'
                  }`}
                  id={`version-card-${item.version}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-sm font-bold ${isActiveVersion ? 'text-[#00346f]' : 'text-[#111c2d]'}`}>
                      {isActiveVersion ? 'Versión Actual (v4.0)' : `Versión ${item.version}`}
                    </span>
                    {isActiveVersion && (
                      <span className="text-[10px] bg-[#00346f] text-white px-2 py-0.5 rounded-full font-bold tracking-wider">
                        ACTUAL
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#737783] mb-2">{item.fecha}</p>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white font-bold ${
                      item.avatarChar === 'D' ? 'bg-[#00346f]' : item.avatarChar === 'M' ? 'bg-[#505f76]' : 'bg-amber-600'
                    }`}>
                      {item.avatarChar}
                    </div>
                    <span className="text-xs font-semibold text-[#424751]">{item.autor}</span>
                  </div>

                  <p className="text-xs italic text-[#737783] truncate pr-4">
                    {item.comentario}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-[#f0f3ff]/50 border-t border-[#c2c6d3]/40 text-xs text-[#737783] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#00346f] flex-shrink-0" />
            <span>Comparando la versión {selectedVersionId} con el borrador {currentPlan.version}.</span>
          </div>
        </section>

        {/* Right Side: Detailed interactive comparison sheets */}
        <section className="flex-1 flex flex-col bg-[#f9f9ff] overflow-y-auto">
          {/* Toast feedback messages */}
          {restoredMessage && (
            <div className="mx-6 mt-4 p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs font-medium animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{restoredMessage}</span>
            </div>
          )}

          {/* Actions Bar */}
          <div className="px-8 py-4 bg-white border-b border-[#c2c6d3] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#f0f3ff] rounded-lg text-xs font-bold text-[#00346f]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Comparando v{selectedVersionId} con v4.0 (Borrador Actual)
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => alert(`El PDF de la planificación de ${currentPlan.materia} ha sido enviado a tu bandeja de descargas simulatdoras.`)}
                className="flex items-center gap-2 px-4 py-2 border border-[#00346f] text-[#00346f] hover:bg-[#00346f]/5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Descargar PDF
              </button>
              
              <button 
                onClick={handleRestoreClick}
                className="flex items-center gap-2 px-4 py-2 bg-[#00346f] hover:bg-[#004a99] text-white rounded-lg shadow-sm text-xs font-bold transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Restaurar v{selectedVersionId}
              </button>
            </div>
          </div>

          {/* Scrollable document wrapper */}
          <div className="flex-1 px-4 py-8 md:p-12">
            <div className="max-w-[800px] mx-auto bg-white p-6 md:p-12 shadow-[0px_4px_25px_rgba(0,0,0,0.04)] border border-[#d8e3fb] rounded-lg">
              
              {/* Document Header block */}
              <div className="mb-8 pb-6 border-b border-[#c2c6d3]">
                <h4 className="text-xs font-bold text-[#00346f] uppercase tracking-widest mb-3">
                  Planificación de Unidad Didáctica
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#424751]">Asignatura:</p>
                    <p className="text-sm font-bold text-[#111c2d]">{currentPlan.materia}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#424751]">Grado:</p>
                    <p className="text-sm font-bold text-[#111c2d]">{currentPlan.grado}</p>
                  </div>
                </div>
              </div>

              {/* Dynamic comparison matching screenshot based on subject */}
              {selectedSubject === 'celulas' ? (
                <>
                  {/* CELLS SECTION 1: OBJETIVOS */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Objetivos de Aprendizaje
                      </h5>
                      <span className="text-[10px] font-bold text-[#43474b] bg-[#dfe3e7] px-2.5 py-1 rounded">
                        1 cambio detectado
                      </span>
                    </div>
                    <div className="space-y-3 text-sm text-[#424751] leading-relaxed">
                      <p>1. Comprender la estructura celular y sus funciones fundamentales en los organismos vivos.</p>
                      
                      <p className="p-1 rounded transition-colors hover:bg-slate-50">
                        2. Identificar la diferencia entre células procariotas y eucariotas{' '}
                        <span className="diff-removed">usando microscopio óptico</span>{' '}
                        <span className="diff-added">mediante el uso de simuladores virtuales y microscopía digital avanzada</span>.
                      </p>
                      
                      <p>3. Analizar la importancia de la biotecnología en la salud humana actual.</p>
                    </div>
                  </div>

                  {/* CELLS SECTION 2: METODOLOGIA */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                       <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Metodología y Actividades
                      </h5>
                      <span className="text-[10px] font-bold text-[#ba1a1a] bg-[#ffdad6] px-2.5 py-1 rounded">
                        Sección modificada significativamente
                      </span>
                    </div>

                    <div className="bg-[#f0f3ff] p-5 rounded-lg border-l-4 border-[#00346f] space-y-3">
                      <div className="mb-2">
                        <span className="text-[10px] font-bold text-[#00346f] bg-[#d0e1fb] px-2.5 py-1 rounded">
                          Actividad: Laboratorio de Células
                        </span>
                      </div>
                      
                      <div className="space-y-3 text-sm text-[#424751] leading-relaxed">
                        <div>
                          <p className="text-xs font-bold text-[#991b1b] mb-1">Anterior (v{selectedVersionId}):</p>
                          <span className="diff-removed block w-full">
                            Los estudiantes dibujarán en sus cuadernos lo observado en las placas preparadas.
                          </span>
                        </div>
                        
                        <div>
                          <p className="text-xs font-bold text-[#065f46] mb-1">Actual (v4.0):</p>
                          <span className="diff-added block w-full">
                            Los estudiantes crearán un modelo 3D digital utilizando herramientas de modelado web para representar los organelos celulares, facilitando la comprensión espacial que el dibujo tradicional no permite.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CELLS SECTION 3: RECURSOS */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Recursos Didácticos
                      </h5>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-sm text-[#424751]">
                      <li>Manual de laboratorio (v2023)</li>
                      <li>
                        <span className="diff-added">Suscripción a Plataforma BioDigital</span>
                      </li>
                      <li>Kits de extracción de ADN</li>
                      <li>
                        <span className="diff-removed">Proyector de diapositivas</span>{' '}
                        <span className="diff-added">Pantalla Interactiva UHD</span>
                      </li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  {/* LOGIC REPLICA SECTION 1 */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Objetivos de Aprendizaje
                      </h5>
                      <span className="text-[10px] font-bold text-[#43474b] bg-[#dfe3e7] px-2.5 py-1 rounded">
                        2 cambios detectados
                      </span>
                    </div>
                    <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                      <p>
                        <strong>Objetivo General:</strong> {currentPlan.objetivoGeneral}
                      </p>
                      
                      <div className="space-y-1 pl-4 border-l-2 border-slate-200 mt-3">
                        <p className="text-xs font-bold text-slate-400">Objetivo Especial 1:</p>
                        <p>1. <span className="diff-removed">Identificar falacias utilizando fotocopias</span>. <span className="diff-added">Identificar y clasificar falacias formales e informales en discursos políticos de actualidad social</span>.</p>
                      </div>

                      <div className="space-y-1 pl-4 border-l-2 border-slate-200 mt-2">
                        <p className="text-xs font-bold text-slate-400">Objetivo Especial 2:</p>
                        <p>2. <span className="diff-removed">Copiado y resolución en la pizarra de tablas de verdad analógicas</span>. <span className="diff-added">Construir tablas de verdad analógicas e interactivas para evaluar la validez de enunciados complejos</span>.</p>
                      </div>

                      <p>3. {currentPlan.objetivosEspecificos[2] || 'Diseñar modelos lógicos booleanos aplicados a la resolución de dilemas éticos estructurados.'}</p>
                    </div>
                  </div>

                  {/* LOGIC REPLICA SECTION 2 */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Secuencias de Inicio y Cierre (Actividades)
                      </h5>
                      <span className="text-[10px] font-bold text-[#ba1a1a] bg-[#ffdad6] px-2.5 py-1 rounded">
                        Fases reestructuradas
                      </span>
                    </div>

                    <div className="bg-[#f0f3ff] p-5 rounded-lg border-l-4 border-[#00346f] space-y-4">
                      <span className="text-[10px] font-bold text-[#00346f] bg-[#d0e1fb] px-2.5 py-1 rounded">
                        Fase de Inicio: El Dilema del Tranvía
                      </span>
                      
                      <div className="text-sm text-slate-700 space-y-2">
                        <p className="diff-removed block">
                          [Lectura estática] Lectura en papel del dilema y responder preguntas escritas en la libreta.
                        </p>
                        <p className="diff-added block">
                          [Análisis interactivo] Se presenta el dilema ético del tranvía mediante un video interactivo y simulación de flujos dialécticos en grupos de 4.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* LOGIC REPLICA SECTION 3 */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-lg font-montserrat font-bold text-[#00346f]">
                        Recursos de Apoyo y Evaluación
                      </h5>
                    </div>
                    <div className="text-sm text-slate-700 space-y-2">
                      <p><strong>Instrumento de Evaluación:</strong></p>
                      <p className="pl-4">
                        Baseline: <span className="diff-removed">ESCALA ESTIMATIVA</span> {' '}
                        &rarr; Actualización: <span className="diff-added">{currentPlan.instrumentoSugerido}</span>
                      </p>
                      <p className="mt-4"><strong>Recursos Digitales:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        {currentPlan.recursosDigitales.map((rec, i) => (
                          <li key={i} className="text-emerald-700">{rec} <span className="text-[10px] bg-emerald-150 text-emerald-800 px-1 rounded">nuevo</span></li>
                        ))}
                        <li className="text-slate-500">Kits analógicos tradicionales</li>
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Floating Tooltip matching hover logic */}
      {showTooltip && hoveredVersion && (
        <div 
          className="fixed bg-[#263143] text-[#ecf1ff] text-xs p-3 rounded-lg shadow-xl z-50 max-w-xs transition-all duration-200 border border-slate-600 animate-fadeIn"
          style={{ 
            top: `${tooltipPos.top}px`, 
            left: `${tooltipPos.left}px` 
          }}
        >
          <div className="flex items-center gap-2 mb-1.5 border-b border-[#c2c6d3]/20 pb-1">
            <MessageSquare className="w-3.5 h-3.5 text-blue-300" />
            <span className="font-bold">Retroalimentación / Nota:</span>
          </div>
          <p className="italic">"{hoveredVersion.comentario}"</p>
          <p className="text-[10px] text-slate-400 mt-2 text-right">Por: {hoveredVersion.autor}</p>
        </div>
      )}
    </div>
  );
};
