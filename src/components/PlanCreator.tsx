import React, { useState } from 'react';
import { PlanEstudio, Actividad } from '../types';
import { 
  Info, 
  Target, 
  BookOpen, 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  Save, 
  X, 
  Search, 
  Bell, 
  HelpCircle, 
  User, 
  Sparkles,
  PlayCircle,
  Laptop,
  CheckCircle2,
  Paperclip,
  CheckSquare
} from 'lucide-react';

interface PlanCreatorProps {
  plan: PlanEstudio;
  onSave: (updatedPlan: PlanEstudio) => void;
  onNavigateToPreview: () => void;
  onNavigateToHistory: () => void;
}

export const PlanCreator: React.FC<PlanCreatorProps> = ({
  plan,
  onSave,
  onNavigateToPreview,
  onNavigateToHistory
}) => {
  // Local states for edit workspace
  const [materia, setMateria] = useState<string>(plan.materia);
  const [grado, setGrado] = useState<string>(plan.grado);
  const [fechaInicio, setFechaInicio] = useState<string>(plan.fechaInicio);
  const [duracionEstimada, setDuracionEstimada] = useState<string>(plan.duracionEstimada);
  
  const [objetivoGeneral, setObjetivoGeneral] = useState<string>(plan.objetivoGeneral);
  const [objetivosEspecificos, setObjetivosEspecificos] = useState<string[]>(plan.objetivosEspecificos);
  
  const [conceptual, setConceptual] = useState<boolean>(plan.tipoConceptual);
  const [procedimental, setProcedimental] = useState<boolean>(plan.tipoProcedimental);
  const [actitudinal, setActitudinal] = useState<boolean>(plan.tipoActitudinal);
  const [descripcionTematica, setDescripcionTematica] = useState<string>(plan.descripcionTematica);
  
  const [actividades, setActividades] = useState<Actividad[]>(plan.actividades);
  const [instrumento, setInstrumento] = useState<typeof plan.instrumentoSugerido>(plan.instrumentoSugerido);
  const [indicadores, setIndicadores] = useState<string>(plan.indicadoresEvaluacion);
  
  const [tempSearch, setTempSearch] = useState<string>('');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'datos' | 'objetivos' | 'contenidos' | 'actividades' | 'evaluacion'>('datos');

  // Handle addition of specific objectives
  const handleAddEspecifico = () => {
    setObjetivosEspecificos([...objetivosEspecificos, '']);
  };

  const handleEditEspecifico = (index: number, val: string) => {
    const updated = [...objetivosEspecificos];
    updated[index] = val;
    setObjetivosEspecificos(updated);
  };

  const handleRemoveEspecifico = (index: number) => {
    const updated = objetivosEspecificos.filter((_, i) => i !== index);
    setObjetivosEspecificos(updated);
  };

  // Add dummy activity
  const handleAddActivity = () => {
    const newAct: Actividad = {
      id: `act_${Date.now()}`,
      fase: 'Fase de Desarrollo',
      titulo: 'Exploración Autónoma: ' + (materia.includes('cel') || materia.includes('Biol') ? 'Simulaciones Celulares 3D' : 'Mapas Argumentativos Simbólicos'),
      duracion: '30 min',
      descripcion: 'Los estudiantes experimentan con herramientas interactivas recomendadas y debaten hallazgos basados en los criterios establecidos.',
      recursos: ['Guía_Metodologia_Pro.pdf']
    };
    setActividades([...actividades, newAct]);
    setActiveTab('actividades');
    alert('¡Se ha agregado una nueva actividad con éxito a la secuencia didáctica!');
  };

  const handleRemoveActivity = (id: string) => {
    const updated = actividades.filter(act => act.id !== id);
    setActividades(updated);
  };

  const handleSaveWorkspace = () => {
    const updatedPlan: PlanEstudio = {
      ...plan,
      materia,
      grado,
      fechaInicio,
      duracionEstimada,
      objetivoGeneral,
      objetivosEspecificos: objetivosEspecificos.filter(o => o.trim() !== ''),
      tipoConceptual: conceptual,
      tipoProcedimental: procedimental,
      tipoActitudinal: actitudinal,
      descripcionTematica,
      actividades,
      instrumentoSugerido: instrumento,
      indicadoresEvaluacion: indicadores,
      ultimaActualizacion: 'Hoy, ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
    onSave(updatedPlan);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 4000);
  };

  // Highlight specific headings based on user clicking them (or auto-scroll navigation simulator)
  const scrollToSection = (id: typeof activeTab) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a12] text-[#e8e0f0] font-body selection:bg-[#ff2d78]/30 relative pb-16">
      
      {/* Decorative cyber backdrop lights */}
      <div className="absolute top-[-150px] right-[-100px] w-96 h-96 bg-[#ff2d78]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[200px] left-[-80px] w-88 h-88 bg-[#00f2ff]/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Embedded High Fidelity top bar inside Creator */}
      <header className="flex justify-between items-center w-full px-8 md:px-12 h-20 z-40 sticky top-0 bg-[#0a0a12]/80 backdrop-blur-md border-b border-[#302840]/30">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a098b0] w-4 h-4" />
            <input 
              value={tempSearch}
              onChange={(e) => setTempSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-[#141422] border border-[#302840]/30 rounded-full text-xs text-[#e8e0f0] focus:outline-none focus:border-[#00f2ff]/50 focus:ring-1 focus:ring-[#00f2ff]/20 transition-all placeholder:text-[#a098b0]/40 font-space" 
              placeholder="Buscar planes o recursos..." 
              type="text"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => alert('No hay nuevas notificaciones de tutoría.')} 
            className="relative p-2 text-[#a098b0] hover:text-[#ff2d78] transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff2d78] rounded-full"></span>
          </button>
          
          <button 
            onClick={onNavigateToPreview} 
            className="p-2 text-[#a098b0] hover:text-[#00f2ff] transition-colors cursor-pointer hidden sm:inline-block"
            title="Vista Previa de Terminal"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          
          <div className="h-8 w-[1px] bg-[#302840]/40"></div>
          
          <button 
            onClick={onNavigateToHistory}
            className="flex items-center gap-2 px-3 py-1.5 border border-[#00f2ff]/25 rounded-lg hover:bg-[#00f2ff]/5 transition-all text-[#00f2ff] cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span className="text-[10px] font-space uppercase tracking-wider font-bold">Mi Cuenta</span>
          </button>
        </div>
      </header>

      {/* Editor Inner Layout Workspace */}
      <div className="flex-1 px-6 md:px-12 py-8 flex flex-col lg:flex-row gap-12 max-w-[1440px] mx-auto w-full relative z-10">
        
        {/* Left Interactive Nav Steps Menu */}
        <nav className="w-full lg:w-56 sticky top-28 h-fit shrink-0">
          <p className="text-[10px] font-space font-extrabold text-[#00f2ff] uppercase mb-6 tracking-[0.2em] neon-text-cyan flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> MÓDULOS DEL PLAN
          </p>
          
          <ul className="space-y-4 relative pl-0">
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#302840]/30"></div>
            
            <li>
              <button 
                onClick={() => scrollToSection('datos')}
                className={`w-full text-left pl-6 py-1 text-xs font-space uppercase tracking-widest relative cursor-pointer transition-all ${
                  activeTab === 'datos' 
                    ? 'font-bold text-[#ff2d78] before:absolute before:left-[-1px] before:top-0 before:bottom-0 before:w-[3px] before:bg-[#ff2d78] before:shadow-[0_0_8px_#ff2d78]' 
                    : 'text-[#a098b0] hover:text-[#00f2ff]'
                }`}
              >
                Datos Generales
              </button>
            </li>

            <li>
              <button 
                onClick={() => scrollToSection('objetivos')}
                className={`w-full text-left pl-6 py-1 text-xs font-space uppercase tracking-widest relative cursor-pointer transition-all ${
                  activeTab === 'objetivos' 
                    ? 'font-bold text-[#ff2d78] before:absolute before:left-[-1px] before:top-0 before:bottom-0 before:w-[3px] before:bg-[#ff2d78] before:shadow-[0_0_8px_#ff2d78]' 
                    : 'text-[#a098b0] hover:text-[#00f2ff]'
                }`}
              >
                Objetivos
              </button>
            </li>

            <li>
              <button 
                onClick={() => scrollToSection('contenidos')}
                className={`w-full text-left pl-6 py-1 text-xs font-space uppercase tracking-widest relative cursor-pointer transition-all ${
                  activeTab === 'contenidos' 
                    ? 'font-bold text-[#ff2d78] before:absolute before:left-[-1px] before:top-0 before:bottom-0 before:w-[3px] before:bg-[#ff2d78] before:shadow-[0_0_8px_#ff2d78]' 
                    : 'text-[#a098b0] hover:text-[#00f2ff]'
                }`}
              >
                Contenidos y Saberes
              </button>
            </li>

            <li>
              <button 
                onClick={() => scrollToSection('actividades')}
                className={`w-full text-left pl-6 py-1 text-xs font-space uppercase tracking-widest relative cursor-pointer transition-all ${
                  activeTab === 'actividades' 
                    ? 'font-bold text-[#ff2d78] before:absolute before:left-[-1px] before:top-0 before:bottom-0 before:w-[3px] before:bg-[#ff2d78] before:shadow-[0_0_8px_#ff2d78]' 
                    : 'text-[#a098b0] hover:text-[#00f2ff]'
                }`}
              >
                Secuencia Actividades
              </button>
            </li>

            <li>
              <button 
                onClick={() => scrollToSection('evaluacion')}
                className={`w-full text-left pl-6 py-1 text-xs font-space uppercase tracking-widest relative cursor-pointer transition-all ${
                  activeTab === 'evaluacion' 
                    ? 'font-bold text-[#ff2d78] before:absolute before:left-[-1px] before:top-0 before:bottom-0 before:w-[3px] before:bg-[#ff2d78] before:shadow-[0_0_8px_#ff2d78]' 
                    : 'text-[#a098b0] hover:text-[#00f2ff]'
                }`}
              >
                Criterios Evaluación
              </button>
            </li>
          </ul>

          <div className="mt-12 space-y-4">
            <button 
              onClick={handleSaveWorkspace}
              className="w-full bg-[#ff2d78] text-white py-3.5 px-4 rounded-lg font-space font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,45,120,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Save className="w-4 h-4" /> GUARDAR PLAN
            </button>

            <button 
              onClick={() => {
                const conf = window.confirm('¿Desea descartar cambios no guardados en el plan de estudios?');
                if (conf) {
                  onNavigateToPreview();
                }
              }}
              className="w-full border border-[#302840]/70 text-[#a098b0] py-2.5 px-4 rounded-lg font-space text-[10px] uppercase tracking-widest hover:bg-[#1e1e30] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Cancelar
            </button>

            <button 
              onClick={onNavigateToHistory}
              className="w-full bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/30 py-2.5 px-4 rounded-lg font-space text-[9px] uppercase tracking-widest hover:bg-[#00f2ff]/20 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              Comparativa Historial
            </button>
          </div>
        </nav>

        {/* Form Interactive Core Body */}
        <div className="flex-1 space-y-12 pb-24">
          
          {/* Main Workspace Header & Stepper */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
            <div className="space-y-1 text-left">
              <div className="flex items-center gap-3">
                <h1 className="font-sora text-2xl font-black text-white tracking-tight">
                  Editando Plan de Estudios
                </h1>
                <span className="px-2.5 py-0.5 bg-[#141422] text-[#00f2ff] border border-[#00f2ff]/30 text-[10px] font-space font-bold rounded uppercase tracking-wider">
                  Borrador
                </span>
              </div>
              <p className="text-[#a098b0] text-xs font-space tracking-wide">
                Última auto-sincronización remota: {plan.ultimaActualizacion}
              </p>
            </div>

            {/* Simulated stepper indicators matching image 3 */}
            <div className="flex gap-2">
              <div onClick={() => scrollToSection('datos')} className={`h-1.5 w-10 rounded-full cursor-pointer transition-all ${activeTab === 'datos' ? 'bg-[#ff2d78] shadow-[0_0_8px_#ff2d78]' : 'bg-[#1e1e30]'}`}></div>
              <div onClick={() => scrollToSection('objetivos')} className={`h-1.5 w-10 rounded-full cursor-pointer transition-all ${activeTab === 'objetivos' ? 'bg-[#ff2d78] shadow-[0_0_8px_#ff2d78]' : 'bg-[#1e1e30]'}`}></div>
              <div onClick={() => scrollToSection('contenidos')} className={`h-1.5 w-10 rounded-full cursor-pointer transition-all ${activeTab === 'contenidos' ? 'bg-[#ff2d78] shadow-[0_0_8px_#ff2d78]' : 'bg-[#1e1e30]'}`}></div>
              <div onClick={() => scrollToSection('actividades')} className={`h-1.5 w-10 rounded-full cursor-pointer transition-all ${activeTab === 'actividades' ? 'bg-[#ff2d78] shadow-[0_0_8px_#ff2d78]' : 'bg-[#1e1e30]'}`}></div>
              <div onClick={() => scrollToSection('evaluacion')} className={`h-1.5 w-10 rounded-full cursor-pointer transition-all ${activeTab === 'evaluacion' ? 'bg-[#ff2d78] shadow-[0_0_8px_#ff2d78]' : 'bg-[#1e1e30]'}`}></div>
            </div>
          </div>

          {/* SECTION: Datos Generales */}
          <section 
            id="datos" 
            onClick={() => setActiveTab('datos')}
            className={`glass-dark p-6 rounded-2xl border transition-all relative overflow-hidden ${
              activeTab === 'datos' ? 'neon-border-pink bg-[#111118]/80' : 'border-[#302840]/30 bg-[#0f0f1a]/50'
            }`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff2d78]/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <header className="flex items-center gap-4 mb-8 pb-4 border-b border-[#302840]/30 text-left">
              <span className="material-symbols-outlined text-[#ff2d78] bg-[#ff2d78]/10 p-2.5 rounded-xl">
                <Info className="w-5 h-5" />
              </span>
              <h2 className="text-sm font-space font-extrabold uppercase tracking-widest text-[#e8e0f0]">
                Datos Generales
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="space-y-2">
                <label className="text-[10px] font-space font-extrabold text-[#ff2d78] uppercase tracking-wider">
                  Materia / Asignatura de Referencia
                </label>
                <input 
                  value={materia}
                  onChange={(e) => setMateria(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0a0a12]/60 border border-[#302840]/35 rounded-xl text-sm text-[#e8e0f0] focus:border-[#ff2d78]/60 focus:ring-1 focus:ring-[#ff2d78]/10 transition-all font-inter"
                  placeholder="Ej: Pensamiento Crítico" 
                  type="text"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-space font-extrabold text-[#ff2d78] uppercase tracking-wider">
                  Grado / Nivel Académico
                </label>
                <select 
                  value={grado}
                  onChange={(e) => setGrado(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0a0a12]/60 border border-[#302840]/35 rounded-xl text-sm text-[#e8e0f0] focus:border-[#ff2d78]/60 focus:ring-1 focus:ring-[#ff2d78]/10 transition-all cursor-pointer font-inter"
                >
                  <option value="3ero Secundaria">3ero Secundaria</option>
                  <option value="8vo Grado Educación Básica">8vo Grado Educación Básica</option>
                  <option value="1ero Secundaria">1ero Secundaria</option>
                  <option value="2do Secundaria">2do Secundaria</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-space font-extrabold text-[#ff2d78] uppercase tracking-wider">
                  Fecha de Inicio Oficial
                </label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a098b0] w-4 h-4" />
                  <input 
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0a0a12]/60 border border-[#302840]/35 rounded-xl text-sm text-[#e8e0f0] focus:border-[#ff2d78]/60 cursor-pointer font-inter"
                    type="date"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-space font-extrabold text-[#ff2d78] uppercase tracking-wider">
                  Duración Estimada
                </label>
                <div className="relative">
                  <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a098b0] w-4 h-4" />
                  <input 
                    value={duracionEstimada}
                    onChange={(e) => setDuracionEstimada(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0a0a12]/60 border border-[#302840]/35 rounded-xl text-sm text-[#e8e0f0] focus:border-[#ff2d78]/60 focus:ring-1 focus:ring-[#ff2d78]/10 font-inter"
                    placeholder="Ej: 4 semanas"
                    type="text"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: Objetivos de Aprendizaje */}
          <section 
            id="objetivos" 
            onClick={() => setActiveTab('objetivos')}
            className={`glass-dark p-6 rounded-2xl border transition-all ${
              activeTab === 'objetivos' ? 'neon-border-cyan bg-[#111118]/80' : 'border-[#302840]/30 bg-[#0f0f1a]/50'
            }`}
          >
            <header className="flex items-center justify-between mb-8 pb-4 border-b border-[#302840]/30">
              <div className="flex items-center gap-4 text-left">
                <span className="material-symbols-outlined text-[#00f2ff] bg-[#00f2ff]/10 p-2.5 rounded-xl">
                  <Target className="w-5 h-5" />
                </span>
                <h2 className="text-sm font-space font-extrabold uppercase tracking-widest text-[#e8e0f0]">
                  Objetivos de Aprendizaje
                </h2>
              </div>
              
              <button 
                onClick={handleAddEspecifico}
                className="flex items-center gap-1 text-[#00f2ff] text-[10px] font-space font-extrabold uppercase tracking-wider hover:neon-text-cyan transition-all px-3 py-1.5 bg-[#00f2ff]/10 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Añadir
              </button>
            </header>

            <div className="space-y-6 text-left">
              <div className="p-5 bg-[#141422] border-l-4 border-[#00f2ff] rounded-r-2xl flex flex-col gap-2 relative">
                <p className="text-[9px] font-space font-extrabold text-[#00f2ff] uppercase tracking-wider">
                  Objetivo General Pedagógico
                </p>
                <textarea 
                  value={objetivoGeneral}
                  onChange={(e) => setObjetivoGeneral(e.target.value)}
                  className="w-full bg-transparent border-none focus:ring-0 text-[#e8e0f0] text-sm leading-relaxed p-0 placeholder:italic placeholder:text-[#a098b0]/30 resize-none font-inter"
                  placeholder="Escriba el propósito principal de la planificación de la unidad..."
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Render dynamic interactive objective items */}
                {objetivosEspecificos.map((obj, idx) => (
                  <div 
                    key={idx}
                    className="p-5 bg-[#0e0e18] border border-[#302840]/35 rounded-2xl space-y-3 hover:border-[#00f2ff]/40 transition-all group relative"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] uppercase font-space font-bold text-[#a098b0] tracking-[0.2em]">
                        Objetivo Específico 0{idx + 1}
                      </span>
                      <button 
                        onClick={() => handleRemoveEspecifico(idx)}
                        className="text-[#a098b0]/55 hover:text-[#ff4444] transition-colors cursor-pointer opacity-0 group-hover:opacity-100 p-0.5"
                        title="Remover"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    
                    <textarea 
                      value={obj}
                      onChange={(e) => handleEditEspecifico(idx, e.target.value)}
                      className="w-full border-none focus:ring-0 p-0 text-xs text-[#e8e0f0] bg-transparent h-16 placeholder:text-[#a098b0]/30 font-inter resize-none"
                      placeholder="Escribir indicador o subobjetivo clave del docente..."
                    />
                  </div>
                ))}

                {/* Simulated visual specific objective add action card */}
                <div 
                  onClick={handleAddEspecifico}
                  className="p-5 border-2 border-[#302840]/40 border-dashed rounded-2xl flex flex-col items-center justify-center text-[#a098b0]/50 cursor-pointer hover:border-[#00f2ff]/30 hover:bg-[#00f2ff]/5 transition-all group min-h-[110px]"
                >
                  <Plus className="w-6 h-6 mb-1 text-[#a098b0]/40 group-hover:text-[#00f2ff] group-hover:scale-110 duration-300" />
                  <span className="text-[9px] font-space font-bold uppercase tracking-widest group-hover:text-[#00f2ff]">
                    Nuevo Específico
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: Contenidos y Saberes */}
          <section 
            id="contenidos" 
            onClick={() => setActiveTab('contenidos')}
            className={`glass-dark p-6 rounded-2xl border transition-all ${
              activeTab === 'contenidos' ? 'neon-border-pink bg-[#111118]/80' : 'border-[#302840]/30 bg-[#0f0f1a]/50'
            }`}
          >
            <header className="flex items-center gap-4 mb-8 pb-4 border-b border-[#302840]/30 text-left">
              <span className="material-symbols-outlined text-[#ff2d78] bg-[#ff2d78]/10 p-2.5 rounded-xl block">
                <BookOpen className="w-5 h-5 font-bold" />
              </span>
              <h2 className="text-sm font-space font-extrabold uppercase tracking-widest text-[#e8e0f0]">
                Contenidos y Saberes
              </h2>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
              <div className="space-y-4">
                <h3 className="text-[10px] font-space font-extrabold text-[#e8e0f0] uppercase tracking-widest border-l-2 border-[#ff2d78] pl-3">
                  Tipos de Contenido
                </h3>
                
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#302840]/35 bg-[#0a0a12]/30 cursor-pointer hover:border-[#ff2d78]/50 hover:bg-[#ff2d78]/5 transition-all group">
                    <input 
                      type="checkbox" 
                      checked={conceptual}
                      onChange={(e) => setConceptual(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-[#302840]/50 bg-transparent text-[#ff2d78] focus:ring-[#ff2d78] accent-[#ff2d78]"
                    />
                    <span className="text-xs font-semibold text-[#a098b0] group-hover:text-white">Conceptuales</span>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#302840]/35 bg-[#0a0a12]/30 cursor-pointer hover:border-[#ff2d78]/50 hover:bg-[#ff2d78]/5 transition-all group">
                    <input 
                      type="checkbox" 
                      checked={procedimental}
                      onChange={(e) => setProcedimental(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-[#302840]/50 bg-transparent text-[#ff2d78] focus:ring-[#ff2d78] accent-[#ff2d78]"
                    />
                    <span className="text-xs font-semibold text-[#a098b0] group-hover:text-white">Procedimentales</span>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#302840]/35 bg-[#0a0a12]/30 cursor-pointer hover:border-[#ff2d78]/50 hover:bg-[#ff2d78]/5 transition-all group">
                    <input 
                      type="checkbox" 
                      checked={actitudinal}
                      onChange={(e) => setActitudinal(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-[#302840]/50 bg-transparent text-[#ff2d78] focus:ring-[#ff2d78] accent-[#ff2d78]"
                    />
                    <span className="text-xs font-semibold text-[#a098b0] group-hover:text-white">Actitudinales</span>
                  </label>
                </div>
              </div>

              {/* Temáticas description list */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-[10px] font-space font-extrabold text-[#e8e0f0] uppercase tracking-widest border-l-2 border-[#ff2d78] pl-3 font-bold">
                  Descripción Temática Estructurada
                </h3>
                
                <div className="h-44 bg-[#0a0a12]/50 rounded-2xl p-4 border border-[#302840]/35 focus-within:border-[#ff2d78]/50 focus-within:ring-2 focus-within:ring-[#ff2d78]/10 transition-all">
                  <textarea 
                    value={descripcionTematica}
                    onChange={(e) => setDescripcionTematica(e.target.value)}
                    className="w-full h-full bg-transparent border-none focus:ring-0 text-[#e8e0f0] text-xs leading-relaxed font-space placeholder:text-[#a098b0]/20 resize-none font-inter"
                    placeholder="Estructure las unidades, temas y subtemas específicos que el docente evaluará en este ciclo curricular..."
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: Secuencia de Actividades */}
          <section 
            id="actividades" 
            onClick={() => setActiveTab('actividades')}
            className="space-y-6 text-left"
          >
            <div className="flex items-center justify-between border-b border-[#302840]/20 pb-2">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[#00f2ff] bg-[#00f2ff]/10 p-2.5 rounded-xl shadow-[0_0_12px_rgba(0,242,255,0.08)]">
                  <CheckSquare className="w-5 h-5 font-bold" />
                </span>
                <h2 className="text-sm font-space font-extrabold uppercase tracking-widest text-[#e8e0f0]">
                  Secuencia de Actividades
                </h2>
              </div>

              <button 
                onClick={handleAddActivity}
                className="text-[10px] font-space font-bold text-[#00f2ff] border border-[#00f2ff]/30 px-3 py-1.5 hover:bg-[#00f2ff]/15 rounded uppercase tracking-wider cursor-pointer"
              >
                + Actividad Rápida
              </button>
            </div>

            {/* Bento Grid layout replica */}
            <div className="grid grid-cols-12 gap-6 items-stretch">
              
              {/* Dynamic Activities List */}
              {actividades.map((act, idx) => (
                <div 
                  key={act.id}
                  className="col-span-12 md:col-span-8 bg-[#111118] p-6 border border-[#302840]/30 rounded-2xl flex flex-col justify-between group h-full relative overflow-hidden transition-all hover:border-[#00f2ff]/40"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f2ff]/3 rounded-full blur-[80px] pointer-events-none"></div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-2.5 py-0.5 bg-[#00f2ff]/10 border border-[#00f2ff]/20 text-[#00f2ff] text-[9px] font-space font-extrabold rounded-full uppercase tracking-wider">
                      {act.fase}
                    </span>
                    <div className="flex items-center gap-1 text-[#a098b0] text-[10px] uppercase font-space">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{act.duracion}</span>
                    </div>
                  </div>

                  <div className="text-left flex-1 flex flex-col justify-start">
                    <h4 className="text-sm font-bold text-white mb-2 tracking-tight group-hover:text-[#00f2ff] transition-all">
                      {act.titulo}
                    </h4>
                    <p className="text-xs text-[#a098b0] leading-relaxed font-inter">
                      {act.descripcion}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#302840]/20 flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-2">
                      {act.recursos.map((rec, rIdx) => (
                        <span 
                          key={rIdx} 
                          className="flex items-center gap-1.5 px-2 py-1 bg-[#141422] rounded border border-[#302840]/30 text-[9px] text-[#00f2ff] font-space font-bold uppercase cursor-pointer hover:bg-[#00f2ff]/10"
                        >
                          <Paperclip className="w-3 h-3" />
                          {rec}
                        </span>
                      ))}
                    </div>
                    
                    <button 
                      onClick={() => handleRemoveActivity(act.id)}
                      className="text-[#a098b0]/40 hover:text-[#ff4444] transition-colors cursor-pointer p-1"
                      title="Eliminar Actividad"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Bento Card 2: Interactive Add Button matching the aesthetic of screen 3 purple card */}
              <div 
                onClick={handleAddActivity}
                className="col-span-12 md:col-span-4 bg-gradient-to-br from-[#ff2d78] to-[#ff2d78]/60 p-6 rounded-3xl flex flex-col justify-center items-center text-center shadow-[0_4px_15px_rgba(255,45,120,0.25)] hover:shadow-[0_8px_30px_rgba(255,45,120,0.45)] transition-all cursor-pointer group active:scale-95"
              >
                <Plus className="w-10 h-10 mb-2 text-white/90 group-hover:scale-110 group-hover:rotate-90 duration-500" />
                <p className="text-xs font-space font-extrabold text-white uppercase tracking-[0.15em] mb-1">
                  Añadir Actividad
                </p>
                <p className="text-[9px] text-white/70 uppercase tracking-widest font-space font-normal">
                  Fase de Desarrollo / Cierre
                </p>
              </div>

              {/* Bento Card 3: Static informational box */}
              <div className="col-span-12 md:col-span-5 bg-[#111118]/60 p-6 rounded-2xl border border-[#302840]/25 text-left flex flex-col justify-between">
                <div>
                  <span className="text-[8px] font-space font-bold text-[#a098b0] uppercase tracking-widest block mb-2">Metodología general</span>
                  <h4 className="text-xs font-bold text-[#e8e0f0] tracking-tight mb-2">Pedagogía por Descubrimiento</h4>
                  <p className="text-[11px] text-[#a098b0] leading-relaxed font-inter">
                    Se propone una secuencia autorregulada donde el docente actúa como facilitador, utilizando rúbricas estandarizadas para medir el avance crítico autónomo del alumno.
                  </p>
                </div>
                <div className="h-1 bg-[#ff2d78] w-2/3 rounded mt-4"></div>
              </div>

              {/* Bento Card 4: Digital assets list with high-fidelity background card graphic */}
              <div className="col-span-12 md:col-span-7 bg-[#141422] border border-[#302840]/30 rounded-2xl overflow-hidden relative min-h-[180px] group flex flex-col justify-end p-6">
                {/* Background futuristic classroom graphic with low opacity */}
                <img 
                  alt="Aula Futurista" 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 filter grayscale group-hover:grayscale-0 group-hover:opacity-25 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK_HcvDXH-iVXi5gIBik3NySfo5Rsg813SGUr006_5vEjn2ESBGF-2SblD7tc-LN--W8AvPBl3anBtIdo5bTtr0KeY7XNy9BKFJrkplzUjh85EHCt_EC29bggO-IVR-Zdx8TXdER9wMgHBSHgxklc-WFxGdVmjb0bn67DV_lxeaH5IPBkQFj9Y5qIzCe74eFJVy54XX2gVpqUA2CPbQ-of7XTukllkbYWbI4Ew05Cdpl5CY9gEUwudE3lVXJ6Mbq8hF_tNxT9d8sE"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/30 to-transparent"></div>
                
                <div className="relative z-10 text-left">
                  <h4 className="text-xs font-space font-bold text-[#00f2ff] uppercase tracking-wider mb-3 neon-text-cyan flex items-center gap-1.5">
                    Recursos Digitales Sugeridos
                  </h4>
                  <ul className="space-y-2 text-xs text-[#e8e0f0]">
                    <li className="flex items-center gap-2 bg-[#141422]/80 backdrop-blur-sm p-2 rounded border border-[#302840]/50">
                      <PlayCircle className="w-4 h-4 text-[#00f2ff] shrink-0" />
                      <span>{conceptual ? 'Simulador Químico y Biológico Interactivo Web' : 'Visualizador de Diagramas de Flujo y Silogismos'}</span>
                    </li>
                    <li className="flex items-center gap-2 bg-[#141422]/80 backdrop-blur-sm p-2 rounded border border-[#302840]/50">
                      <Laptop className="w-4 h-4 text-[#00f2ff] shrink-0" />
                      <span>Modelador 3D para Alumnos Vocacionales</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION: Evaluación y Rúbricas */}
          <section 
            id="evaluacion" 
            onClick={() => setActiveTab('evaluacion')}
            className={`glass-dark p-6 rounded-2xl border transition-all ${
              activeTab === 'evaluacion' ? 'neon-border-cyan bg-[#111118]/80' : 'border-[#302840]/30 bg-[#0f0f1a]/50'
            }`}
          >
            <header className="flex items-center gap-4 mb-8 pb-4 border-b border-[#302840]/30 text-left">
              <span className="material-symbols-outlined text-[#00f2ff] bg-[#00f2ff]/10 p-2.5 rounded-xl block">
                <CheckSquare className="w-5 h-5 font-bold" />
              </span>
              <h2 className="text-sm font-space font-extrabold uppercase tracking-widest text-[#e8e0f0]">
                Criterios de Evaluación
              </h2>
            </header>

            <div className="space-y-6 text-left">
              <div className="p-5 bg-[#141422] border border-[#302840]/25 rounded-2xl">
                <h3 className="text-[10px] font-space font-extrabold mb-4 text-[#e8e0f0] uppercase tracking-widest border-l-2 border-[#00f2ff] pl-3 font-bold">
                  Instrumento de Evaluación Sugerido
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {(['RÚBRICA', 'ESCALA ESTIMATIVA', 'LISTA DE COTEJO', 'PORTFOLIO'] as const).map((inst) => (
                    <button 
                      key={inst}
                      type="button"
                      onClick={() => setInstrumento(inst)}
                      className={`px-3 py-3 rounded-xl font-space font-bold text-[10px] tracking-wider transition-all border uppercase cursor-pointer ${
                        instrumento === inst 
                          ? 'bg-[#00f2ff]/10 border-[#00f2ff] text-[#00f2ff] shadow-[0_0_12px_rgba(0,242,255,0.15)] font-extrabold' 
                          : 'bg-[#141422]/60 border-[#302840]/40 text-[#a098b0] hover:border-[#00f2ff]/30 hover:text-white'
                      }`}
                    >
                      {inst}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-space font-extrabold text-[#00f2ff] uppercase tracking-wider block">
                  Criterios e Indicadores de Logro
                </label>
                <textarea 
                  value={indicadores}
                  onChange={(e) => setIndicadores(e.target.value)}
                  className="w-full px-4 py-3.5 bg-[#0a0a12]/60 border border-[#302840]/35 rounded-2xl text-xs text-[#e8e0f0] focus:border-[#00f2ff]/60 focus:ring-1 focus:ring-[#00f2ff]/10 transition-all font-inter placeholder:text-[#a098b0]/30"
                  placeholder="Defina los indicadores de logro específicos. Ej: 1. El alumno traduce lenguaje natural..."
                  rows={4}
                />
              </div>
            </div>
          </section>

        </div>

      </div>

      {/* Floating success feedback message bar */}
      {saveSuccess && (
        <div className="fixed bottom-8 right-8 bg-[#141422] border border-[#ff2d78] hover:shadow-[0_0_15px_#ff2d78] px-6 py-4 shadow-xl z-50 rounded flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-[#ff2d78] animate-bounce" />
          <div className="flex flex-col text-left">
            <span className="text-white text-xs font-space font-bold uppercase tracking-wider">
              ¡GUARDANDO BORRADOR CON ÉXITO!
            </span>
            <span className="text-[#a098b0] text-[10px] uppercase font-space">
              Version 4.0 Actualizada y autorizada localmente.
            </span>
          </div>
        </div>
      )}

    </div>
  );
};
