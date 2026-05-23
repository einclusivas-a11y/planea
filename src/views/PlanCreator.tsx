import React, { useState, useRef, useEffect } from 'react';
import { Info, Target, BookOpen, Clock, Plus, Trash2, Save, X, Eye, FileText, CheckSquare, PlusCircle, Paperclip, CheckSquare as CheckSquareIcon } from 'lucide-react';
import { LessonPlan, SpecificObjective, Activity } from '../types';

interface PlanCreatorProps {
  initialPlan: LessonPlan;
  onSave: (updatedPlan: LessonPlan) => void;
  onCancel: () => void;
}

export default function PlanCreator({ initialPlan, onSave, onCancel }: PlanCreatorProps) {
  const [plan, setPlan] = useState<LessonPlan>(initialPlan);
  const [activeSection, setActiveSection] = useState<string>('datos');
  
  // Custom interactive dialog for adding new sequence activities
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [newActTitle, setNewActTitle] = useState('');
  const [newActDesc, setNewActDesc] = useState('');
  const [newActPhase, setNewActPhase] = useState<'Fase de Inicio' | 'Fase de Desarrollo' | 'Fase de Cierre'>('Fase de Desarrollo');
  const [newActDuration, setNewActDuration] = useState('30 min');
  const [newActAttachment, setNewActAttachment] = useState('');

  // Anchors for smooth scroll behavior & spy indicators
  const sectionRefs = {
    datos: useRef<HTMLDivElement>(null),
    objetivos: useRef<HTMLDivElement>(null),
    contenidos: useRef<HTMLDivElement>(null),
    actividades: useRef<HTMLDivElement>(null),
    evaluacion: useRef<HTMLDivElement>(null),
  };

  const handleScrollToSec = (sectionId: keyof typeof sectionRefs) => {
    setActiveSection(sectionId);
    sectionRefs[sectionId].current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // Objective Operations
  const handleGeneralObjectiveChange = (text: string) => {
    setPlan({ ...plan, generalObjective: text });
  };

  const handleAddSpecificObjective = () => {
    const nextNum = String(plan.specificObjectives.length + 1).padStart(2, '0');
    const newObj: SpecificObjective = {
      id: `sp-${Date.now()}`,
      num: nextNum,
      text: ''
    };
    setPlan({
      ...plan,
      specificObjectives: [...plan.specificObjectives, newObj]
    });
  };

  const handleUpdateSpecificObjective = (id: string, text: string) => {
    const updated = plan.specificObjectives.map(o => o.id === id ? { ...o, text } : o);
    setPlan({ ...plan, specificObjectives: updated });
  };

  const handleDeleteSpecificObjective = (id: string) => {
    const filtered = plan.specificObjectives.filter(o => o.id !== id);
    // Re-index numbering
    const reindexed = filtered.map((o, idx) => ({
      ...o,
      num: String(idx + 1).padStart(2, '0')
    }));
    setPlan({ ...plan, specificObjectives: reindexed });
  };

  // Content Category operations
  const handleToggleContentType = (key: 'conceptual' | 'procedural' | 'actitudinal') => {
    setPlan({
      ...plan,
      contentTypes: {
        ...plan.contentTypes,
        [key]: !plan.contentTypes[key]
      }
    });
  };

  const handleContentDescriptionChange = (text: string) => {
    setPlan({ ...plan, contentDescription: text });
  };

  // Activity list operations
  const handleAddActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActTitle.trim()) return;

    const newAct: Activity = {
      id: `act-${Date.now()}`,
      phase: newActPhase,
      duration: newActDuration,
      title: newActTitle.trim(),
      description: newActDesc.trim(),
      attachment: newActAttachment.trim() || undefined
    };

    setPlan({
      ...plan,
      activities: [...plan.activities, newAct]
    });

    // Reset fields
    setNewActTitle('');
    setNewActDesc('');
    setNewActPhase('Fase de Desarrollo');
    setNewActDuration('30 min');
    setNewActAttachment('');
    setIsActivityModalOpen(false);
  };

  const handleDeleteActivity = (id: string) => {
    const filtered = plan.activities.filter(a => a.id !== id);
    setPlan({ ...plan, activities: filtered });
  };

  return (
    <div className="flex gap-12 max-w-[1400px] mx-auto w-full relative">
      {/* Internal Anchor Links Navigation (Left Sticky Box) */}
      <nav className="w-48 sticky top-24 h-fit hidden lg:block">
        <p className="text-xs font-bold text-[#737783] uppercase mb-6 tracking-widest font-sans">Secciones</p>
        <ul className="space-y-4 border-l-2 border-[#c2c6d3]">
          {(['datos', 'objetivos', 'contenidos', 'actividades', 'evaluacion'] as const).map((sec) => {
            const labelsMap = {
              datos: 'Datos Generales',
              objetivos: 'Objetivos',
              contenidos: 'Contenidos',
              actividades: 'Actividades',
              evaluacion: 'Evaluación',
            };
            const isActive = activeSection === sec;
            return (
              <li key={sec}>
                <button
                  type="button"
                  onClick={() => handleScrollToSec(sec)}
                  className={`block text-left pl-4 -ml-[2px] border-l-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                    isActive
                      ? 'border-[#00346f] text-[#00346f] font-bold'
                      : 'border-transparent text-[#737783] hover:text-[#00346f]'
                  }`}
                >
                  {labelsMap[sec]}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Floating Quick Save Actions inside anchor wrapper */}
        <div className="mt-12 space-y-4">
          <button
            type="button"
            onClick={() => onSave(plan)}
            className="w-full bg-[#00346f] text-white py-4 px-6 rounded-lg font-bold shadow-lg hover:opacity-95 transition-opacity active:scale-95 duration-100 flex items-center justify-center gap-2 text-sm"
          >
            <Save className="w-5 h-5" />
            <span>Guardar Cambios</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full border border-[#737783] text-[#424751] py-3 px-6 rounded-lg font-bold hover:bg-[#dee8ff]/30 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <X className="w-5 h-5" />
            <span>Cancelar</span>
          </button>
        </div>
      </nav>

      {/* Actual Multi-Section Form Content */}
      <div className="flex-1 space-y-12 pb-24">
        {/* Editorial progress status bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#e7eeff]">
          <div className="flex items-center gap-2">
            <span className="font-headline text-2xl md:text-3xl font-black text-[#00346f]">
              Editando Plan de Estudios
            </span>
            <div className="flex items-center gap-1.5 ml-2">
              <span className="px-2 py-0.5 bg-[#dee8ff] text-[#00346f] text-[10px] font-bold rounded uppercase tracking-wider">
                Borrador
              </span>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider">
                Publicado
              </span>
            </div>
          </div>
          {/* Stepped progress visual indicator dots */}
          <div className="flex gap-1">
            <div className="h-1 w-8 bg-[#00346f] rounded-full"></div>
            <div className="h-1 w-8 bg-[#00346f]/50 rounded-full"></div>
            <div className="h-1 w-8 bg-[#c2c6d3] rounded-full"></div>
            <div className="h-1 w-8 bg-[#c2c6d3] rounded-full"></div>
          </div>
        </div>

        {/* Section: Datos Generales */}
        <section
          ref={sectionRefs.datos}
          id="datos"
          className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[#e7eeff] transition-all"
        >
          <header className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e7eeff]">
            <span className="p-2 bg-[#f0f3ff] text-[#00346f] rounded-lg">
              <Info className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-xl font-bold text-[#111c2d]">Datos Generales</h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424751] uppercase tracking-wider block">Materia / Asignatura</label>
              <input
                type="text"
                value={plan.subject}
                onChange={(e) => setPlan({ ...plan, subject: e.target.value })}
                className="w-full px-4 py-3 bg-[#f0f3ff] border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:ring-0 transition-all text-sm rounded-t-lg focus:outline-none"
                placeholder="Ej: Pensamiento Crítico"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424751] uppercase tracking-wider block">Grado / Nivel</label>
              <select
                value={plan.grade}
                onChange={(e) => setPlan({ ...plan, grade: e.target.value })}
                className="w-full px-4 py-3 bg-[#f0f3ff] border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:ring-0 transition-all text-sm rounded-t-lg focus:outline-none"
              >
                <option value="1ero Secundaria">1ero Secundaria</option>
                <option value="2do Secundaria">2do Secundaria</option>
                <option value="3ero Secundaria">3ero Secundaria</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424751] uppercase tracking-wider block">Fecha de Inicio</label>
              <input
                type="date"
                value={plan.startDate}
                onChange={(e) => setPlan({ ...plan, startDate: e.target.value })}
                className="w-full px-4 py-3 bg-[#f0f3ff] border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:ring-0 transition-all text-sm rounded-t-lg focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424751] uppercase tracking-wider block">Duración Estimada</label>
              <input
                type="text"
                value={plan.duration}
                onChange={(e) => setPlan({ ...plan, duration: e.target.value })}
                className="w-full px-4 py-3 bg-[#f0f3ff] border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:ring-0 transition-all text-sm rounded-t-lg"
                placeholder="Ej: 4 semanas"
              />
            </div>
          </div>
        </section>

        {/* Section: Objetivos */}
        <section
          ref={sectionRefs.objetivos}
          id="objetivos"
          className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[#e7eeff]"
        >
          <header className="flex items-center justify-between mb-6 pb-4 border-b border-[#e7eeff]">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#f0f3ff] text-[#00346f] rounded-lg">
                <Target className="w-5 h-5" />
              </span>
              <h2 className="font-headline text-xl font-bold text-[#111c2d]">Objetivos de Aprendizaje</h2>
            </div>
            <button
              type="button"
              onClick={handleAddSpecificObjective}
              className="flex items-center gap-1.5 text-[#00346f] text-xs font-bold hover:bg-[#dee8ff] px-3 py-1.5 rounded transition-colors"
            >
              <Plus className="w-4 h-4" /> Añadir
            </button>
          </header>

          <div className="space-y-6">
            {/* General Objective */}
            <div className="p-4 bg-[#f0f3ff] border-l-4 border-[#00346f] rounded-r-lg flex items-start gap-4">
              <div className="flex-1">
                <p className="text-xs font-bold text-[#111c2d] mb-1">Objetivo General</p>
                <textarea
                  value={plan.generalObjective}
                  onChange={(e) => handleGeneralObjectiveChange(e.target.value)}
                  className="w-full bg-transparent border-none focus:ring-0 text-sm p-0 placeholder:italic placeholder:text-[#737783] focus:outline-none focus:bg-white/40 rounded px-1 min-h-[50px] resize-y"
                  placeholder="Escriba el propósito principal de la planificación..."
                />
              </div>
            </div>

            {/* Specific Objectives Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {plan.specificObjectives.map((obj) => (
                <div key={obj.id} className="p-4 border border-[#c2c6d3] rounded-lg space-y-2 relative group hover:border-[#00346f] duration-150">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] uppercase font-bold text-[#737783]">
                      Específico {obj.num}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSpecificObjective(obj.id)}
                      className="text-[#737783] hover:text-red-600 transition-colors"
                      title="Eliminar Objetivo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    value={obj.text}
                    onChange={(e) => handleUpdateSpecificObjective(obj.id, e.target.value)}
                    className="w-full border-none focus:ring-0 p-0 text-xs bg-transparent h-16 resize-none focus:outline-none focus:bg-[#f0f3ff]/40 rounded"
                    placeholder="Definir indicador de logro específico..."
                  />
                </div>
              ))}

              {/* Responsive Dashed Add Card */}
              <button
                type="button"
                onClick={handleAddSpecificObjective}
                className="p-4 border border-dashed border-[#c2c6d3] hover:border-[#00346f] rounded-lg flex flex-col items-center justify-center text-[#737783] hover:text-[#00346f] cursor-pointer hover:bg-[#f0f3ff]/30 transition-all h-[116px] w-full"
              >
                <PlusCircle className="w-8 h-8 mb-1.5 opacity-80" />
                <span className="text-xs font-bold">Nuevo Específico</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section: Contenidos */}
        <section
          ref={sectionRefs.contenidos}
          id="contenidos"
          className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[#e7eeff]"
        >
          <header className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e7eeff]">
            <span className="p-2 bg-[#f0f3ff] text-[#00346f] rounded-lg">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-xl font-bold text-[#111c2d]">Contenidos y Saberes</h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Checkbox filters */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#111c2d] uppercase tracking-wider">Tipo de Contenido</h3>
              <div className="space-y-2.5">
                {(['conceptual', 'procedural', 'actitudinal'] as const).map((key) => {
                  const labelMap = {
                    conceptual: 'Conceptuales',
                    procedural: 'Procedimentales',
                    actitudinal: 'Actitudinales',
                  };
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => handleToggleContentType(key)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-[#f0f3ff]/50 transition-colors text-left ${
                        plan.contentTypes[key]
                          ? 'border-[#00346f] bg-[#dee8ff]/30 text-[#00346f]'
                          : 'border-[#c2c6d3] text-[#424751]'
                      }`}
                    >
                      <span className="text-xs font-bold">{labelMap[key]}</span>
                      <span className={`w-4 h-4 rounded flex items-center justify-center border ${
                        plan.contentTypes[key] ? 'bg-[#00346f] border-[#00346f] text-white' : 'border-[#c2c6d3]'
                      }`}>
                        {plan.contentTypes[key] && <CheckSquareIcon className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detailed Description Grid Area */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-bold text-[#111c2d] uppercase tracking-wider">Descripción Temática</h3>
              <div className="bg-[#f0f3ff] rounded-lg p-4 border border-[#c2c6d3] focus-within:ring-2 focus-within:ring-[#00346f]/20 transition-all">
                <textarea
                  value={plan.contentDescription}
                  onChange={(e) => handleContentDescriptionChange(e.target.value)}
                  className="w-full bg-transparent border-none focus:ring-0 text-xs p-0 min-h-[200px] font-mono leading-relaxed focus:outline-none"
                  placeholder="Estructure los temas y subtemas aquí..."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section: Actividades (Bento Grid layout style) */}
        <section
          ref={sectionRefs.actividades}
          id="actividades"
          className="space-y-6"
        >
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#f0f3ff] text-[#00346f] rounded-lg">
                <Clock className="w-5 h-5" />
              </span>
              <h2 className="font-headline text-xl font-bold text-[#111c2d]">Secuencia de Actividades</h2>
            </div>
            <button
              type="button"
              onClick={() => setIsActivityModalOpen(true)}
              className="bg-[#00346f] text-white px-4 py-2 rounded-lg text-xs font-bold shadow hover:opacity-90 flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Nueva Actividad
            </button>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {plan.activities.map((act) => (
              <div
                key={act.id}
                className="col-span-12 md:col-span-8 bg-white p-6 rounded-xl border border-[#c2c6d3] flex flex-col h-full shadow-sm relative group hover:border-[#00346f] transition-all"
              >
                {/* Trash trigger absolute to top right */}
                <button
                  type="button"
                  onClick={() => handleDeleteActivity(act.id)}
                  className="absolute top-4 right-4 text-[#737783] hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 duration-150"
                  title="Eliminar Actividad"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex justify-between items-start mb-4 pr-6">
                  <span className="px-3 py-1 bg-[#d8e3fb] text-[#00346f] text-[10px] font-bold rounded-full uppercase font-mono">
                    {act.phase}
                  </span>
                  <span className="text-xs text-[#737783] font-semibold flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#737783]" /> {act.duration}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-[#111c2d] mb-2">{act.title}</h4>
                <p className="text-xs text-[#424751] leading-relaxed flex-1 whitespace-pre-wrap">{act.description}</p>

                {act.attachment && (
                  <div className="mt-4 pt-4 border-t border-[#e7eeff] flex items-center gap-2 text-primary">
                    <Paperclip className="w-3.5 h-3.5 text-[#00346f]" />
                    <span className="text-[11px] font-bold text-[#00346f] truncate">{act.attachment}</span>
                  </div>
                )}
              </div>
            ))}

            {/* Add Activity Solid Blue Bento Grid Trigger block */}
            <button
              type="button"
              onClick={() => setIsActivityModalOpen(true)}
              className="col-span-12 md:col-span-4 bg-[#00346f] text-white p-6 rounded-xl flex flex-col justify-center items-center text-center hover:opacity-95 transition-all h-[200px] cursor-pointer group shadow-md"
            >
              <PlusCircle className="w-12 h-12 mb-2 opacity-75 group-hover:scale-110 transition-transform text-white" />
              <p className="text-xs font-bold text-white uppercase tracking-wider">Añadir Actividad</p>
              <p className="text-[10px] text-[#abc7ff] mt-1.5 max-w-[200px]">Presiona para agregar un nuevo bloque a la secuencia didáctica</p>
            </button>

            {/* Suggested Digital Resources embedded block (matching bento item design elements) */}
            <div className="col-span-12 bg-white p-6 rounded-xl border border-[#c2c6d3] shadow-sm relative overflow-hidden flex flex-col lg:flex-row gap-6 justify-between items-center">
              {/* Background soft layout silhouette simulation */}
              <div className="absolute right-0 top-0 bottom-0 pointer-events-none opacity-5 w-1/2">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK_HcvDXH-iVXi5gIBik3NySfo5Rsg813SGUr006_5vEjn2ESBGF-2SblD7tc-LN--W8AvPBl3anBtIdo5bTtr0KeY7XNy9BKFJrkplzUjh85EHCt_EC29bggO-IVR-Zdx8TXdER9wMgHBSHgxklc-WFxGdVmjb0bn67DV_lxeaH5IPBkQFj9Y5qIzCe74eFJVy54XX2gVpqUA2CPbQ-of7XTukllkbYWbI4Ew05Cdpl5CY9gEUwudE3lVXJ6Mbq8hF_tNxT9d8sE"
                  className="w-full h-full object-cover"
                  alt="silhouette"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative z-10 flex-1 space-y-2">
                <h4 className="text-sm font-bold text-[#00346f] flex items-center gap-1.5">
                  ⭐ Recursos Digitales Recomendados
                </h4>
                <p className="text-xs text-[#424751] max-w-lg leading-relaxed">
                  Basados en lógica y pensamiento heurístico, estos complementos de simulación aceleran el proceso en el aula.
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4 w-full lg:w-fit whitespace-nowrap">
                <div className="flex items-center gap-2 p-3 bg-[#f0f3ff] rounded-lg border border-[#e7eeff] text-xs font-bold text-[#00346f]">
                  <span>▶️</span> Plataforma Interactiva
                </div>
                <div className="flex items-center gap-2 p-3 bg-[#f0f3ff] rounded-lg border border-[#e7eeff] text-xs font-bold text-[#00346f]">
                  <span>💻</span> Simulador Virtual
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Evaluación */}
        <section
          ref={sectionRefs.evaluacion}
          id="evaluacion"
          className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[#e7eeff]"
        >
          <header className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e7eeff]">
            <span className="p-2 bg-[#f0f3ff] text-[#00346f] rounded-lg">
              <CheckSquare className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-xl font-bold text-[#111c2d]">Criterios de Evaluación</h2>
          </header>

          <div className="space-y-6">
            <div className="p-6 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3]">
              <h3 className="text-xs font-bold text-[#111c2d] uppercase tracking-wider mb-4">Instrumentos Sugeridos</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {plan.suggestedInstruments.map((inst) => {
                  const isSelected = plan.selectedInstrument === inst;
                  return (
                    <button
                      type="button"
                      key={inst}
                      onClick={() => setPlan({ ...plan, selectedInstrument: inst })}
                      className={`px-4 py-3 text-xs font-bold rounded-lg transition-all focus:outline-none ${
                        isSelected
                          ? 'bg-white border-2 border-[#00346f] text-[#00346f] shadow'
                          : 'bg-white border border-[#c2c6d3] text-[#424751] hover:border-[#00346f]'
                      }`}
                    >
                      {inst}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424751] uppercase tracking-wider block">Indicadores de Evaluación</label>
              <textarea
                value={plan.assessmentIndicators}
                onChange={(e) => setPlan({ ...plan, assessmentIndicators: e.target.value })}
                className="w-full px-4 py-3 bg-[#f0f3ff] border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:ring-0 transition-all text-xs rounded-t-lg min-h-[120px] focus:outline-none"
                placeholder="Enumere los nuevos indicadores clave de desempeño..."
              />
            </div>
          </div>
        </section>

        {/* Mobile quick save bar */}
        <div className="lg:hidden flex gap-4 pt-4 border-t border-[#e7eeff]">
          <button
            type="button"
            onClick={() => onSave(plan)}
            className="flex-1 bg-[#00346f] text-white py-3 px-4 rounded-lg font-bold text-sm text-center flex items-center justify-center gap-1.5"
          >
            <Save className="w-4.5 h-4.5" />
            <span>Guardar Cambios</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 border border-[#737783] text-[#424751] py-3 px-4 rounded-lg font-bold text-sm text-center"
          >
            Cancelar
          </button>
        </div>
      </div>

      {/* REACT ACTIVITY CREATION DIALOG (MODAL OVERLAY) */}
      {isActivityModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#111c2d]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#c2c6d3] shadow-2xl w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#e7eeff] flex justify-between items-center">
              <h3 className="font-headline text-lg font-bold text-[#00346f]">Agregar Nueva Actividad</h3>
              <button
                type="button"
                onClick={() => setIsActivityModalOpen(false)}
                className="p-1 hover:bg-[#dee8ff] rounded-full text-[#737783] hover:text-[#00346f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddActivitySubmit} className="p-6 space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Título de la Actividad</label>
                <input
                  type="text"
                  required
                  value={newActTitle}
                  onChange={(e) => setNewActTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                  placeholder="Ej: Análisis de Casos: El dilema del explorador"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Fase secuencia</label>
                  <select
                    value={newActPhase}
                    onChange={(e) => setNewActPhase(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                  >
                    <option value="Fase de Inicio">Fase de Inicio</option>
                    <option value="Fase de Desarrollo">Fase de Desarrollo</option>
                    <option value="Fase de Cierre">Fase de Cierre</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Duración Estimada</label>
                  <input
                    type="text"
                    required
                    value={newActDuration}
                    onChange={(e) => setNewActDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                    placeholder="Ej: 30 min, 1 hora"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Descripción de Actividades</label>
                <textarea
                  required
                  value={newActDesc}
                  onChange={(e) => setNewActDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs h-24 whitespace-pre-wrap focus:outline-none"
                  placeholder="Explique las acciones a realizar y las directrices dadas al estudiante de forma clara..."
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#737783] block mb-1">Recurso Adjunto (Opcional)</label>
                <input
                  type="text"
                  value={newActAttachment}
                  onChange={(e) => setNewActAttachment(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3ff] rounded-lg border border-[#c2c6d3] focus:border-[#00346f] text-xs focus:outline-none"
                  placeholder="Ej: Lectura_Logica_21.pdf"
                />
              </div>

              <div className="pt-4 border-t border-[#e7eeff] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsActivityModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#737783] hover:bg-[#f0f3ff] rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-[#00346f] text-white rounded-lg shadow-md hover:bg-[#004a99]"
                >
                  Agregar Actividad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
