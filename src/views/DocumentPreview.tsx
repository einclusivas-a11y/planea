import { useState } from 'react';
import { ChevronRight, ZoomOut, ZoomIn, Maximize, FileText, Download, Printer, Share2, Trash2, Calendar, FileType, Layers, Award, Info, FileSpreadsheet, Paperclip } from 'lucide-react';
import { Resource } from '../types';

interface DocumentPreviewProps {
  resource: Resource;
  onBackToLibrary: () => void;
  onDelete: (id: string) => void;
}

export default function DocumentPreview({ resource, onBackToLibrary, onDelete }: DocumentPreviewProps) {
  const [zoomScale, setZoomScale] = useState<number>(100);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleZoomIn = () => {
    if (zoomScale < 150) setZoomScale(prev => prev + 10);
  };

  const handleZoomOut = () => {
    if (zoomScale > 70) setZoomScale(prev => prev - 10);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 select-none">
      {/* Dynamic responsive Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[#737783] font-semibold text-xs uppercase tracking-wider">
        <span onClick={onBackToLibrary} className="cursor-pointer hover:text-[#00346f] transition-colors">
          Biblioteca
        </span>
        <ChevronRight className="w-4 h-4 text-[#c2c6d3]" />
        <span onClick={onBackToLibrary} className="cursor-pointer hover:text-[#00346f] transition-colors">
          {resource.category}
        </span>
        <ChevronRight className="w-4 h-4 text-[#c2c6d3]" />
        <span className="text-[#00346f] font-bold">{resource.name}</span>
      </nav>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left main area: Simulated PDF toolbar and viewport */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-[#e7eeff] overflow-hidden flex flex-col min-h-[720px]">
            {/* Toolbar row */}
            <div className="bg-[#f0f3ff] px-6 py-3 border-b border-[#c2c6d3] flex justify-between items-center flex-wrap gap-2">
              <div className="flex items-center gap-4 text-xs font-bold text-[#424751]">
                <span>Página 1 de 12</span>
                <div className="h-4 w-[1.5px] bg-[#c2c6d3]"></div>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={handleZoomOut}
                    className="p-1 hover:bg-[#dee8ff] rounded transition-colors text-[#737783] hover:text-[#00346f]"
                    title="Reducir"
                  >
                    <ZoomOut className="w-4.5 h-4.5" />
                  </button>
                  <span className="w-10 text-center font-mono">{zoomScale}%</span>
                  <button
                    onClick={handleZoomIn}
                    className="p-1 hover:bg-[#dee8ff] rounded transition-colors text-[#737783] hover:text-[#00346f]"
                    title="Aumentar"
                  >
                    <ZoomIn className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setZoomScale(100);
                  showToast("Vista de pantalla completa simulada.");
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-[#dee8ff] rounded transition-colors text-xs font-bold text-[#424751]"
              >
                <Maximize className="w-4 h-4 text-[#737783]" />
                <span>Pantalla Completa</span>
              </button>
            </div>

            {/* Document simulating viewport (gray box `#525659`) */}
            <div className="flex-grow bg-[#525659] p-4 md:p-8 overflow-y-auto max-h-[640px] flex justify-center items-start custom-scrollbar">
              <div
                style={{ transform: `scale(${zoomScale / 100})`, transformOrigin: 'top center' }}
                className="bg-white w-full max-w-[700px] shadow-2xl relative aspect-[1/1.414] p-8 md:p-12 flex flex-col gap-8 transition-transform duration-200 text-left select-none text-[#111c2d]"
              >
                {/* Simulated Document Header block */}
                <div className="border-b-2 border-[#00346f] pb-6 flex justify-between items-start">
                  <div>
                    <div className="text-[9px] uppercase tracking-widest text-[#737783] font-bold mb-1">
                      Institución Educativa PLANEA
                    </div>
                    <h1 className="font-headline text-lg md:text-xl font-bold text-[#00346f] leading-tight max-w-sm">
                      GUÍA DE APRENDIZAJE: {resource.name.replace(/\.[^/.]+$/, "").toUpperCase()}
                    </h1>
                    <p className="text-[10px] text-[#737783] font-semibold mt-1">
                      Nivel: Secundaria Superior | Semestre I
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-[#f0f3ff] flex items-center justify-center rounded border border-[#e7eeff] text-[#00346f]">
                    <span>📝</span>
                  </div>
                </div>

                {/* Simulated content bodies template */}
                <div className="flex flex-col gap-6 text-xs ">
                  <div className="bg-[#f0f3ff] border-l-4 border-[#00346f] p-4 rounded-r">
                    <h3 className="font-headline text-xs font-bold text-[#00346f] mb-1">1. OBJETIVOS PEDAGÓGICOS</h3>
                    <p className="text-[#424751] leading-relaxed">
                      Desarrollar habilidades críticas de razonamiento lógico a través del estudio de funciones algebraicas complejas y su aplicación en problemas del mundo real estructurados, fomentando la precisión académica y la resolución colaborativa de problemas del día a día.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Blackboard equation simulation */}
                    <div className="border border-[#c2c6d3] rounded overflow-hidden aspect-video bg-slate-900 group">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcFuQUmfjCC9KlQP9i6jZF8i0nwgeck5fKOseTvzJRExkAzG6Vm77nhbainiu-XtTu406A7Wfnf3948Qhlth6mDj-QI1c1Qswvvo_Rz92HDucFqLsEKvcZCvhFOdH-lMdhTrkkZ3HzOOGWA_BHVXqU10PjhcgWWaoPOge8VuadDcQcVEzlMzNx70y40f1pOwS6HuwCx1XyM0wdsjA5mJel4lkcz48Q2nFMQNIUhx9-R71G5Dhgs7qTHYvezT302JMILUD0gEuj7B0"
                        className="w-full h-full object-cover opacity-90"
                        alt="equations"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="p-3 bg-[#e7eeff] border border-dashed border-[#00346f] flex flex-col items-center justify-center rounded text-center">
                      <span className="text-[14px] mb-1">📊</span>
                      <span className="font-bold text-[#00346f] text-[10px] leading-tight max-w-[120px]">
                        Espacio para Gráficos del Alumno
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 mt-2">
                    <h3 className="font-headline text-xs font-semibold text-[#00346f]">2. TEMARIO PRINCIPAL DE UNIDAD</h3>
                    <ul className="list-disc list-inside text-[#424751] space-y-1 pl-2">
                      <li>Introducción a la lógica booleana aplicada</li>
                      <li>Cálculo diferencial: Conceptos de física</li>
                      <li>Probabilidad y análisis estadístico</li>
                      <li>Geometría analítica en tres dimensiones</li>
                    </ul>
                  </div>
                </div>

                {/* Simulated Document Footer */}
                <div className="mt-auto pt-4 border-t border-[#e7eeff] flex justify-between text-[9px] text-[#737783] font-mono">
                  <span>© 2024 PLANEA Academic Systems</span>
                  <span>Pág. 1 / 12</span>
                  <span>ID: DOC-MAT-2024-001</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar metadata & direct actions */}
        <div className="lg:col-span-4 space-y-6">
          {/* Metadata Card */}
          <div className="bg-white p-6 rounded-xl border border-[#e7eeff] shadow-sm flex flex-col gap-4 text-xs font-sans">
            <div className="space-y-1 pb-4 border-b border-[#e7eeff]">
              <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Nombre del archivo</span>
              <h2 className="text-base font-bold text-[#111c2d] break-words leading-tight">{resource.name}</h2>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-2">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Tipo</span>
                <span className="font-semibold text-[#111c2d] truncate flex items-center gap-1">
                  <span className="text-[#00346f]">📁</span> Document {resource.type.toUpperCase()}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Tamaño</span>
                <span className="font-semibold text-[#111c2d] flex items-center gap-1">
                  <span>📦</span> {resource.size}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Subido</span>
                <span className="font-semibold text-[#111c2d] flex items-center gap-1">
                  <span>📅</span> {resource.date}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Versión</span>
                <span className="font-semibold text-[#111c2d] flex items-center gap-1">
                  <span>🔖</span> {resource.version || 'v1.0'}
                </span>
              </div>
            </div>

            {resource.description && (
              <div className="pt-4 border-t border-[#e7eeff] space-y-1">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Descripción</span>
                <p className="text-[#424751] leading-relaxed select-text">{resource.description}</p>
              </div>
            )}

            {resource.tags && (
              <div className="pt-4 border-t border-[#e7eeff] space-y-2">
                <span className="text-[10px] font-bold text-[#737783] uppercase tracking-wider block">Etiquetas</span>
                <div className="flex flex-wrap gap-1.5">
                  {resource.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#d0e1fb] text-[#00346f] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Core download and secondary actions buttons */}
          <div className="space-y-3 font-sans">
            <button
              onClick={() => showToast(`Iniciando descarga de ${resource.name}...`)}
              className="w-full bg-[#00346f] text-white py-4 rounded-xl font-bold text-sm tracking-wider shadow-md hover:opacity-95 active:scale-95 duration-100 flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5 text-white" />
              <span>DESCARGAR DOCUMENTO</span>
            </button>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                onClick={() => showToast("Preparando cola para impresión...")}
                className="flex items-center justify-center gap-1.5 border border-[#00346f]/30 hover:bg-[#dee8ff]/20 text-[#00346f] py-3 rounded-xl font-bold transition-all"
              >
                <Printer className="w-4.5 h-4.5" />
                <span>Imprimir</span>
              </button>
              <button
                onClick={() => showToast("Enlace de recurso copiado al portapapeles.")}
                className="flex items-center justify-center gap-1.5 border border-[#00346f]/30 hover:bg-[#dee8ff]/20 text-[#00346f] py-3 rounded-xl font-bold transition-all"
              >
                <Share2 className="w-4.5 h-4.5" />
                <span>Compartir</span>
              </button>
            </div>

            <button
              onClick={() => {
                onDelete(resource.id);
                onBackToLibrary();
              }}
              className="w-full flex items-center justify-center gap-2 text-red-600 font-bold py-3.5 hover:bg-red-50 rounded-xl transition-all text-xs"
            >
              <Trash2 className="w-4.5 h-4.5" />
              <span>Mover a la Papelera</span>
            </button>
          </div>

          {/* Related documents embedded block recommendation */}
          <div className="bg-[#f0f3ff] p-5 rounded-xl border border-[#c2c6d3]/40 space-y-4 font-sans text-xs">
            <h4 className="font-headline text-xs font-bold text-[#111c2d] uppercase tracking-wider">
              Documentos Relacionados
            </h4>
            <div className="space-y-3.5">
              <div
                onClick={() => showToast("Cargando Solucionario_Mat_A.pdf...")}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-9 h-9 rounded bg-white flex items-center justify-center border border-[#c2c6d3]/50 group-hover:border-[#00346f] transition-colors text-[#00346f]">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-col truncate flex-1">
                  <span className="font-bold text-[#111c2d] truncate group-hover:text-[#00346f] transition-colors">
                    Solucionario_Mat_A.pdf
                  </span>
                  <span className="text-[10px] text-[#737783] font-mono">1.2 MB • Hace 2 días</span>
                </div>
              </div>

              <div
                onClick={() => showToast("Cargando Plan_Aula_Mat_S1.pdf...")}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-9 h-9 rounded bg-white flex items-center justify-center border border-[#c2c6d3]/50 group-hover:border-[#00346f] transition-colors text-[#00346f]">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-col truncate flex-1">
                  <span className="font-bold text-[#111c2d] truncate group-hover:text-[#00346f] transition-colors">
                    Plan_Aula_Mat_S1.pdf
                  </span>
                  <span className="text-[10px] text-[#737783] font-mono">850 KB • Hace 1 semana</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Toast notification alert confirmation feedback overlay */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 bg-[#263143] text-[#ecf1ff] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border-l-4 border-green-500 z-[100] animate-slide-in font-sans">
          <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-black">
            ✓
          </span>
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
