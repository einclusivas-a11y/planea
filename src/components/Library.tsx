import React, { useState } from 'react';
import { 
  Search, Plus, Copy, CheckCircle, FileText, X, Eye, ShieldAlert, BookOpen, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AcademicPlan } from '../types';

interface LibraryProps {
  plans: AcademicPlan[];
  onDuplicate: (plan: AcademicPlan) => void;
  onAddPlan: (newPlan: Omit<AcademicPlan, 'id' | 'code' | 'updatedAt'>) => void;
  onViewPlan: (plan: AcademicPlan) => void;
}

export const Library: React.FC<LibraryProps> = ({ plans, onDuplicate, onAddPlan, onViewPlan }) => {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // New Plan form modal
  const [isNewPlanModalOpen, setIsNewPlanModalOpen] = useState(false);
  const [newPlanTitle, setNewPlanTitle] = useState('');
  const [newPlanTeacher, setNewPlanTeacher] = useState('');
  const [newPlanSubject, setNewPlanSubject] = useState('Matemáticas');
  const [newPlanGrade, setNewPlanGrade] = useState('1º Semestre');
  const [newPlanDepartment, setNewPlanDepartment] = useState('Ciencias Básicas');
  const [newPlanProgress, setNewPlanProgress] = useState(10);

  // Derive unique disciplines/subjects and grades for lists
  const subjects = ['All', 'Matemáticas', 'Literatura', 'Física', 'Biología', 'Lenguaje', 'Química', 'Historia'];
  const grades = ['All', '1º Semestre', '2º Semestre', '3º Semestre', '4º Semestre'];
  const statuses = [
    { value: 'All', label: 'Todos los Estados' },
    { value: 'Approved', label: 'Aprobado' },
    { value: 'InRevision', label: 'En Revisión' },
    { value: 'Draft', label: 'Borrador' },
    { value: 'Rejected', label: 'Rechazado' }
  ];

  // Filtering Logic
  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          plan.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plan.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || plan.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'All' || plan.grade === selectedGrade;
    const matchesStatus = selectedStatus === 'All' || plan.status === selectedStatus;

    return matchesSearch && matchesSubject && matchesGrade && matchesStatus;
  });

  // Pagination Calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPlans = filteredPlans.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredPlans.length / itemsPerPage) || 1;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanTitle.trim() || !newPlanTeacher.trim()) return;

    onAddPlan({
      title: newPlanTitle,
      subject: newPlanSubject,
      grade: newPlanGrade,
      department: newPlanDepartment,
      teacher: newPlanTeacher,
      teacherAvatar: `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150`,
      progress: newPlanProgress,
      status: 'Borrador'
    });

    // Reset fields
    setNewPlanTitle('');
    setNewPlanTeacher('');
    setIsNewPlanModalOpen(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 animate-fade-in"
      id="library-view"
    >
      {/* Top Banner and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5" id="library-header">
        <div>
          <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight" id="library-title">Biblioteca de Planificaciones</h1>
          <p className="text-sm text-slate-500 mt-1">Colección completa de planes curriculares, flujos de revisión y duplicados rápidos.</p>
        </div>
        <button 
          onClick={() => setIsNewPlanModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md shadow-indigo-500/10 transition-all hover:-translate-y-0.5"
          id="btn-open-create-modal"
        >
          <Plus className="h-4.5 w-4.5" />
          Crear Planificación
        </button>
      </div>

      {/* Filter Toolbar Card */}
      <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-4" id="filters-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Buscar por asignatura, código o docente..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl pl-10 pr-4 py-2.5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-medium"
              id="library-search-input"
            />
          </div>

          {/* Subject Selective dropdown */}
          <div className="relative">
            <select 
              value={selectedSubject}
              onChange={(e) => { setSelectedSubject(e.target.value); setCurrentPage(1); }}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium cursor-pointer"
              id="filter-subject"
            >
              <option value="All">Todas las Asignaturas</option>
              {subjects.filter(s => s !== 'All').map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>

          {/* Grade selective dropdown */}
          <div className="relative">
            <select 
              value={selectedGrade}
              onChange={(e) => { setSelectedGrade(e.target.value); setCurrentPage(1); }}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium cursor-pointer"
              id="filter-grade"
            >
              <option value="All">Todos los Semestres</option>
              {grades.filter(g => g !== 'All').map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
              <Plus className="h-4 w-4 rotate-45" />
            </div>
          </div>

          {/* Status selective dropdown */}
          <div className="relative">
            <select 
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium cursor-pointer"
              id="filter-status"
            >
              {statuses.map((st) => (
                <option key={st.value} value={st.value}>{st.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
              <Clock className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Dynamic results breadcrumb feedback */}
        <div className="flex justify-between items-center text-xs text-slate-500 font-medium px-1">
          <span id="results-count">Se encontraron <strong className="text-slate-800">{filteredPlans.length}</strong> planificaciones</span>
          {(searchTerm || selectedSubject !== 'All' || selectedGrade !== 'All' || selectedStatus !== 'All') && (
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedSubject('All');
                setSelectedGrade('All');
                setSelectedStatus('All');
                setCurrentPage(1);
              }}
              className="text-indigo-600 hover:text-indigo-800 text-[11px] font-bold"
              id="btn-clear-filters"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Main Grid View */}
      {currentPlans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="library-cards-grid">
          <AnimatePresence mode="popLayout">
            {currentPlans.map((plan) => (
              <motion.div 
                key={plan.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col relative overflow-hidden group"
                id={`plan-card-${plan.id}`}
              >
                {/* Decorative TOP bar signaling status */}
                <div className={`h-1.5 w-full ${
                  plan.status === 'Approved' ? 'bg-emerald-500' :
                  plan.status === 'InRevision' ? 'bg-amber-500' :
                  plan.status === 'Rejected' ? 'bg-red-500' : 'bg-slate-400'
                }`} />

                {/* Card Content Block */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Subject and Code */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">{plan.code}</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                      plan.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      plan.status === 'InRevision' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      plan.status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-100' :
                      'bg-slate-100 text-slate-700 border border-slate-200'
                    }`} id={`plan-badge-${plan.id}`}>
                      {plan.status === 'Approved' ? 'Aprobado' :
                       plan.status === 'InRevision' ? 'En Revisión' :
                       plan.status === 'Rejected' ? 'Rechazado' : 'Borrador'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-slate-800 text-sm mt-3.5 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-2" id={`plan-title-${plan.id}`}>
                    {plan.title}
                  </h3>

                  {/* Grade-Department Specifier */}
                  <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-md border border-sky-100/60">
                      {plan.grade}
                    </span>
                    <span className="text-[10px] bg-slate-50 text-slate-500 font-medium px-2 py-0.5 rounded-md border border-slate-100">
                      {plan.subject}
                    </span>
                  </div>

                  {/* Teacher context */}
                  <div className="mt-4 pt-3.5 border-t border-slate-50 flex items-center gap-2.5">
                    <img 
                      src={plan.teacherAvatar} 
                      alt={plan.teacher} 
                      className="h-8 w-8 rounded-xl object-cover ring-2 ring-slate-100 shadow-sm shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <p className="text-[10px] text-slate-400 font-medium">Asignado a:</p>
                      <p className="text-xs font-bold text-slate-700 truncate">{plan.teacher}</p>
                    </div>
                  </div>

                  {/* Progress completed bar */}
                  <div className="mt-5 space-y-1.5">
                    <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500">
                      <span>Estructura Completada</span>
                      <span className="text-slate-700 font-bold">{plan.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          plan.status === 'Approved' ? 'bg-emerald-500' :
                          plan.status === 'InRevision' ? 'bg-amber-500' :
                          plan.status === 'Rejected' ? 'bg-red-500' : 'bg-slate-500'
                        }`} 
                        style={{ width: `${plan.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Interactive card controls */}
                  <div className="mt-5 pt-3 border-t border-slate-100/80 flex items-center gap-2 justify-end" id={`plan-cmds-${plan.id}`}>
                    <button 
                      onClick={() => onViewPlan(plan)}
                      className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-50 px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                      title="Explorar planificación detalladamente"
                    >
                      <Eye className="h-4 w-4" />
                      Inspeccionar
                    </button>
                    <button 
                      onClick={() => onDuplicate(plan)}
                      className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                      title="Hacer copia exacta editable"
                      id={`btn-dup-${plan.id}`}
                    >
                      <Copy className="h-4 w-4" />
                      Duplicar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="p-12 text-center bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-400" id="library-fallback">
          <ShieldAlert className="h-10 w-10 mx-auto text-slate-300 mb-3" />
          <h3 className="font-bold text-slate-800 text-sm">No se encontraron planificaciones</h3>
          <p className="text-xs text-slate-500 mt-1">Prueba redefiniendo los filtros seleccionados o busca otros términos.</p>
        </div>
      )}

      {/* Pagination Controls */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-5 text-xs text-slate-500" id="library-pagination">
        <span>Mostrando <span className="font-semibold text-slate-700">{indexOfFirstItem + 1}</span> a <span className="font-semibold text-slate-700">{Math.min(indexOfLastItem, filteredPlans.length)}</span> de <span className="font-semibold text-slate-700">{filteredPlans.length}</span> planificaciones</span>
        <div className="flex items-center gap-1">
          <button 
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="p-2 py-1 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Anterior
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`p-2 py-1 px-3 border rounded-lg transition-all font-bold cursor-pointer ${
                currentPage === i + 1 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button 
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="p-2 py-1 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Siguiente
          </button>
        </div>
      </div>

      {/* CREATE PLAN POPUP MODAL */}
      <AnimatePresence>
        {isNewPlanModalOpen && (
          <div className="fixed inset-0 bg-slate-500 bg-opacity-40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 relative"
              id="create-plan-modal"
            >
              <button 
                onClick={() => setIsNewPlanModalOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 mb-5">
                <FileText className="h-5 w-5 text-indigo-600" />
                <h2 className="font-bold text-slate-900 text-base">Crear Nueva Planificación</h2>
              </div>

              <form onSubmit={handleCreatePlan} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Título de la Planificación</label>
                  <input 
                    type="text"
                    required
                    placeholder="Ej. Análisis de Matrices Transversales"
                    value={newPlanTitle}
                    onChange={(e) => setNewPlanTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-medium"
                    id="new-plan-title-input"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Docente Imparitdo</label>
                  <input 
                    type="text"
                    required
                    placeholder="Ej. Dr. Andrés de la Rosa"
                    value={newPlanTeacher}
                    onChange={(e) => setNewPlanTeacher(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Materia / Saberes</label>
                    <select
                      value={newPlanSubject}
                      onChange={(e) => setNewPlanSubject(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium cursor-pointer"
                    >
                      {subjects.filter(s => s !== 'All').map((sub) => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Ciclo Semestral</label>
                    <select
                      value={newPlanGrade}
                      onChange={(e) => setNewPlanGrade(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium cursor-pointer"
                    >
                      {grades.filter(g => g !== 'All').map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Departamento</label>
                    <select
                      value={newPlanDepartment}
                      onChange={(e) => setNewPlanDepartment(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium cursor-pointer"
                    >
                      <option value="Ciencias Básicas">Ciencias Básicas</option>
                      <option value="Humanidades">Humanidades</option>
                      <option value="Ciencias de la Salud">Ciencias de la Salud</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Completitud Inicial ({newPlanProgress}%)</label>
                    <input 
                      type="range"
                      min="5"
                      max="100"
                      step="5"
                      value={newPlanProgress}
                      onChange={(e) => setNewPlanProgress(Number(e.target.value))}
                      className="w-full Accent-indigo-600 mt-2.5 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button"
                    onClick={() => setIsNewPlanModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 font-bold text-xs"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-bold text-xs shadow-md shadow-indigo-500/10"
                    id="submit-create-plan"
                  >
                    Guardar Borrador
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
