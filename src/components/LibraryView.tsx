import { 
  CheckCircle, 
  BookOpen, 
  Archive, 
  Copy, 
  Trash2, 
  Edit3, 
  Download, 
  FileLock, 
  Plus, 
  X, 
  ArrowRight,
  Filter,
  Check,
  Zap,
  Info
} from 'lucide-react';
import { Planification } from '../types';
import React, { useState } from 'react';

interface LibraryViewProps {
  activePlans: Planification[];
  setActivePlans: React.Dispatch<React.SetStateAction<Planification[]>>;
  historicPlans: Planification[];
  setHistoricPlans: React.Dispatch<React.SetStateAction<Planification[]>>;
  onEditPlan: (plan: Planification) => void;
}

export default function LibraryView({
  activePlans,
  setActivePlans,
  historicPlans,
  setHistoricPlans,
  onEditPlan
}: LibraryViewProps) {
  
  const [searchQuery, setSearchQuery] = useState('');
  
  const [subTab, setSubTab] = useState<'activo' | 'historico'>('activo');
  const [selectedSubject, setSelectedSubject] = useState<string>('Todo');
  const [selectedCycle, setSelectedCycle] = useState<string>('todos');
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [selectedPlanDetail, setSelectedPlanDetail] = useState<Planification | null>(null);
  const [showMigrationBanner, setShowMigrationBanner] = useState<boolean>(true);

  // Subjects lists
  const subjects = ['Todo', 'Matemáticas', 'Lengua y Literatura', 'Ciencias Naturales', 'Ciencias Sociales', 'Física y Química', 'Historia Universal'];

  // Handle duplicating a plan card
  const handleDuplicate = (plan: Planification, targetTab: 'activo' | 'historico') => {
    const freshId = `copy-${Date.now()}`;
    const duplicatedPlan: Planification = {
      ...plan,
      id: freshId,
      title: `${plan.title} (Copia)`,
      status: 'Borrador',
      lastModifiedText: 'Recién duplicado',
      lastModifiedDate: new Date().toISOString().split('T')[0],
      isArchived: false,
    };

    // Always duplicate into active plans list
    setActivePlans(prev => [duplicatedPlan, ...prev]);
    
    setSuccessToast(`¡Plan duplicado! "${plan.title} (Copia)" se ha creado en sus borradores activos.`);
    setTimeout(() => setSuccessToast(null), 5000);
  };

  // Archive action
  const handleArchive = (planId: string) => {
    const foundPlan = activePlans.find(p => p.id === planId);
    if (!foundPlan) return;

    // Remove from active
    setActivePlans(prev => prev.filter(p => p.id !== planId));
    
    // Add to historic with archived flag
    const archivedPlan: Planification = {
      ...foundPlan,
      isArchived: true,
      archivedCycle: 'Ciclo Lectivo 2024 (Manual)',
      lastModifiedText: 'Archivado hoy'
    };
    setHistoricPlans(prev => [archivedPlan, ...prev]);

    setSuccessToast(`Se archivó "${foundPlan.title}" de forma segura.`);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  // Restore action from archive back to active
  const handleRestore = (planId: string) => {
    const foundPlan = historicPlans.find(p => p.id === planId);
    if (!foundPlan) return;

    // Remove from historic
    setHistoricPlans(prev => prev.filter(p => p.id !== planId));

    // Add to active
    const restoredPlan: Planification = {
      ...foundPlan,
      isArchived: false,
      status: 'Borrador',
      lastModifiedText: 'Restaurado'
    };
    setActivePlans(prev => [restoredPlan, ...prev]);

    setSuccessToast(`Se restauró "${foundPlan.title}" al ciclo académico activo.`);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const handleDelete = async (planId: string) => {
    if (!confirm('¿Seguro que desea eliminar esta planificación de forma permanente?')) {
      return;
    }

    const token = localStorage.getItem('planea_token');
    if (!token) {
      setSuccessToast('Debe iniciar sesión para eliminar una planificación.');
      setTimeout(() => setSuccessToast(null), 4000);
      return;
    }

    try {
      const response = await fetch(`api/planificaciones.php?id=${encodeURIComponent(planId)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setSuccessToast(result.error || 'No se pudo eliminar la planificación.');
        setTimeout(() => setSuccessToast(null), 5000);
        return;
      }

      setActivePlans(prev => prev.filter(p => p.id !== planId));
      setHistoricPlans(prev => prev.filter(p => p.id !== planId));
      if (selectedPlanDetail?.id === planId) {
        setSelectedPlanDetail(null);
      }

      setSuccessToast('La planificación se eliminó correctamente.');
      setTimeout(() => setSuccessToast(null), 4000);
    } catch (error) {
      console.error('Error deleting plan:', error);
      setSuccessToast('Error de red al intentar eliminar la planificación.');
      setTimeout(() => setSuccessToast(null), 5000);
    }
  };

  // Filter logic
  const currentDataset = subTab === 'activo' ? activePlans : historicPlans;
  
  const filteredDataset = currentDataset.filter(plan => {
    // 1. Text search (safe with optional chaining)
    const textQuery = searchQuery.toLowerCase();
    const matchesSearch = (plan.title ?? '').toLowerCase().includes(textQuery) || 
                          (plan.subject ?? '').toLowerCase().includes(textQuery) ||
                          (plan.description ?? '').toLowerCase().includes(textQuery) ||
                          (plan.level ?? '').toLowerCase().includes(textQuery);
    
    // 2. Subject Filter
    const matchesSubject = selectedSubject === 'Todo' || plan.subject === selectedSubject;

    // 3. Cycle Filter (for historic tab)
    const matchesCycle = subTab === 'activo' || 
                         selectedCycle === 'todos' || 
                         plan.cycle === selectedCycle;

    return matchesSearch && matchesSubject && matchesCycle;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      
      {/* Toast Alert Widget */}
      {successToast && (
        <div className="fixed bottom-6 right-6 bg-[#00346f] text-white py-4 px-6 rounded-xl shadow-xl z-50 flex items-center justify-between gap-4 max-w-sm md:max-w-md border border-blue-400 animate-slide-up">
          <div className="flex items-center gap-2.5">
            <Zap className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span className="text-xs font-semibold leading-snug">{successToast}</span>
          </div>
          <button 
            onClick={() => setSuccessToast(null)} 
            className="text-white hover:text-slate-300 font-bold text-sm bg-white/10 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Title & Navigation row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-display">Biblioteca de Planificaciones</h2>
          <p className="text-sm text-slate-500">Administre, edite y reajuste las secuencias didácticas académicas.</p>
        </div>

        {/* Sub-tab chooser buttons */}
        <div className="flex bg-slate-150 p-1 rounded-xl w-full md:w-auto items-center gap-2">
          <div className="relative mr-2 hidden sm:block">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar planificaciones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <button 
            onClick={() => { setSubTab('activo'); setSelectedSubject('Todo'); }}
            className={`flex-1 md:flex-initial px-6 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
              subTab === 'activo' ? 'bg-[#00346f] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Planes Activos (Ciclo 2024)
          </button>
          <button 
            onClick={() => { setSubTab('historico'); setSelectedSubject('Todo'); }}
            className={`flex-1 md:flex-initial px-6 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
              subTab === 'historico' ? 'bg-[#00346f] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Archive className="w-4 h-4" />
            Archivo Histórico
          </button>
        </div>
      </div>

      {/* Migration Box - Shows only on Active Tab (Mockup 1) */}
      {subTab === 'activo' && showMigrationBanner && (
        <section className="bg-emerald-50 border-l-4 border-emerald-500 p-5 rounded-2xl flex items-start justify-between gap-4 shadow-3xs">
          <div className="flex gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-800">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-950 font-display">¡Migración Exitosa! 3 planificaciones han sido migradas al ciclo actual.</h4>
              <p className="text-xs text-emerald-700 leading-relaxed mt-1">
                Tus planes de estudio del ciclo 2023 se encuentran archivados de forma segura. Puedes consultarlos y duplicar sus plantillas en la sección del <span className="font-semibold underline cursor-pointer" onClick={() => setSubTab('historico')}>Archivo Histórico</span>.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setShowMigrationBanner(false)}
            className="text-emerald-700 hover:text-emerald-950 hover:bg-emerald-100/50 rounded-lg p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Legacy Archive Box - Shows only on Archive Tab (Mockup 2) */}
      {subTab === 'historico' && (
        <section className="bg-blue-50 border border-blue-200/85 p-5 rounded-2xl flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="p-2 bg-blue-100 rounded-lg text-[#00346f]">
              <Info className="w-5 h-5 text-[#00346f]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-blue-950 font-display">Aviso de Solo Lectura</h4>
              <p className="text-xs text-blue-800 leading-relaxed mt-1">
                Te encuentras visualizando documentos históricos de ciclos cerrados. Estos registros no se pueden alterar. Puedes <span className="font-semibold uppercase tracking-wider text-[10px] bg-blue-100 px-1 rounded-sm">Duplicar en Ciclo Vigente</span> para importarlos inmediatamente a tus borradores editables del periodo académico 2024.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Horizontal Category Pill Tabs & Cycle Selectors */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-2 overflow-x-auto w-full no-scrollbar pb-1 sm:pb-0">
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Materias:</span>
          {subjects.slice(0, 5).map((subject) => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                selectedSubject === subject 
                  ? 'bg-white text-[#00346f] border border-blue-200 shadow-3xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>

        {/* Cycles choices for historical database query */}
        {subTab === 'historico' && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Buscar por Ciclo:</span>
            <select 
              value={selectedCycle}
              onChange={(e) => setSelectedCycle(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 py-1.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
            >
              <option value="todos">Todos los Ciclos</option>
              <option value="2023">Ciclo 2023</option>
              <option value="2022">Ciclo 2022</option>
            </select>
          </div>
        )}
      </div>

      {/* Filter Stats badge */}
      <p className="text-xs font-semibold text-slate-400">
        Se encontraron <span className="text-slate-700">{filteredDataset.length} planificaciones</span>.
      </p>

      {/* Primary Plans Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDataset.map((plan) => {
          const isCurrentActiveDraft = subTab === 'activo' && plan.status === 'Borrador';

          return (
            <div 
              key={plan.id}
              className={`bg-white rounded-2xl border transition-all duration-300 relative p-6 flex flex-col justify-between hover:translate-y-[-2px] hover:shadow-md ${
                subTab === 'historico' 
                  ? 'border-slate-200/90 hover:border-red-250' 
                  : plan.status?.toLowerCase() === 'aprobado'
                    ? 'border-emerald-200 hover:border-emerald-300 shadow-3xs'
                    : (plan.status?.toLowerCase() === 'en revisión' || plan.status?.toLowerCase() === 'en revision' || plan.status?.toLowerCase() === 'pendiente')
                    ? 'border-pink-200 hover:border-pink-300 shadow-3xs'
                    : 'border-slate-200 hover:border-blue-400 shadow-3xs'
              }`}
            >
              <div>
                {/* Card Top Stamp Meta */}
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase text-slate-400 font-display tracking-tight">{plan.level}</p>
                    <p className="text-[11px] font-semibold text-[#00346f] bg-blue-50 px-2.5 py-0.5 rounded-full inline-block">
                      {plan.subject}
                    </p>
                    {plan.isGuestAuthor && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200 uppercase tracking-tight">
                        Invitado
                      </span>
                    )}
                  </div>

                  {subTab === 'historico' ? (
                    <span className="text-[10px] font-bold text-red-600 bg-red-50 py-1 px-2.5 rounded-full uppercase border border-red-100 font-sans">
                      {plan.archivedCycle || `Ciclo ${plan.cycle}`}
                    </span>
                  ) : (
                    <span className={`text-[10px] font-bold py-1 px-2.5 rounded-full uppercase tracking-tight ${
                      plan.status?.toLowerCase() === 'aprobado' 
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' 
                        : (plan.status?.toLowerCase() === 'en revisión' || plan.status?.toLowerCase() === 'en revision' || plan.status?.toLowerCase() === 'pendiente')
                        ? 'bg-pink-50 text-pink-700 border border-pink-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-100'
                    }`}>
                      {plan.status}
                    </span>
                  )}
                </div>

                {/* Plan Title */}
                <h3 className="text-lg font-black text-slate-900 group-hover:text-[#0030a0] leading-tight font-display mb-2">
                  {plan.title}
                </h3>

                {/* Plan Description */}
                <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-3">
                  {plan.description}
                </p>
              </div>

              {/* Card Footer Actions Layout */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                
                {/* Left Meta Tag */}
                <span className="text-[10px] font-semibold text-slate-400 italic order-2 sm:order-1">
                  Último cambio: {plan.lastModifiedText}
                </span>

                {/* Right Interactive operations buttons */}
                <div className="flex items-center gap-2 flex-wrap order-1 sm:order-2">
                  {subTab === 'activo' ? (
                    <>
                      <button
                        onClick={() => onEditPlan(plan)}
                        className="p-2 border border-slate-200 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        title="Modificar plan"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDuplicate(plan, 'activo')}
                        className="p-2 border border-slate-200 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        title="Duplicar entrada"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleArchive(plan.id)}
                        className="p-2 border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        title="Archivar"
                      >
                        <Archive className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(plan.id)}
                        className="px-3 py-2 border border-slate-200 text-slate-500 hover:text-red-700 hover:bg-red-50 hover:border-red-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5"
                        title="Eliminar plan"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Eliminar</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleDuplicate(plan, 'activo')}
                        className="px-3.5 py-1.5 bg-[#00346f] hover:bg-[#00285a] text-white rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider"
                        title="Duplicar en Ciclo Vigente"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Duplicar en Ciclo Vigente
                      </button>

                      <button
                        onClick={() => handleRestore(plan.id)}
                        className="p-2 border border-slate-200 text-slate-600 hover:text-[#00346f] hover:bg-blue-50 rounded-lg text-xs font-bold cursor-pointer"
                        title="Restaurar al ciclo activo"
                      >
                        Restaurar
                      </button>

                      <button
                        onClick={() => handleDelete(plan.id)}
                        className="px-3 py-2 border border-slate-200 text-slate-500 hover:text-red-700 hover:bg-red-50 hover:border-red-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5"
                        title="Eliminar plan"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Eliminar</span>
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => setSelectedPlanDetail(plan)}
                    className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Detalle
                  </button>
                </div>

              </div>

              {/* Legacy water-stamp overlay on historical cards */}
              {subTab === 'historico' && (
                <div className="absolute right-3 top-3 opacity-10 pointer-events-none filter grayscale">
                  <FileLock className="w-8 h-8 text-red-500" />
                </div>
              )}
            </div>
          );
        })}

        {filteredDataset.length === 0 && (
          <div className="col-span-2 py-16 bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
            <BookOpen className="w-12 h-12 text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-700">No se encontraron planificaciones</p>
            <p className="text-xs text-slate-400 mt-1">Intenta ajustando los filtros temáticos o tu consulta de búsqueda.</p>
          </div>
        )}
      </section>

      {/* Plan Document Detail Dialog popup */}
      {selectedPlanDetail && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-3xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 animate-scale-up">
            
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase text-slate-400 font-display">{selectedPlanDetail.level}</span>
                <h3 className="text-2xl font-bold text-[#00346f] font-display mt-1">{selectedPlanDetail.title}</h3>
                <p className="text-xs font-bold text-[#0034a7] mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 bg-blue-50 rounded-md">
                  Materia: {selectedPlanDetail.subject}
                </p>
                {selectedPlanDetail.isGuestAuthor && (
                  <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200 inline-flex">
                    Creado por Invitado
                  </span>
                )}
              </div>
              <button 
                onClick={() => setSelectedPlanDetail(null)}
                className="p-1 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-slate-600 leading-relaxed">
              <div>
                <h5 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Descripción de la secuencia</h5>
                <p className="bg-slate-50 p-3 rounded-lg text-slate-700">{selectedPlanDetail.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h5 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Ciclo de registro</h5>
                  <p className="font-semibold text-slate-950">Ciclo Lectivo {selectedPlanDetail.cycle}</p>
                </div>
                <div>
                  <h5 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Estado de firma</h5>
                  <p className="font-semibold text-slate-950">
                    {selectedPlanDetail.status?.toLowerCase() === 'aprobado' || selectedPlanDetail.isArchived ? 'Firma autorizada' : 'Pendiente de firma'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h5 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Hitos Contenidos:</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Objetivos pedagógicos definidos</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Secuencia didáctica cronometrada</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Recursos didácticos adjuntos</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Criterios de evaluación unificados</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  alert('Formato de impresión PDF generado.');
                }}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:text-[#002450] text-xs font-bold rounded-lg cursor-pointer"
              >
                Imprimir / PDF
              </button>
              
              <button
                onClick={() => {
                  setSelectedPlanDetail(null);
                  if (selectedPlanDetail.isArchived) {
                    handleDuplicate(selectedPlanDetail, 'activo');
                  } else {
                    onEditPlan(selectedPlanDetail);
                  }
                }}
                className="px-5 py-2 bg-[#00346f] text-white text-xs font-bold rounded-lg hover:bg-blue-800 transition-all cursor-pointer"
              >
                {selectedPlanDetail.isArchived ? 'Duplicar para Editar' : 'Editar Planificación'}
              </button>

              <button
                onClick={() => handleDelete(selectedPlanDetail.id)}
                className="px-4 py-2 border border-red-200 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
