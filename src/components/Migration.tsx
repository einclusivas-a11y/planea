import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, ArrowLeft, CheckCircle, ListChecks, Calendar, Users, 
  Sparkles, Settings, Play, RefreshCw, ChevronRight, FileSpreadsheet, Library as LibIcon, BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AcademicPlan } from '../types';

interface MigrationProps {
  plans: AcademicPlan[];
  onTriggerToast: (title: string, desc: string, type: 'success' | 'warning' | 'info') => void;
  onNavigateToTab: (tab: string) => void;
  onAddMigratedPlans: (migrated: AcademicPlan[]) => void;
}

export const Migration: React.FC<MigrationProps> = ({ plans, onTriggerToast, onNavigateToTab, onAddMigratedPlans }) => {
  const [step, setStep] = useState(1);
  
  // STEP 1 STATE: Selected Plans
  const approvedPlans = plans.filter(p => p.status === 'Approved');
  const [selectedPlanIds, setSelectedPlanIds] = useState<string[]>([]);
  
  // Set default selection of first 3 items to make wizard feel rich
  useEffect(() => {
    if (approvedPlans.length > 0 && selectedPlanIds.length === 0) {
      setSelectedPlanIds(approvedPlans.slice(0, 3).map(p => p.id));
    }
  }, [approvedPlans]);

  // STEP 2 STATE: Configuration
  const [targetCycle, setTargetCycle] = useState('2026-II');
  const [startDate, setStartDate] = useState('2026-08-17');
  const [adjustCalendar, setAdjustCalendar] = useState(true);
  const [keepSigners, setKeepSigners] = useState(true);
  const [migrationNotes, setMigrationNotes] = useState('');

  // STEP 3 STATE: Execution Progress
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTask, setActiveTask] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  // Selector helpers
  const handleSelectAll = () => {
    setSelectedPlanIds(approvedPlans.map(p => p.id));
    onTriggerToast("Selección masiva", "Se seleccionaron todos los planes aprobados para la migración.", "info");
  };

  const handleDeselectAll = () => {
    setSelectedPlanIds([]);
    onTriggerToast("Selección revertida", "Se desmarcaron todos los planes.", "info");
  };

  const handleSelectMath = () => {
    const mathIds = approvedPlans.filter(p => p.subject === 'Matemáticas').map(p => p.id);
    setSelectedPlanIds(mathIds);
    onTriggerToast("Filtrado por materia", "Se seleccionaron únicamente planes de Matemáticas.", "info");
  };

  const handleCheckboxToggle = (id: string) => {
    setSelectedPlanIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Execution algorithm with timer and tasks simulation
  const handleRunMigration = () => {
    if (selectedPlanIds.length === 0) {
      onTriggerToast("Sin planes", "Debes seleccionar al menos un plan para comenzar la migración.", "warning");
      return;
    }
    
    setIsProcessing(true);
    setProgress(0);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isProcessing) {
      const tasks = [
        { progress: 10, label: "Verificando par de firmas criptográficas..." },
        { progress: 25, label: "Clonando estructuras curriculares y ejes temáticos..." },
        { progress: 45, label: "Sincronizando el nuevo calendario lectivo 2026-II..." },
        { progress: 65, label: "Ajustando automáticamente semanas y feriados nacionales..." },
        { progress: 85, label: "Invocando plantilla y asignando firmas de auditoría..." },
        { progress: 100, label: "Sincronización finalizada. Enviando notificaciones..." }
      ];

      interval = setInterval(() => {
        setProgress(p => {
          const nextProgress = p + 2;
          
          // Find corresponding task label
          const currentTask = tasks.find(t => nextProgress <= t.progress) || tasks[tasks.length - 1];
          setActiveTask(currentTask.label);

          if (nextProgress >= 100) {
            clearInterval(interval);
            setIsProcessing(false);
            setIsCompleted(true);
            onTriggerToast("¡Migración exitosa!", `Se migraron con éxito ${selectedPlanIds.length} planificaciones académicas.`, "success");
            
            // Add migrated plans back to App state as "Approved" but code prefix changed and cycle set to DESTINATION
            // (Simulate real side-effects!)
            const migrated = plans.filter(p => selectedPlanIds.includes(p.id)).map(p => ({
              ...p,
              id: `mig-${p.id}-${Date.now()}`,
              code: p.code.replace('001', '501').replace('002', '502').replace('003', '503').replace('004', '504').replace('007', '507').replace('008', '508'),
              title: `${p.title} (Ciclo ${targetCycle})`,
              updatedAt: "Clonado hace un momento",
              status: 'Approved' as const // Keep official approval in the destination period!
            }));
            onAddMigratedPlans(migrated);
          }
          return nextProgress;
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  const handleResetWizard = () => {
    setStep(1);
    setSelectedPlanIds([]);
    setIsCompleted(false);
    setProgress(0);
    setActiveTask('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
      id="migration-view"
    >
      {/* Header Banner */}
      <div className="border-b border-slate-100 pb-5" id="migration-header">
        <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight" id="migration-title">Asistente de Migración de Ciclo</h1>
        <p className="text-sm text-slate-500 mt-1">Duplica, transfiere y reajusta automáticamente planificaciones aprobadas de un periodo académico a otro.</p>
      </div>

      {/* Stepper Progress Bar representing Step Header Mockups */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm" id="migration-stepper">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
          {/* Step 1 badge */}
          <div className="flex items-center gap-3">
            <div className={`p-2 h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs ring-4 ${
              step === 1 ? 'bg-indigo-600 text-white ring-indigo-100' : 
              step > 1 ? 'bg-emerald-500 text-white ring-emerald-50' : 'bg-slate-100 text-slate-500 ring-transparent'
            }`}>
              {step > 1 ? <CheckCircle className="h-5 w-5" /> : "1"}
            </div>
            <div className="text-left">
              <p className={`text-xs font-bold leading-tight ${step === 1 ? 'text-indigo-600' : 'text-slate-800'}`}>Seleccionar Planes</p>
              <p className="text-[10px] text-slate-400 font-medium">Planes origen aprobados</p>
            </div>
          </div>

          <ChevronRight className="hidden sm:block h-4 w-4 text-slate-300" />

          {/* Step 2 badge */}
          <div className="flex items-center gap-3">
            <div className={`p-2 h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs ring-4 ${
              step === 2 ? 'bg-indigo-600 text-white ring-indigo-100' : 
              step > 2 ? 'bg-emerald-500 text-white ring-emerald-50' : 'bg-slate-100 text-slate-500 ring-transparent'
            }`}>
              {step > 2 ? <CheckCircle className="h-5 w-5" /> : "2"}
            </div>
            <div className="text-left">
              <p className={`text-xs font-bold leading-tight ${step === 2 ? 'text-indigo-600' : 'text-slate-800'}`}>Configuración Destino</p>
              <p className="text-[10px] text-slate-400 font-medium">Ciclo lectivo y calendario</p>
            </div>
          </div>

          <ChevronRight className="hidden sm:block h-4 w-4 text-slate-300" />

          {/* Step 3 badge */}
          <div className="flex items-center gap-3">
            <div className={`p-2 h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs ring-4 ${
              step === 3 ? 'bg-indigo-600 text-white ring-indigo-100' : 'bg-slate-100 text-slate-500 ring-transparent'
            }`}>
              {"3"}
            </div>
            <div className="text-left">
              <p className={`text-xs font-bold leading-tight ${step === 3 ? 'text-indigo-600' : 'text-slate-800'}`}>Confirmación</p>
              <p className="text-[10px] text-slate-400 font-medium">Revisión y auditoría final</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main wizard layouts inside standard container */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm overflow-hidden" id="wizard-body-box">
        <AnimatePresence mode="wait">
          {/* STEP 1: SELECT PLANIFICATIONS */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <ListChecks className="h-4.5 w-4.5 text-indigo-500" />
                    Paso 1: Seleccionar planificaciones origen vigentes
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Sólo se permite migrar planificaciones cuyos ciclos de firmas estén aprobados y validados completamente.</p>
                </div>

                {/* Micro selection tools */}
                <div className="flex items-center gap-2 shrink-0" id="step1-controls">
                  <button 
                    onClick={handleSelectAll}
                    className="text-[10px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    Marcar Todos
                  </button>
                  <button 
                    onClick={handleDeselectAll}
                    className="text-[10px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    Desmarcar Todos
                  </button>
                  <button 
                    onClick={handleSelectMath}
                    className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 p-2 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    Marcar Matemáticas
                  </button>
                </div>
              </div>

              {/* Selection Table */}
              <div className="overflow-x-auto border border-slate-100 rounded-2xl" id="migration-sel-tbl">
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="p-3 pl-4 w-12">Seleccionar</th>
                      <th className="p-3">Planificación Académica</th>
                      <th className="p-3">Docente Responsable</th>
                      <th className="p-3">Periodo Actual</th>
                      <th className="p-3 text-right pr-4">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {approvedPlans.map((plan) => {
                      const isSelected = selectedPlanIds.includes(plan.id);
                      return (
                        <tr 
                          key={plan.id}
                          className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${isSelected ? 'bg-indigo-50/20' : ''}`}
                          onClick={() => handleCheckboxToggle(plan.id)}
                        >
                          <td className="p-3.5 pl-4" onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleCheckboxToggle(plan.id)}
                              className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer"
                              id={`mig-chk-${plan.id}`}
                            />
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-slate-800">{plan.title}</div>
                            <div className="text-[10px] text-slate-400 font-mono mt-0.5">{plan.code} — {plan.subject}</div>
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-2">
                              <img src={plan.teacherAvatar} alt={plan.teacher} className="h-6 w-6 rounded-lg object-cover ring-1 ring-slate-100" />
                              <span className="font-medium">{plan.teacher}</span>
                            </div>
                          </td>
                          <td className="p-3.5 font-bold text-slate-400">{plan.grade} (2026-I)</td>
                          <td className="p-3.5 text-right pr-4">
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider">
                              Vigente
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Progress and Continue action footer */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-100 text-xs" id="step1-footer">
                <span className="font-semibold text-slate-500">
                  <strong className="text-slate-800">{selectedPlanIds.length}</strong> de <strong className="text-slate-800">{approvedPlans.length}</strong> planes seleccionados.
                </span>
                <button 
                  disabled={selectedPlanIds.length === 0}
                  onClick={() => setStep(2)}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-indigo-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  id="btn-goto-step2"
                >
                  Continuar a Configurar Destino
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: DESTINATION CONFIGURATION */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Settings className="h-4.5 w-4.5 text-indigo-500" />
                  Paso 2: Parámetros del Ciclo de Destino
                </h3>
                <p className="text-xs text-slate-500 mt-1">Configura las fechas iniciales, alineación automática y políticas del nuevo ciclo lectivo.</p>
              </div>

              {/* Forms inputs split card layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-600" id="step2-fields">
                <div className="space-y-4">
                  {/* Select Destination Cycle field */}
                  <div className="space-y-2">
                    <label className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Ciclo Académico de Destino</label>
                    <select
                      value={targetCycle}
                      onChange={(e) => setTargetCycle(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer text-left font-semibold"
                    >
                      <option value="2026-II">Segundo Semestre Lectivo (2026-II)</option>
                      <option value="2027-I">Primer Semestre Lectivo (2027-I)</option>
                      <option value="2027-II">Segundo Semestre Lectivo (2027-II)</option>
                    </select>
                  </div>

                  {/* Date Selection field */}
                  <div className="space-y-2">
                    <label className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Fecha de Inicio Oficial del Semestre</label>
                    <div className="relative">
                      <input 
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Checkbox item 1 */}
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input 
                        type="checkbox"
                        checked={adjustCalendar}
                        onChange={(e) => setAdjustCalendar(e.target.checked)}
                        className="h-4.5 w-4.5 mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-slate-800">Alineación de Fechas Calendario</p>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Se reajustará automáticamente la planificación semana a semana restando o sumando días lectivos en base a feriados del periodo destino.</p>
                      </div>
                    </label>

                    {/* Checkbox item 2 */}
                    <label className="flex items-start gap-3 cursor-pointer group pt-2 border-t border-slate-100">
                      <input 
                        type="checkbox"
                        checked={keepSigners}
                        onChange={(e) => setKeepSigners(e.target.checked)}
                        className="h-4.5 w-4.5 mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-slate-800">Preservar Flujo de Firmas y Sello</p>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Conserva el coordinador, revisores técnicos y directivos autorizados asignados a este grado para la aprobación de la copia.</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Full span notes */}
                <div className="md:col-span-2 space-y-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Comentarios / Observaciones de la Sincronización</label>
                  <textarea 
                    rows={2}
                    placeholder="Escribe detalles complementarios aclaratorios sobre esta migración..."
                    value={migrationNotes}
                    onChange={(e) => setMigrationNotes(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-100 text-xs" id="step2-footer">
                <button 
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Atrás
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-indigo-500/10 transition-all cursor-pointer"
                  id="btn-goto-step3"
                >
                  Registar y Validar Copia
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CONFIRMATION & EXECUTION ANIMATIONS */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 text-slate-600"
            >
              {/* COMPILING WORK FOR USER */}
              {!isProcessing && !isCompleted && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
                      Paso 3: Sello y Revisión Final
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Valida los componentes que se clonarán y reajustarán a continuación para archivar el ciclo.</p>
                  </div>

                  {/* Grid summary specs representing Image 9 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl relative">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Periodo Origen</span>
                      <strong className="text-sm text-slate-800 mt-1 block">Ciclo 2026-I</strong>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl relative">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Periodo de Destino</span>
                      <strong className="text-sm text-indigo-600 mt-1 block">Ciclo {targetCycle}</strong>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl relative">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Planificaciones Clave</span>
                      <strong className="text-sm text-slate-800 mt-1 block">{selectedPlanIds.length} seleccionados</strong>
                    </div>

                    <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-xl relative">
                      <span className="text-[9px] uppercase tracking-wider text-emerald-600 font-bold block">Alineación de Fechas</span>
                      <strong className="text-sm text-emerald-700 mt-1 block">{adjustCalendar ? 'Activada' : 'Desactivada'}</strong>
                    </div>
                  </div>

                  {/* Warning advice box */}
                  <div className="p-4 bg-slate-50 rounded-2xl flex gap-3 text-slate-500 border border-slate-100">
                    <Users className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">Involucración del Docente</p>
                      <p className="text-[11px] leading-relaxed mt-0.5">Al ejecutar la migración, los docentes asignados recibirán correos solicitándoles el inicio de la actualización de fechas y revisiones. Sus firmas digitales vigentes del periodo 2026-I se archivarán correspondientemente bajo sellos de clonación.</p>
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="flex items-center justify-between pt-5 border-t border-slate-100 text-xs text-slate-500">
                    <button 
                      onClick={() => setStep(2)}
                      className="flex items-center justify-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Artrás
                    </button>
                    <button 
                      onClick={handleRunMigration}
                      className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5"
                      id="btn-execute-migration"
                    >
                      <Play className="h-4 w-4" />
                      Ejecutar Migración de Ciclo
                    </button>
                  </div>
                </div>
              )}

              {/* IS PROCESSING SCREEN ANIMATION */}
              {isProcessing && (
                <div className="text-center py-10 space-y-6" id="migration-processing-screen">
                  <div className="relative inline-flex items-center justify-center">
                    <div className="h-16 w-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
                    <Sparkles className="absolute h-6 w-6 text-indigo-500 animate-pulse" />
                  </div>

                  <div className="max-w-md mx-auto space-y-2">
                    <h3 className="font-bold text-slate-800 text-base">Migrando Planificaciones Académicas</h3>
                    <p className="text-xs text-slate-400 font-mono italic h-5 truncate" id="task-progress-label">{activeTask}</p>
                  </div>

                  <div className="max-w-xs mx-auto space-y-1.5">
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] font-bold text-slate-500">{progress}%</p>
                  </div>
                </div>
              )}

              {/* SUCESSFULLY COMPLETED CONGRATULATIONS SCREEN */}
              {isCompleted && (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-6 space-y-6"
                  id="migration-success-screen"
                >
                  <div className="p-3 bg-emerald-50 text-emerald-500 rounded-2xl inline-flex shadow-inner">
                    <CheckCircle className="h-12 w-12" />
                  </div>

                  <div className="max-w-md mx-auto space-y-2">
                    <h3 className="font-bold text-slate-800 text-base" id="mig-success-title">¡Migración de Ciclo Completada con Éxito!</h3>
                    <p className="text-xs text-slate-500 leading-relaxed px-4">
                      Se han clonado satisfactoriamente <strong className="text-indigo-600">{selectedPlanIds.length} planificaciones</strong> al periodo <strong>Segundo Semestre Lectivo (2026-II)</strong>. Se adaptaron las semanas calendarizadas y los docentes ya cuentan con un borrador inicial de trabajo listo en su biblioteca personal.
                    </p>
                  </div>

                  <div className="max-w-md mx-auto grid grid-cols-2 gap-3 text-xs">
                    <button 
                      onClick={() => onNavigateToTab('library')}
                      className="flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold p-3.5 rounded-xl border border-indigo-100 transition-all cursor-pointer"
                      id="btn-go-to-library-post"
                    >
                      <LibIcon className="h-4.5 w-4.5" />
                      Ir a mi Biblioteca
                    </button>
                    <button 
                      onClick={handleResetWizard}
                      className="flex items-center justify-center gap-2 bg-slate-150 hover:bg-slate-200 text-slate-700 font-bold p-3.5 rounded-xl border border-slate-250 transition-all cursor-pointer"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Nueva Migración
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
