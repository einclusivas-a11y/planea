import React, { useState } from 'react';
import { Upload, Search, FileText, Play, Download, Trash2, Edit, Share, Copy, Clock, Monitor, Archive, Info, FolderOpen, X, ChevronRight, Check } from 'lucide-react';
import { Resource } from '../types';

interface ResourcesLibraryProps {
  resources: Resource[];
  onUpload: (resource: Resource) => void;
  onDelete: (id: string) => void;
  onPreview: (resource: Resource) => void;
}

export default function ResourcesLibrary({ resources, onUpload, onDelete, onPreview }: ResourcesLibraryProps) {
  const [activeTab, setActiveTab] = useState<'Todos' | 'Documentos' | 'Presentaciones' | 'Multimedia' | 'Otros'>('Todos');
  const [innerSearchText, setInnerSearchText] = useState('');
  
  // Custom dialog state for uploading a new resource
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newResName, setNewResName] = useState('');
  const [newResType, setNewResType] = useState<'pdf' | 'video' | 'docx' | 'pptx' | 'zip'>('pdf');
  const [newResSize, setNewResSize] = useState('2.1 MB');
  const [newResDesc, setNewResDesc] = useState('');
  const [newResTags, setNewResTags] = useState('Educación, Guía');

  // Success toast feedback trigger
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filtered resources list
  const filtered = resources.filter((res) => {
    // Tab filtering
    const matchesTab = activeTab === 'Todos' || res.category === activeTab;
    
    // Search query filtering
    const query = innerSearchText.toLowerCase();
    const matchesSearch = res.name.toLowerCase().includes(query) || 
                          (res.description && res.description.toLowerCase().includes(query)) ||
                          (res.tags && res.tags.some(t => t.toLowerCase().includes(query)));
                          
    return matchesTab && matchesSearch;
  });

  // Upload Submit Handler
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResName.trim()) return;

    // Map file extension or selections to correct categorization
    let category: Resource['category'] = 'Otros';
    if (newResType === 'pdf') category = 'Documentos';
    else if (newResType === 'docx') category = 'Documentos';
    else if (newResType === 'pptx') category = 'Presentaciones';
    else if (newResType === 'video') category = 'Multimedia';

    const tagsArray = newResTags.split(',').map((t) => t.trim()).filter(Boolean);

    const newRes: Resource = {
      id: `res-${Date.now()}`,
      name: newResName.includes('.') ? newResName.trim() : `${newResName.trim()}.${newResType}`,
      type: newResType,
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      size: newResSize.trim(),
      category: category,
      description: newResDesc.trim() || undefined,
      tags: tagsArray.length ? tagsArray : undefined,
      version: 'v1.0'
    };

    onUpload(newRes);
    setIsUploadOpen(false);
    triggerToast(`¡"${newRes.name}" subido con éxito!`);

    // Reset fields
    setNewResName('');
    setNewResType('pdf');
    setNewResSize('2.1 MB');
    setNewResDesc('');
    setNewResTags('Educación, Guía');
  };

  return (
    <div className="space-y-8 animate-fade-in p-1 select-none">
      {/* Editorial Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-2xl md:text-3xl font-black text-[#00346f] mb-2">
            Biblioteca de Recursos
          </h2>
          <p className="text-[#424751] text-sm md:text-base">
            Gestiona y organiza tus materiales académicos con precisión institucional.
          </p>
        </div>
        <button
          onClick={() => setIsUploadOpen(true)}
          className="bg-[#00346f] text-white px-6 py-3.5 rounded-lg text-xs font-bold shadow hover:shadow-md transition-all active:scale-95 duration-100 flex items-center justify-center gap-2"
        >
          <Upload className="w-4.5 h-4.5" />
          <span>Subir Nuevo Recurso</span>
        </button>
      </div>

      {/* Embedded Navigation / Filter Header Box */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-[#e7eeff] flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none font-sans">
          {(['Todos', 'Documentos', 'Presentaciones', 'Multimedia', 'Otros'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-[#d0e1fb] text-[#00346f] font-bold border-b-2 border-[#00346f]'
                    : 'text-[#737783] hover:bg-[#dee8ff]/40 hover:text-[#00346f]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Small filter box on the right of filter segment */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737783] w-4.2 h-4.2" />
          <input
            type="text"
            value={innerSearchText}
            onChange={(e) => setInnerSearchText(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#f0f3ff] border border-transparent hover:border-[#c2c6d3] focus:border-[#00346f] rounded-lg text-xs focus:ring-0 focus:outline-none placeholder:text-[#737783]"
            placeholder="Filtrar archivos..."
          />
        </div>
      </div>

      {/* Main Catalog View Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div className="col-span-full mb-1">
            <h3 className="text-[10px] uppercase font-bold text-[#737783] tracking-widest leading-none">
              Archivos Recientes
            </h3>
          </div>

          {filtered.map((res) => {
            // Determine representative color coordinates based on file types
            let iconBgColor = 'bg-red-50 text-red-600';
            let DisplayIcon = FileText;

            if (res.type === 'video') {
              iconBgColor = 'bg-blue-50 text-[#00346f]';
              DisplayIcon = Play;
            } else if (res.type === 'docx') {
              iconBgColor = 'bg-indigo-50 text-indigo-700';
              DisplayIcon = FileText;
            } else if (res.type === 'pptx') {
              iconBgColor = 'bg-amber-50 text-amber-600';
              DisplayIcon = FileText;
            } else if (res.type === 'zip') {
              iconBgColor = 'bg-purple-50 text-purple-700';
              DisplayIcon = Archive;
            }

            return (
              <div
                key={res.id}
                className="bg-white border border-[#c2c6d3]/40 hover:border-[#00346f] rounded-xl overflow-hidden flex flex-col h-full group hover:shadow-md transition-all duration-200"
              >
                {/* Visual Thumbnail or Icon Header Block */}
                <div
                  onClick={() => onPreview(res)}
                  className="h-32 bg-[#f0f3ff]/50 flex items-center justify-center relative select-none cursor-pointer overflow-hidden border-b border-[#e7eeff]"
                >
                  {res.imageUrl ? (
                    <>
                      <img
                        src={res.imageUrl}
                        alt={res.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all scale-95 group-hover:scale-100">
                          <Play className="w-6 h-6 fill-white text-white translate-x-[1px]" />
                        </span>
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase">
                        {res.type}
                      </span>
                    </>
                  ) : (
                    <div className="relative group/ic">
                      <div className={`p-4 rounded-full ${iconBgColor} group-hover/ic:scale-110 transition-transform duration-200`}>
                        <DisplayIcon className="w-12 h-12 stroke-[1.5]" />
                      </div>
                      <span className="absolute -bottom-1 -right-1 bg-white border border-[#c2c6d3] text-[#737783] text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase">
                        {res.type}
                      </span>
                    </div>
                  )}

                  {/* Upper Floating Quick Visibility action overlay */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPreview(res);
                      }}
                      className="p-1.5 bg-white text-[#00346f] rounded hover:bg-[#dee8ff] shadow-sm text-xs font-bold leading-none flex items-center gap-1"
                      title="Vista Rápida"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Ver</span>
                    </button>
                  </div>
                </div>

                {/* Information Content Body Block */}
                <div className="p-4 flex-1 select-none">
                  <h4
                    onClick={() => onPreview(res)}
                    className="font-headline text-xs font-bold text-[#111c2d] truncate mb-1 hover:text-[#00346f] cursor-pointer"
                    title={res.name}
                  >
                    {res.name}
                  </h4>
                  <div className="flex justify-between items-center text-[10px] text-[#737783] font-mono">
                    <span>{res.date}</span>
                    <span className="bg-[#f0f3ff] px-1.5 py-0.2 rounded text-[#00346f]">{res.size}</span>
                  </div>
                </div>

                {/* Cards Interaction Footer Options */}
                <div className="px-4 py-2.5 bg-[#f9f9ff] border-t border-[#e7eeff] flex justify-between items-center select-none">
                  <div className="flex gap-1">
                    <button
                      onClick={() => triggerToast(`Descargando "${res.name}"...`)}
                      className="text-[#00346f] hover:bg-[#dee8ff] p-1.5 rounded transition-colors"
                      title="Descargar"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    {res.type === 'video' ? (
                      <button
                        onClick={() => triggerToast(`Generando enlace de transmisión compartida...`)}
                        className="text-[#737783] hover:bg-slate-100 p-1.5 rounded transition-colors"
                        title="Compartir"
                      >
                        <Share className="w-4 h-4" />
                      </button>
                    ) : res.type === 'docx' ? (
                      <button
                        onClick={() => triggerToast(`Duplicando archivo de evaluación...`)}
                        className="text-[#737783] hover:bg-slate-100 p-1.5 rounded transition-colors"
                        title="Copiar"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => onPreview(res)}
                        className="text-[#737783] hover:bg-slate-100 p-1.5 rounded transition-colors"
                        title="Editar descripción"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => onDelete(res.id)}
                    className="text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                    title="Eliminar de mi biblioteca"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty Filter States */
        <div className="bg-white p-12 rounded-xl border border-[#c2c6d3]/40 text-center space-y-4">
          <div className="w-24 h-24 bg-[#f0f3ff] rounded-full flex items-center justify-center mx-auto text-[#737783]">
            <FolderOpen className="w-12 h-12" />
          </div>
          <div className="space-y-1">
            <h3 className="font-headline text-lg font-bold text-[#00346f]">No se encontraron archivos</h3>
            <p className="text-xs text-[#737783] max-w-sm mx-auto leading-relaxed">
              Prueba buscando otro término, ajustando tus filtros de categoría, o sube un nuevo recurso académico.
            </p>
          </div>
          <button
            onClick={() => {
              setActiveTab('Todos');
              setInnerSearchText('');
            }}
            className="text-xs font-bold text-[#00346f] underline hover:text-[#004a99]"
          >
            Restaurar todos los filtros
          </button>
        </div>
      )}

      {/* Usage Info Footer block details (Asymmetric design columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Left wider block: Almacenamiento */}
        <div className="lg:col-span-2 bg-[#e7eeff] p-6 rounded-2xl border border-[#abc7ff]/40 flex flex-col justify-between">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="p-3 bg-white rounded-xl text-[#00346f] shadow-sm">
              <Archive className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c2d] uppercase tracking-wider">Uso de Almacenamiento</h4>
              <p className="text-[10px] text-[#737783] font-bold">Institucional Plan Premium de PLANEA</p>
            </div>
          </div>
          
          <div className="space-y-2.5">
            <div className="w-full bg-white h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#00346f] h-full w-[42%] rounded-full transition-all duration-1000"></div>
            </div>
            <div className="flex justify-between items-center text-xs text-[#424751] font-sans">
              <span><strong>4.2 GB</strong> utilizados de un total de 10 GB</span>
              <span className="font-bold text-[#00346f] text-sm">42%</span>
            </div>
          </div>
        </div>

        {/* Right narrower block: Organizer Tips */}
        <div className="bg-white p-6 rounded-2xl border border-[#00346f]/10 shadow-sm flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#00346f] flex items-center gap-1.5 uppercase tracking-wider">
              <span>💡</span> Tips de organización
            </h4>
            <p className="text-xs text-[#424751] leading-relaxed">
              Etiqueta tus archivos por nivel académico para que sean más fáciles de filtrar en la barra de búsqueda global.
            </p>
          </div>
          <button
            onClick={() => triggerToast("Mostrando guía avanzada de categorización...")} 
            className="text-xs font-bold text-[#00346f] hover:translate-x-1 duration-150 inline-flex items-center gap-1 text-left w-fit self-start"
          >
            <span>Saber más</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* LIGHTWEIGHT POPUP UPLOAD FORM (SUBIR NUEVO RECURSO) */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 bg-[#111c2d]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#c2c6d3] shadow-2xl w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#e7eeff] flex justify-between items-center">
              <h3 className="font-headline text-lg font-bold text-[#00346f] flex items-center gap-1.5">
                <Upload className="w-5 h-5 text-[#00346f]" />
                <span>Subir Nuevo Recurso</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsUploadOpen(false)}
                className="p-1 hover:bg-[#dee8ff] rounded-full text-[#737783] hover:text-[#00346f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Nombre del Archivo</label>
                <input
                  type="text"
                  required
                  value={newResName}
                  onChange={(e) => setNewResName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none placeholder:italic"
                  placeholder="Ej: Silabo_Temas_Avanzados"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Tipo de Archivo</label>
                  <select
                    value={newResType}
                    onChange={(e) => setNewResType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                  >
                    <option value="pdf">Documento PDF (.pdf)</option>
                    <option value="docx">Documento Microsoft Word (.docx)</option>
                    <option value="pptx">Presentación PowerPoint (.pptx)</option>
                    <option value="video">Archivo de Video (.mp4)</option>
                    <option value="zip">Archivo comprimido (.zip)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Tamaño Estimado</label>
                  <input
                    type="text"
                    required
                    value={newResSize}
                    onChange={(e) => setNewResSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                    placeholder="Ej: 3.5 MB, 800 KB"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Breve Descripción</label>
                <textarea
                  value={newResDesc}
                  onChange={(e) => setNewResDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs h-20 focus:outline-none"
                  placeholder="Escriba el propósito didáctico de este recurso..."
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Etiquetas (separadas por comas)</label>
                <input
                  type="text"
                  value={newResTags}
                  onChange={(e) => setNewResTags(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                  placeholder="Ej: Educación, Matemáticas, Guía"
                />
              </div>

              <div className="pt-4 border-t border-[#e7eeff] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#737783] hover:bg-[#f0f3ff] rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-[#00346f] text-white rounded-lg shadow-md hover:bg-[#004a99]"
                >
                  Subir Recurso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating alert toast notification feedback */}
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
