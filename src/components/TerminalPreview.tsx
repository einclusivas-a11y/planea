import React, { useState } from 'react';
import { PlanEstudio } from '../types';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Download, 
  Printer, 
  Share2, 
  Trash2, 
  FileText, 
  HelpCircle, 
  Bell, 
  Terminal,
  Calculator,
  Laptop,
  Check
} from 'lucide-react';

interface TerminalPreviewProps {
  plan: PlanEstudio;
  onGoBack: () => void;
}

export const TerminalPreview: React.FC<TerminalPreviewProps> = ({
  plan,
  onGoBack
}) => {
  const [zoom, setZoom] = useState<number>(100);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [fullScan, setFullScan] = useState<boolean>(false);

  const handleZoomIn = () => {
    if (zoom < 150) setZoom(prev => prev + 10);
  };

  const handleZoomOut = () => {
    if (zoom > 70) setZoom(prev => prev - 10);
  };

  const triggerDownload = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  // Extract short name for files
  const shortSubjectName = plan.materia.split(' ').map(w => w[0]).join('').toUpperCase() || 'MAT';
  const fileName = `Guía_${shortSubjectName}_A.pdf`;

  return (
    <div className="bg-[#0a0a12] text-[#e8e0f0] font-[#body] select-none min-h-screen relative overflow-hidden pb-16">
      {/* Subtle HUD background lines */}
      <div className="absolute inset-0 hud-grid opacity-30 pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 h-16 bg-[#0f0f1a] border-b border-[#302840]">
        <div className="flex items-center gap-4">
          <img 
            alt="PLANEA Logo" 
            onClick={onGoBack}
            className="h-10 w-auto filter brightness-125 drop-shadow-[0_0_8px_rgba(255,45,120,0.5)] cursor-pointer hover:scale-105 transition-all" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd3sJ-ktQvfOyUZa6CqxtVPJIijo3Ix2TmjJB9ozx5KQDU8MYMhw2CVzYWuh2bvERuPeTYnOQJFhZzO0F0Em7s_uGhc1D5YnpD2Y1CIxAgUZCAd7-_a0YknXjzEFrND-ESGjQeeQyo3O4oxbPg31_teDrSksG-5udlvgtU9mKVyh8hlwokNlSbwYW_e3F809jQcGzs4fMPMZ2i4_iqJprx0YkTfKPZh6tgusq8MxuT9DrIfVnAx-XPOWP6X0lH3-3GDgw2TtXuJMQ"
          />
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <button 
              onClick={onGoBack} 
              className="font-space text-xs uppercase tracking-[0.2em] text-[#a098b0] hover:text-[#ff2d78] transition-all cursor-pointer"
            >
              Creador de Planes
            </button>
            <span className="font-space text-xs uppercase tracking-[0.2em] text-[#ff2d78] border-b-2 border-[#ff2d78] pb-1 font-bold">
              Biblioteca
            </span>
          </nav>

          <div className="flex items-center gap-4 text-[#00f2ff]">
            <Bell 
              onClick={() => alert('No hay nuevas alertas en el stream de terminal.')}
              className="w-5 h-5 cursor-pointer hover:scale-110 hover:text-[#ff2d78] transition-all" 
            />
            <HelpCircle 
              onClick={() => alert('Terminal de Vista Previa v2.4_F. Diseñado para autorizar descargas del plan educativo.')}
              className="w-5 h-5 cursor-pointer hover:scale-110 hover:text-[#ff2d78] transition-all" 
            />
            
            <div className="w-8 h-8 rounded-full border border-[#ff2d78] p-0.5">
              <img 
                alt="Educador" 
                className="w-full h-full rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP48ajBeE_f6LLVIg56RDcYPqjDz2K7cqDvwUiPdv_PP-zHZsTmqXqb0l4PLvobJCUYR3k76daQM7POtWeWtkujnyucK_jYV74q8O985M_vwqspplAdP6Ubk8phBv5L9kJGdNsGXroiFiEWqug-QXBW2Z8LrSlFnlw4CGlGrRFI1Ee1wSGh6_b7x1hFOy2Y-WU7PHA-CO1hbN7lzAjkDUU85zNzBa8lwoePVf5Fi61jPQNM0xNZuvQat6qVrCPpykpIp_cNkYVe2k"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="pt-24 min-h-screen max-w-[1400px] mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 relative z-10">
        
        {/* Left Side: Document Preview Canvas */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Breadcrumbs matching image 2 */}
          <nav className="flex items-center gap-3 text-[#a098b0] font-space text-[10px] uppercase tracking-[0.2em] leading-normal">
            <span onClick={onGoBack} className="cursor-pointer hover:text-[#00f2ff] transition-colors">Biblioteca</span>
            <span className="text-[#ff2d78] font-bold">//</span>
            <span className="cursor-pointer hover:text-[#00f2ff] transition-colors">Guías_Estudio</span>
            <span className="text-[#ff2d78] font-bold">//</span>
            <span className="text-[#00f2ff] font-bold tracking-widest">{fileName}.terminal</span>
          </nav>

          {/* Glowing Preview Card */}
          <div className="bg-[#111118] neon-border-pink flex flex-col rounded min-h-[750px] relative overflow-hidden">
            
            {/* HUD Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f2ff] opacity-40"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#ff2d78] opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#ff2d78] opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00f2ff] opacity-40"></div>

            {/* Inner toolbar */}
            <div className="bg-[#141422] px-6 py-4 border-b border-[#302840] flex justify-between items-center relative z-20">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="font-space text-[9px] text-[#ff2d78] uppercase tracking-widest font-bold">Data_Stream</span>
                  <span className="font-space text-xs text-[#e8e0f0] font-medium">PAG_01 / 01</span>
                </div>
                
                <div className="h-8 w-[1px] bg-[#302840]"></div>
                
                {/* Scale controls */}
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleZoomOut}
                    className="p-1 text-[#a098b0] hover:text-[#00f2ff] transition-all cursor-pointer"
                  >
                    <ZoomOut className="w-5 h-5" />
                  </button>
                  <span className="font-space text-xs text-[#00f2ff] font-bold w-16 text-center tracking-wider">
                    {zoom}%_MAG
                  </span>
                  <button 
                    onClick={handleZoomIn}
                    className="p-1 text-[#a098b0] hover:text-[#00f2ff] transition-all cursor-pointer"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div>
                <button 
                  onClick={() => setFullScan(!fullScan)}
                  className={`flex items-center gap-2 px-4 py-2 border font-space text-xs uppercase tracking-widest cursor-pointer transition-all ${
                    fullScan 
                      ? 'bg-[#00f2ff]/20 border-[#00f2ff] text-[#00f2ff]' 
                      : 'border-[#ff2d78] text-[#ff2d78] hover:bg-[#ff2d78]/10'
                  }`}
                >
                  <Maximize2 className="w-4 h-4" />
                  {fullScan ? 'Scan_Active' : 'Full_Scan'}
                </button>
              </div>
            </div>

            {/* Simulated Document content area */}
            <div className="flex-1 bg-[#050508] p-4 md:p-8 overflow-y-auto preview-scroll flex justify-center items-start">
              
              <div 
                className="bg-[#0c0c16] w-full max-w-[800px] border border-[#302840] relative p-8 md:p-12 flex flex-col gap-10 transition-transform duration-300"
                style={{ 
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'top center'
                }}
              >
                {/* Header of technical unit sheet */}
                <div className="border-b-2 border-[#ff2d78]/30 pb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[#00f2ff] font-bold mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#00f2ff] rounded-full animate-pulse"></span>
                      UNIDAD_EDUCATIVA_NEON_TOKYO
                    </div>
                    <h1 className="font-sora text-2xl font-black text-white tracking-tight leading-tight uppercase">
                      GUÍA_APRENDIZAJE: <span className="text-[#ff2d78]">{plan.materia.replace(' y ', '_').replace(' ', '_').toUpperCase()}</span>
                    </h1>
                    <p className="font-space text-[10px] text-[#a098b0] mt-1 uppercase tracking-widest">
                      NIVEL: {plan.grado.toUpperCase()} // FECHA_LOG: {plan.fechaInicio}
                    </p>
                  </div>

                  <div className="w-16 h-16 bg-[#141422] border border-[#ff2d78]/30 flex items-center justify-center shrink-0">
                    <Calculator className="w-10 h-10 text-[#ff2d78]" />
                  </div>
                </div>

                {/* Primary Content Blocks */}
                <div className="flex flex-col gap-6">
                  {/* General Objective info */}
                  <div className="bg-[#141422] p-5 border-l-4 border-[#00f2ff]">
                    <h3 className="font-space text-[10px] font-bold text-[#00f2ff] uppercase tracking-[0.2em] mb-2">
                      01. OBJETIVO_GENERAL_FLUJO
                    </h3>
                    <p className="font-inter text-xs text-[#e8e0f0] leading-relaxed tracking-wide">
                      {plan.objetivoGeneral}
                    </p>
                  </div>

                  {/* Dual Grid block representing visual/graph state */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                    {/* Publicly retrieved high-quality cellular grid illustration */}
                    <div className="relative group border border-[#302840] rounded overflow-hidden h-48">
                      <div className="absolute inset-0 bg-[#ff2d78]/10 mix-blend-color group-hover:bg-transparent transition-all"></div>
                      <img 
                        alt="Estructura Gráfica"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcFuQUmfjCC9KlQP9i6jZF8i0nwgeck5fKOseTvzJRExkAzG6Vm77nhbainiu-XtTu406A7Wfnf3948Qhlth6mDj-QI1c1Qswvvo_Rz92HDucFqLsEKvcZCvhFOdH-lMdhTrkkZ3HzOOGWA_BHVXqU10PjhcgWWaoPOge8VuadDcQcVEzlMzNx70y40f1pOwS6HuwCx1XyM0wdsjA5mJel4lkcz48Q2nFMQNIUhx9-R71G5Dhgs7qTHYvezT302JMILUD0gEuj7B0" 
                      />
                      <div className="absolute top-2 left-2 bg-black/70 px-2 py-0.5 text-[8px] font-space text-[#00f2ff] uppercase tracking-wider rounded">
                        Muestra_Bioceldas_Termo_V.4.0
                      </div>
                    </div>

                    {/* Interactive simulation placeholders */}
                    <div className="flex flex-col gap-2 justify-between">
                      <div className="h-1.5 bg-[#1e1e30] w-full rounded"></div>
                      <div className="h-1.5 bg-[#1e1e30] w-5/6 rounded"></div>
                      <div className="h-1.5 bg-[#1e1e30] w-full rounded"></div>
                      <div className="h-1.5 bg-[#1e1e30] w-4/6 rounded"></div>
                      
                      <div className="flex-1 border-2 border-dashed border-[#ff2d78]/25 bg-[#ff2d78]/5 flex flex-col items-center justify-center p-4 text-center rounded">
                        <span className="text-[#ff2d78] font-space text-[8px] uppercase tracking-[0.2em] font-bold">
                          MÓDULO_GRÁFICO_INTERACTIVO
                        </span>
                        <span className="text-[#00f2ff] font-space text-[8px] uppercase tracking-widest animate-pulse mt-1">
                          SISTEMA_STAND_BY_ONLINE
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Specific list */}
                  <div className="flex flex-col gap-3">
                    <h3 className="font-space text-[10px] font-bold text-[#ff2d78] uppercase tracking-[0.2em]">
                      02. OBJETIVOS_ESPECÍFICOS_SISTEMA
                    </h3>
                    <ul className="font-inter text-xs text-[#a098b0] flex flex-col gap-2 pl-2">
                      {plan.objetivosEspecificos.map((obj, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-[#00f2ff] font-bold tracking-tighter shrink-0">&gt;&gt;</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Section 3: Thematic contents structured */}
                  <div className="flex flex-col gap-3 pt-4 border-t border-[#302840]">
                    <h3 className="font-space text-[10px] font-bold text-[#ff2d78] uppercase tracking-[0.2em]">
                      03. DESGLOSE_TEMÁTICO_ESTRUCTURADO
                    </h3>
                    <div className="bg-[#141422]/60 p-4 border border-[#302840] rounded text-xs leading-relaxed text-[#e8e0f0] whitespace-pre-line font-space">
                      {plan.descripcionTematica}
                    </div>
                  </div>
                </div>

                {/* Footer terminal tags containing build codes */}
                <div className="mt-8 pt-4 border-t border-[#302840] flex justify-between items-center font-space text-[8px] text-[#5a5068] uppercase tracking-widest">
                  <span>SYS_AUTH: PLANEA_SYSTEMS_2026</span>
                  <span className="text-[#ff2d78] font-bold">PAG_REF: 01 / 01</span>
                  <span>ID: DOC_{shortSubjectName}_S1_001</span>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Right Details Panel */}
        <aside className="w-full lg:w-80 flex flex-col gap-6 shrink-0 font-space">
          
          {/* Metadata Terminal */}
          <div className="bg-[#141422] p-6 border border-[#00f2ff]/30 shadow-[0_0_15px_rgba(0,242,255,0.05)] flex flex-col gap-5 rounded-sm">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-[#00f2ff] uppercase tracking-[0.2em] font-bold">Data_Identifier</span>
              <h2 className="font-sora text-base font-bold text-white truncate">{fileName}</h2>
            </div>

            <div className="grid grid-cols-2 gap-y-4 pt-4 border-t border-[#302840]">
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest">TYPE</span>
                <span className="text-xs text-[#e8e0f0]">SYS_DOCUMENT</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest">SIZE</span>
                <span className="text-xs text-[#00f2ff] font-bold">4.2 MB</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest">UPLOADED</span>
                <span className="text-xs text-[#e8e0f0]">{plan.fechaInicio}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest">BUILD</span>
                <span className="text-xs text-[#e8e0f0]">v2.4_F</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#302840]">
              <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest mb-1.5 block">Manifest</span>
              <p className="font-inter text-xs text-[#a098b0] leading-relaxed">
                Compendio pedagógico digital de {plan.materia}. Optimizado con indicadores de evaluación {plan.instrumentoSugerido}.
              </p>
            </div>

            <div className="pt-4 border-t border-[#302840]">
              <span className="text-[8px] font-bold text-[#5a5068] uppercase tracking-widest mb-2 block">Classifiers</span>
              <div className="flex flex-wrap gap-1.5 text-[9px] font-bold">
                <span className="bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/30 px-2 py-0.5 rounded uppercase">
                  Edu
                </span>
                <span className="bg-[#ff2d78]/10 text-[#ff2d78] border border-[#ff2d78]/30 px-2 py-0.5 rounded uppercase">
                  ACTIVE_PLAN
                </span>
                <span className="bg-[#ffe04a]/10 text-[#ffe04a] border border-[#ffe04a]/30 px-2 py-0.5 rounded uppercase">
                  {shortSubjectName}
                </span>
              </div>
            </div>
          </div>

          {/* Action trigger buttons */}
          <div className="flex flex-col gap-3">
            <button 
              onClick={triggerDownload}
              className="w-full bg-[#ff2d78] text-white py-3 px-4 font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:shadow-[0_0_20px_#ff2d78] transition-all cursor-pointer active:scale-[0.98]"
            >
              <Download className="w-4 h-4" />
              DOWNLOAD_DOCUMENT
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => alert('Preparando impresión del documento...')}
                className="flex items-center justify-center gap-2 border border-[#00f2ff] text-[#00f2ff] py-2.5 hover:bg-[#00f2ff]/10 transition-all font-bold text-[9px] uppercase tracking-wider cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir
              </button>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('¡Enlace de terminal de vista previa copiado al portapapeles!');
                }}
                className="flex items-center justify-center gap-2 border border-[#00f2ff] text-[#00f2ff] py-2.5 hover:bg-[#00f2ff]/10 transition-all font-bold text-[9px] uppercase tracking-wider cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Compartir
              </button>
            </div>

            <button 
              onClick={() => {
                const conf = window.confirm('¿Está seguro de purgar el registro digital activo de forma permanente?');
                if (conf) {
                  alert('Registro purgado en entorno local. Vuelve a guardar para recrear.');
                }
              }}
              className="w-full flex items-center justify-center gap-2 text-[#ff4444]/60 hover:text-[#ff4444] text-[9px] font-bold uppercase tracking-widest py-2 transition-all cursor-pointer mt-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Purgar_Registro
            </button>
          </div>

          {/* Related Assets List matching Screenshot view */}
          <div className="bg-[#1e1e30] p-5 border-t border-[#ff2d78]/30 rounded">
            <h4 className="text-[10px] text-[#ff2d78] font-bold uppercase tracking-[0.2em] mb-4">
              Correlated_Assets
            </h4>
            <div className="flex flex-col gap-4">
              <div 
                onClick={() => alert('Descargando Solucionario_Mat_A.bin en segundo plano...')}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-9 h-9 border border-[#00f2ff]/30 flex items-center justify-center group-hover:border-[#00f2ff] transition-all shrink-0 bg-[#0f0f1a]">
                  <FileText className="w-4 h-4 text-[#00f2ff]" />
                </div>
                <div className="flex flex-col overflow-hidden text-left">
                  <span className="text-[10px] font-bold truncate group-hover:text-[#00f2ff] transition-all text-[#e8e0f0]">
                    Solucionario_Plan_{shortSubjectName}.bin
                  </span>
                  <span className="text-[8px] text-[#5a5068] uppercase font-bold tracking-wider">
                    1.2 MB • Sync: Real
                  </span>
                </div>
              </div>

              <div 
                onClick={() => alert('Descargando Guía_Didáctica.bin en segundo plano...')}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-9 h-9 border border-[#00f2ff]/30 flex items-center justify-center group-hover:border-[#00f2ff] transition-all shrink-0 bg-[#0f0f1a]">
                  <FileText className="w-4 h-4 text-[#00f2ff]" />
                </div>
                <div className="flex flex-col overflow-hidden text-left">
                  <span className="text-[10px] font-bold truncate group-hover:text-[#00f2ff] transition-all text-[#e8e0f0]">
                    Plan_Aula_{shortSubjectName}_S1.bin
                  </span>
                  <span className="text-[8px] text-[#5a5068] uppercase font-bold tracking-wider">
                    850 KB • Sync: Automático
                  </span>
                </div>
              </div>
            </div>
          </div>

        </aside>
      </main>

      {/* Pulsing Succes Download Toast */}
      {showToast && (
        <div 
          className="fixed bottom-8 right-8 bg-[#141422] border border-[#00f2ff] hover:shadow-[0_0_20px_#00f2ff] px-6 py-4 shadow-2xl flex items-center gap-4 transition-all duration-300 z-50 animate-fadeIn"
          id="toast"
        >
          <Terminal className="w-5 h-5 text-[#00f2ff] animate-pulse" />
          <div className="flex flex-col">
            <span className="font-space text-[10px] font-bold text-white uppercase tracking-widest">
              DOWNLOAD_SEQUENCE_CONFIRMED
            </span>
            <span className="text-[9px] text-[#a098b0] uppercase tracking-wider text-left">
              Borrador guardado exitosamente: {fileName}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
