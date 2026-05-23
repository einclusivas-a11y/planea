import { 
  Save, 
  Sparkles, 
  ArrowLeft, 
  BookOpen, 
  GraduationCap, 
  Check, 
  FileText, 
  Loader2,
  Trash2,
  HelpCircle,
  Eye
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Planification } from '../types';

type PlannerCreatorPayload = Omit<Planification, 'id' | 'objectives' | 'contents'> & {
  id?: string;
  objectives: string;
  contents: string;
};

interface PlannerCreatorViewProps {
  onSavePlan: (newPlan: PlannerCreatorPayload) => void;
  editingPlan: Planification | null;
  onCancel: () => void;
  setActiveTab: (tab: 'dashboard' | 'creador' | 'biblioteca' | 'configuracion') => void;
}

export default function PlannerCreatorView({
  onSavePlan,
  editingPlan,
  onCancel,
  setActiveTab
}: PlannerCreatorViewProps) {
  
  // Create / Edit states matching Planification
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Matemáticas');
  const [level, setLevel] = useState('5to Año - Nivel Secundario');
  const [description, setDescription] = useState('');
  const [objectives, setObjectives] = useState('');
  const [contents, setContents] = useState('');
  const [status, setStatus] = useState<'Borrador' | 'Aprobado' | 'En Revisión'>('Borrador');

  // AI Generation states
  const [topicPrompt, setTopicPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiErrorNotice, setAiErrorNotice] = useState<string | null>(null);

  // Load editing plan if any
  const normalizeStatus = (status?: string): 'Borrador' | 'Aprobado' | 'En Revisión' => {
    if (!status) return 'Borrador';
    const cleaned = status.toString().toLowerCase();
    if (cleaned === 'aprobado' || cleaned === 'publicado' || cleaned === 'signed' || cleaned === 'published') return 'Aprobado';
    if (cleaned === 'en revisión' || cleaned === 'en revision' || cleaned === 'revised' || cleaned === 'pending') return 'En Revisión';
    return 'Borrador';
  };

  useEffect(() => {
    if (editingPlan) {
      setTitle(editingPlan.title || '');
      setSubject(editingPlan.subject || 'Matemáticas');
      setLevel(editingPlan.level || '5to Año - Nivel Secundario');
      setDescription(editingPlan.description || '');
      
      // Cargar objetivos reales del plan, convertir array a string separado por saltos de línea
      if (Array.isArray(editingPlan.objectives) && editingPlan.objectives.length > 0) {
        setObjectives(editingPlan.objectives.join('\n'));
      } else {
        setObjectives('');
      }
      
      // Cargar contenidos reales del plan
      if (typeof editingPlan.contents === 'object' && editingPlan.contents) {
        // Si es un objeto con conceptual, procedimental, actitudinal
        const contentStr = [
          editingPlan.contents.conceptual ? `CONCEPTUAL:\n${editingPlan.contents.conceptual}` : '',
          editingPlan.contents.procedimental ? `PROCEDIMENTAL:\n${editingPlan.contents.procedimental}` : '',
          editingPlan.contents.actitudinal ? `ACTITUDINAL:\n${editingPlan.contents.actitudinal}` : ''
        ].filter(s => s).join('\n\n');
        setContents(contentStr || '');
      } else if (typeof editingPlan.contents === 'string') {
        setContents(editingPlan.contents);
      } else {
        setContents('');
      }
      
      setStatus(normalizeStatus(editingPlan.status));
    } else {
      // Clear fields for new plan
      setTitle('');
      setSubject('Matemáticas');
      setLevel('5to Año - Nivel Secundario');
      setDescription('');
      setObjectives('');
      setContents('');
      setStatus('Borrador');
    }
    setTopicPrompt('');
    setAiErrorNotice(null);
  }, [editingPlan]);

  // Handle server-side Gemini API call
  const handleAiAssist = async () => {
    if (!topicPrompt.trim()) {
      alert('Por favor especifique un tema para que el Copiloto de PLANEA pueda sugerir objetivos (ej. "Ecología", "Funciones cuadráticas").');
      return;
    }

    setAiLoading(true);
    setAiErrorNotice(null);

    try {
      const response = await fetch('api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicPrompt,
          subject: subject,
          level: level
        })
      });

      if (!response.ok) {
        throw new Error('Server returned an error');
      }

      const data = await response.json();
      
      if (data.success) {
        // Hydrate inputs dynamically
        setTitle(data.plan.title);
        setDescription(data.plan.description);
        setObjectives(data.plan.objectives);
        setContents(data.plan.contents);
        
        if (data.isFallback) {
          setAiErrorNotice('Nota: Se utilizó una plantilla docente local de alta calidad. Configura tu GEMINI_API_KEY en Ajustes de AI Studio para activar generación en tiempo real con inteligencia artificial.');
        } else {
          setAiErrorNotice('¡Hitos curriculares creados exitosamente utilizando el modelo Gemini de PLANEA!');
        }
      } else {
        throw new Error(data.message || 'Error en la respuesta del copiloto');
      }

    } catch (err: any) {
      console.warn('AI compilation error, triggering local fallback template:', err);
      // Fallback in case of server failure altogether
      const fallbackTemplates: Record<string, any> = {
        'Matemáticas': {
          title: `Secuencia de Aprendizaje: ${topicPrompt}`,
          description: `Planificación de aula enfocada en el análisis, teorización y resolución de problemas relacionados con ${topicPrompt}.`,
          objectives: '1. Reconocer y deducir fórmulas aplicables al análisis espacial.\n2. Plantear modelos numéricos para representar situaciones de la vida real.\n3. Desarrollar capacidades lógicas de abstracción formulativa.',
          contents: 'Unidad I: Conceptos esenciales y definiciones de base.\nUnidad II: Operaciones aritméticas y graficación.\nUnidad III: Expresiones algebraicas aplicadas.'
        },
        'default': {
          title: `Secuencia Pedagógica de ${topicPrompt}`,
          description: `Desarrollo didáctico pormenorizado para abordar los núcleos de aprendizaje prioritarios de ${topicPrompt}.`,
          objectives: '1. Identificar hitos históricos y conceptuales del tema propuesto.\n2. Establecer vinculaciones interdisciplinarias claras.\n3. Evaluar críticamente casos de estudio teórico-prácticos.',
          contents: 'Eje 1: Introducción conceptual al tema.\nEje 2: Desarrollo y metodologías de investigación.\nEje 3: Conclusiones cognitivas y evaluación integral.'
        }
      };

      const matched = fallbackTemplates[subject] || fallbackTemplates['default'];
      setTitle(matched.title);
      setDescription(matched.description);
      setObjectives(matched.objectives);
      setContents(matched.contents);
      setAiErrorNotice('Se cargó una plantilla de respaldo. Habilita tu clave de Gemini API en la pestaña Secrets para activar el Copiloto Académico en tiempo real.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Por favor complete el título y la descripción abreviada de la planificación.');
      return;
    }

    onSavePlan({
      ...(editingPlan?.id ? { id: editingPlan.id } : {}),
      title,
      subject,
      level,
      description,
      objectives: objectives || '',
      contents: contents || '',
      status,
      cycle: '2024',
      lastModifiedText: 'Hace instantes',
      lastModifiedDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-16">
      
      {/* Title & Back layout header */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <button 
          onClick={onCancel}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-display">
            {editingPlan ? 'Editor Planificación' : 'Creador de Secuencias'}
          </h2>
          <p className="text-sm text-slate-500">
            {editingPlan ? `Modificando: ${editingPlan.title}` : 'Diseñe secuencias didácticas alineadas al diseño curricular nacional.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Planning input Form (Spans 7 cols) */}
        <form onSubmit={handleFormSubmit} className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          
          <h4 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#00346f]" />
            Estructura Académica
          </h4>

          {/* Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Title field */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Título de la Planificación <span className="text-red-500">*</span></label>
              <input 
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-semibold outline-none"
                placeholder='Ej. Análisis de Ecuaciones Cuadráticas en Física Moderna'
              />
            </div>

            {/* Subject Select */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Materia Académica</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 px-3.5 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer text-slate-600 font-bold"
              >
                <option value="Matemáticas">Matemáticas</option>
                <option value="Lengua y Literatura">Lengua y Literatura</option>
                <option value="Ciencias Naturales">Ciencias Naturales</option>
                <option value="Ciencias Sociales">Ciencias Sociales</option>
                <option value="Física y Química">Física y Química</option>
                <option value="Historia Universal">Historia Universal</option>
              </select>
            </div>

            {/* Level/Grade input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Nivel / Año Escolar</label>
              <input 
                type="text"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-semibold outline-none text-slate-600"
                placeholder='Ej. 5to Año - Ciencias Naturales'
              />
            </div>

            {/* Short Description */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Descripción Breve o Secuencia Didáctica <span className="text-red-500">*</span></label>
              <textarea 
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-700 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all outline-none leading-relaxed"
                placeholder="Indique los enfoques pedagógicos generales y metas de de la secuencia del profesor..."
              />
            </div>

            {/* Objectives */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Objetivos de Aprendizaje (Hitos)</label>
              <textarea 
                rows={3}
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-700 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all outline-none font-mono text-[11px] leading-relaxed"
                placeholder="1. Promover el pensamiento algebraico conceptual..."
              />
            </div>

            {/* Contents index */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Contenidos Curriculares a Desarrollar</label>
              <textarea 
                rows={3}
                value={contents}
                onChange={(e) => setContents(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-700 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all outline-none font-mono text-[11px] leading-relaxed"
                placeholder="Unidad 1: Marco teórico preliminar..."
              />
            </div>

            {/* State status selector */}
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-2">Estado del Documento</label>
              <div className="flex items-center gap-6 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={status === 'Borrador'} 
                    onChange={() => setStatus('Borrador')} 
                    className="text-[#00346f] focus:ring-0 cursor-pointer"
                  />
                  <span>Borrador Activo</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={status === 'Aprobado'} 
                    onChange={() => setStatus('Aprobado')} 
                    className="text-[#00346f] focus:ring-0 cursor-pointer"
                  />
                  <span>Publicar en Biblioteca</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={status === 'En Revisión'} 
                    onChange={() => setStatus('En Revisión')} 
                    className="text-[#00346f] focus:ring-0 cursor-pointer"
                  />
                  <span>Solicitar Revisión Ordinaria</span>
                </label>
              </div>
            </div>

          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onCancel}
              className="px-5 py-2.5 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-lg text-xs font-bold transition-transform cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-[#0034a7] hover:bg-[#00247a] text-white rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {editingPlan ? 'Guardar Cambios' : 'Registrar Planificación'}
            </button>
          </div>

        </form>

        {/* Right Side: Copilot Assist Center (Spans 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* AI Assist Module */}
          <div className="bg-gradient-to-br from-[#00346f] to-[#002450] text-white p-6 md:p-8 rounded-2xl shadow-md space-y-6 relative overflow-hidden">
            <div className="relative z-10">
              
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </div>
                <span className="text-[10px] tracking-wider font-extrabold uppercase text-blue-200 font-display">Copiloto Curricular Integrado</span>
              </div>

              <h4 className="text-xl font-bold tracking-tight font-display text-white">Sugerencias por IA de PLANEA</h4>
              <p className="text-xs text-blue-100/80 leading-relaxed mt-2">
                Escriba el tema central de su cátedra pedagógica y el modelo formulará un borrador didáctico sugerido que comprende objetivos generales, división curricular por ejes pedagógicos y sugerencias bibliográficas.
              </p>

              {/* Topic Input panel */}
              <div className="space-y-2 mt-5">
                <input 
                  type="text"
                  value={topicPrompt}
                  onChange={(e) => setTopicPrompt(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-blue-200/50 rounded-lg py-2.5 px-3.5 text-xs focus:outline-none focus:bg-white/15 transition-all outline-none font-semibold"
                  placeholder='Ej. "Termodinámica e irreversible", "Sintaxis Española"'
                />
                
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleAiAssist}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-400 text-[#001030] text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-[0.98]"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Redactando currículum...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Sugerir Estructura por IA
                    </>
                  )}
                </button>
              </div>

              {aiErrorNotice && (
                <div className="mt-4 p-3 bg-white/10 rounded-xl text-[10px] font-semibold text-amber-200 leading-normal border border-white/10">
                  {aiErrorNotice}
                </div>
              )}

            </div>

            {/* Aesthetic element behind background */}
            <div className="absolute right-[-20px] bottom-[-20px] w-40 h-40 bg-white/5 rounded-full pointer-events-none transform scale-125"></div>
          </div>

          {/* Quick Curriculum Guide advice card */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-3xs space-y-4">
            <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#00346f]" />
              Guía de Cumplimiento Técnico
            </h5>
            <ul className="space-y-3 text-xs leading-relaxed text-slate-600">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>Las planificaciones deben listar al menos tres objetivos de progreso.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>Verificar que la duración total no supere las 36 semanas anuales curriculares.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>Asegúrese de adjuntar la documentación de soporte obligatoria en la pestaña de uploads de configuración.</span>
              </li>
            </ul>
          </div>

          {/* Quick Preview Area */}
          <div className="bg-blue-50/40 p-6 rounded-2xl border border-blue-100 shadow-2xs space-y-3">
            <h5 className="text-xs font-bold text-[#00346f] font-display flex items-center gap-1.5">
              <Eye className="w-4.5 h-4.5" />
              Pre-visualización Rápida
            </h5>
            <div className="bg-white p-4 rounded-xl border border-blue-100/60 shadow-3xs space-y-1.5 text-xs text-slate-600">
              <p className="font-bold text-slate-950 truncate">{title || 'Sin Título'}</p>
              <p className="text-[10px] font-bold text-slate-400 capitalize">{subject} • {level}</p>
              <p className="text-[11px] line-clamp-2 mt-2 leading-relaxed text-slate-500">{description || 'Ninguna descripción agregada aún.'}</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
