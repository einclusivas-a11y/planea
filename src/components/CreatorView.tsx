import React, { useState, useEffect } from 'react';
import { Planificacion, Activity, EvaluationCriterion } from '../types';
import { 
  Sparkles,
  Save,
  PenTool,
  FileDigit,
  Plus,
  Trash2,
  CheckCircle,
  HelpCircle,
  ChevronRight,
  Lightbulb,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';

interface CreatorViewProps {
  initialPlan?: Planificacion | null;
  onSave: (savedPlan: Planificacion) => void;
  onSignLink: (plan: Planificacion) => void;
  authorId: string;
  authorName: string;
}

export default function CreatorView({ 
  initialPlan, 
  onSave, 
  onSignLink,
  authorId,
  authorName 
}: CreatorViewProps) {
  // Lan toggle state
  const [useEnglish, setUseEnglish] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [unit, setUnit] = useState('');
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState('');
  const [objectives, setObjectives] = useState<string[]>([]);
  const [conceptual, setConceptual] = useState('');
  const [procedimental, setProcedimental] = useState('');
  const [actitudinal, setActitudinal] = useState('');
  
  // Activities sequence sequence
  const [activities, setActivities] = useState<Activity[]>([]);
  const [criteria, setCriteria] = useState<EvaluationCriterion[]>([]);

  // Local notifications
  const [successMsg, setSuccessMsg] = useState('');

  // Load selected plan values or defaults on mount/change
  useEffect(() => {
    if (initialPlan) {
      setTitle(initialPlan.title);
      setGrade(initialPlan.grade);
      setSubject(initialPlan.subject);
      setUnit(initialPlan.unit);
      setDate(initialPlan.date);
      setDuration(initialPlan.duration);
      setObjectives(initialPlan.objectives || []);
      setConceptual(initialPlan.contents.conceptual || '');
      setProcedimental(initialPlan.contents.procedimental || '');
      setActitudinal(initialPlan.contents.actitudinal || '');
      setActivities(initialPlan.activities || []);
      setCriteria(initialPlan.criteria || []);
      // Auto switch English mode if values are English
      if (initialPlan.id === 'plan_atomic' && initialPlan.title.toLowerCase().includes('structure') || initialPlan.grade.includes('Stream')) {
        setUseEnglish(false); // Default is Spanish from screen 6, screen 9 has English
      }
    } else {
      // Default placeholder fields matching "Advanced Chemistry" / "Quantum Chemistry" Screen 9
      setTitle('Quantum Chemistry - Unit 3');
      setGrade('12th - Cyber Stream');
      setSubject('Advanced Chemistry');
      setUnit('Unit 3: Wave-Particle Dualism');
      setDate('2026-05-14');
      setDuration('4 Cycles (200 min)');
      setObjectives([
        'Explain the distribution of electrons in complex molecular shells.',
        'Apply Schrödinger wave equation outcomes to determine atomic boundaries.'
      ]);
      setConceptual('Electromagnetic parameters, orbital shells spdf, Schrödinger dualism, Heisenberg principle.');
      setProcedimental('Formulating wave-function probabilities, sketching radial probability nodes and curves.');
      setActitudinal('Appreciation for molecular order & quantum micro-structures.');
      setActivities([
        { id: 'a1', title: 'Cosmic Warmup', duration: '30 min', description: 'Interactive projection of de Broglie wavelengths using holographic laser simulations.', type: 'inicio' },
        { id: 'a2', title: 'Spdf Matrix Analysis', duration: '110 min', description: 'Group analysis of probability distributions of electrons across transition states.', type: 'desarrollo' },
        { id: 'a3', title: 'Digital Evaluation', duration: '60 min', description: 'Simulated assessment testing radial distribution and spin parameters.', type: 'cierre' }
      ]);
      setCriteria([
        { id: 'c1', indicator: 'Identifies quantum energy level configurations', weight: 50, technique: 'Digital Rubrics' },
        { id: 'c2', indicator: 'Deduces orbital node positions on nodes charts', weight: 50, technique: 'Class Practice' }
      ]);
    }
  }, [initialPlan]);

  // Translate helpers
  const t = (es: string, en: string) => (useEnglish ? en : es);

  // Form Handlers
  const handleAddObjective = () => {
    setObjectives([...objectives, '']);
  };

  const handleUpdateObjective = (index: number, val: string) => {
    const updated = [...objectives];
    updated[index] = val;
    setObjectives(updated);
  };

  const handleRemoveObjective = (index: number) => {
    setObjectives(objectives.filter((_, i) => i !== index));
  };

  const handleAddActivity = () => {
    const newAct: Activity = {
      id: `act_${Date.now()}`,
      title: '',
      duration: '30 min',
      description: '',
      type: 'desarrollo'
    };
    setActivities([...activities, newAct]);
  };

  const handleUpdateActivity = (index: number, field: keyof Activity, val: string) => {
    const updated = [...activities];
    updated[index] = { ...updated[index], [field]: val } as Activity;
    setActivities(updated);
  };

  const handleRemoveActivity = (index: number) => {
    setActivities(activities.filter((_, i) => i !== index));
  };

  const handleAddCriterion = () => {
    const newCrit: EvaluationCriterion = {
      id: `crit_${Date.now()}`,
      indicator: '',
      weight: 10,
      technique: ''
    };
    setCriteria([...criteria, newCrit]);
  };

  const handleUpdateCriterion = (index: number, field: keyof EvaluationCriterion, val: string | number) => {
    const updated = [...criteria];
    updated[index] = { ...updated[index], [field]: val } as EvaluationCriterion;
    setCriteria(updated);
  };

  const handleRemoveCriterion = (index: number) => {
    setCriteria(criteria.filter((_, i) => i !== index));
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const sumWeights = criteria.reduce((sum, item) => sum + Number(item.weight), 0);
    
    const draftPlan: Planificacion = {
      id: initialPlan?.id || `plan_${Date.now()}`,
      title,
      grade,
      subject,
      unit,
      date,
      duration,
      status: initialPlan?.status && initialPlan.status === 'signed' ? 'signed' : 'Borrador',
      progress: 85, // draft set progress high high
      authorId: initialPlan?.authorId || authorId,
      authorName: initialPlan?.authorName || authorName,
      objectives,
      contents: {
        conceptual,
        procedimental,
        actitudinal
      },
      activities,
      criteria,
      signatureHash: initialPlan?.signatureHash,
      signatureDate: initialPlan?.signatureDate
    };

    onSave(draftPlan);
    setSuccessMsg(t('✓ PLANIFICACIÓN COMPLETADA Y ENVIADA A BORRADORES!', '✓ LESSON PLAN SAVED SUCCESSFULY AS DRAFT!'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSignDocumentTrans = () => {
    const docPlan: Planificacion = {
      id: initialPlan?.id || `plan_${Date.now()}`,
      title,
      grade,
      subject,
      unit,
      date,
      duration,
      status: 'pending',
      progress: 100,
      authorId: authorId,
      authorName: authorName,
      objectives,
      contents: {
        conceptual,
        procedimental,
        actitudinal
      },
      activities,
      criteria
    };
    onSave(docPlan);
    onSignLink(docPlan);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      <div className="absolute top-0 left-[20%] w-96 h-64 bg-cyan-glow/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Success alert message */}
      {successMsg && (
        <div className="p-4 rounded border border-[#39ff14]/30 bg-[#39ff14]/10 text-[#39ff14] text-xs font-mono font-bold tracking-wider animate-pulse flex items-center justify-between shadow-[0_0_15px_rgba(57,255,20,0.25)]">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg('')} className="hover:text-white cursor-pointer">✕</button>
        </div>
      )}

      {/* Header title panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0e0e1a]/95 border border-[#ff007f]/15 p-5 rounded relative">
        <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#00f3ff]" />
        <div className="absolute bottom-0 right-0 w-[2px] h-12 bg-[#ff007f]" />
        
        <div className="flex gap-3 items-center">
          <div className="p-2.5 rounded bg-pink-glow/10 border border-pink-glow/30">
            <PenTool className="w-5 h-5 text-pink-glow" />
          </div>
          <div>
            <h1 className="text-xl font-display font-black tracking-tight text-white uppercase flex items-center gap-2">
              {t('Creador de Planificaciones', 'Lesson Plan Creator')}
              <span className="text-[10px] font-mono tracking-widest text-[#00f3ff] bg-cyan-glow/10 border border-cyan-glow/20 px-2 py-0.5 rounded ml-2 uppercase">
                {t('Edición Neon', 'Neon Edition')}
              </span>
            </h1>
            <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase">
              {t('SECUENCIA PEDAGÓGICA REGISTRADA EN EL SERVIDOR NODO 04', 'SYNAPSE ACADEMIC SCHEDULING INTERFACE ACTIVE')}
            </p>
          </div>
        </div>

        {/* Translation Language Toggle Button */}
        <button
          type="button"
          onClick={() => setUseEnglish(!useEnglish)}
          className="flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-glow/30 hover:border-cyan-glow bg-cyan-glow/5 text-cyan-glow hover:text-white text-xs font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer"
        >
          <Globe className="w-4 h-4" />
          <span>{useEnglish ? 'Español' : 'English'}</span>
        </button>
      </div>

      {/* Main Creation Grid form */}
      <form onSubmit={handleSaveDraft} className="space-y-6">
        
        {/* Section 1: General Parameters */}
        <div className="bg-[#0e0e1a]/80 border border-white/5 rounded p-5 relative">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-cyan-glow" />
          <h2 className="text-sm font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
            <span className="text-cyan-glow font-mono text-xs">01.</span> {t('Datos Generales', 'General Information')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Nombre del Plan / Clase', 'Plan / Class Title')}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
                placeholder={t('Ej: Estructura Atómica', 'e.g. Quantum Particles')}
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Curso / Nivel Académico', 'Grade / Academic Level')}
              </label>
              <input
                type="text"
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
                placeholder="4to Medio"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Materia / Asignatura del Stream', 'Subject / Stream Discipline')}
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
                placeholder="Química Avanzada"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Unidad de Aprendizaje', 'Learning Unit Name')}
              </label>
              <input
                type="text"
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
                placeholder="Unidad 1"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Fecha de Impartición', 'Deployment Date')}
              </label>
              <input
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                {t('Duración Estructural', 'Structural Duration')}
              </label>
              <input
                type="text"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-xs p-2.5 rounded text-white outline-hidden font-mono"
                placeholder="4 Ciclos (200 min)"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Learning Objectives */}
        <div className="bg-[#0e0e1a]/80 border border-white/5 rounded p-5 relative">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-[#ff007f]" />
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="text-[#ff007f] font-mono text-xs">02.</span> {t('Objetivos de Aprendizaje', 'Learning Objectives')}
            </h2>
            <button
              type="button"
              onClick={handleAddObjective}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-glow hover:text-white transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t('+ Añadir Objetivo', '+ Add Objective')}</span>
            </button>
          </div>

          <div className="space-y-3">
            {objectives.length > 0 ? (
              objectives.map((obj, oIdx) => (
                <div key={oIdx} className="flex gap-2 items-center">
                  <span className="text-[10px] font-mono text-gray-500 w-5 text-right">{oIdx + 1}.</span>
                  <input
                    type="text"
                    required
                    value={obj}
                    onChange={(e) => handleUpdateObjective(oIdx, e.target.value)}
                    className="flex-1 bg-[#131322] border border-slate-800 focus:border-pink-glow text-xs p-2 rounded text-white outline-hidden"
                    placeholder={t('Describa el objetivo de aprendizaje...', 'Describe the learning objective goal...')}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveObjective(oIdx)}
                    className="p-1.5 rounded text-gray-500 hover:text-red-400 hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-4 text-center text-xs font-mono text-gray-500 italic">
                {t('No hay objetivos agregados. Agrega uno arriba.', 'No objectives added. Press Add Objective button.')}
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Contents and Knowledge */}
        <div className="bg-[#0e0e1a]/80 border border-white/5 rounded p-5 relative">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-purple-glow" />
          <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="text-purple-glow font-mono text-xs">03.</span> {t('Contenidos y Saberes', 'Contents & Knowledge')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#ff007f] mb-1 font-bold">
                {t('[A] Saber Conceptual', '[A] Conceptual Knowledge')}
              </label>
              <textarea
                value={conceptual}
                onChange={(e) => setConceptual(e.target.value)}
                rows={3}
                className="w-full bg-[#131322] border border-slate-800 focus:border-purple-glow text-xs p-2 rounded text-white outline-hidden leading-relaxed resize-none"
                placeholder={t('Teorías, leyes, principios químicos...', 'Theories, molecular formulas, quantum laws...')}
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-cyan-glow mb-1 font-bold">
                {t('[B] Saber Procedimental', '[B] Procedural Knowledge')}
              </label>
              <textarea
                value={procedimental}
                onChange={(e) => setProcedimental(e.target.value)}
                rows={3}
                className="w-full bg-[#131322] border border-slate-800 focus:border-purple-glow text-xs p-2 rounded text-white outline-hidden leading-relaxed resize-none"
                placeholder={t('Experimentos de lab, diagramaciones, cálculos...', 'Laboratory tools, sketching wave probabilities...')}
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-green-glow mb-1 font-bold">
                {t('[C] Saber Actitudinal', '[C] Attitudinal Value')}
              </label>
              <textarea
                value={actitudinal}
                onChange={(e) => setActitudinal(e.target.value)}
                rows={3}
                className="w-full bg-[#131322] border border-slate-800 focus:border-purple-glow text-xs p-2 rounded text-white outline-hidden leading-relaxed resize-none"
                placeholder={t('Apertura científica, colaboración grupal, ética...', 'Rigorous work standards, safety attention values...')}
              />
            </div>
          </div>
        </div>

        {/* Section 4: Sequence of Activities */}
        <div className="bg-[#0e0e1a]/80 border border-white/5 rounded p-5 relative">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-[#ffee00]" />
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="text-[#ffee00] font-mono text-xs">04.</span> {t('Secuencia de Actividades', 'Activity Sequence')}
            </h2>
            <button
              type="button"
              onClick={handleAddActivity}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ffee00] hover:text-white transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t('+ Añadir Actividad', '+ Add Activity')}</span>
            </button>
          </div>

          <div className="space-y-4">
            {activities.length > 0 ? (
              activities.map((act, aIdx) => (
                <div key={act.id} className="p-4 bg-white/2 border border-white/5 rounded relative">
                  <div className="absolute top-2 right-2 flex items-center gap-2">
                    <select
                      value={act.type}
                      onChange={(e) => handleUpdateActivity(aIdx, 'type', e.target.value)}
                      className="bg-[#131322] border border-slate-800 hover:border-slate-700 text-[10px] font-mono text-[#ffee00] rounded p-1 outline-hidden"
                    >
                      <option value="inicio">{t('Inicio', 'Warmup')}</option>
                      <option value="desarrollo">{t('Desarrollo', 'Activity')}</option>
                      <option value="cierre">{t('Cierre', 'Review')}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleRemoveActivity(aIdx)}
                      className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-white/5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-3">
                      <label className="block text-[9px] font-mono uppercase text-gray-500 mb-0.5">{t('Título / Fase', 'Phase Title')}</label>
                      <input
                        type="text"
                        required
                        value={act.title}
                        onChange={(e) => handleUpdateActivity(aIdx, 'title', e.target.value)}
                        className="w-full bg-[#131322] border border-slate-800 focus:border-yellow-glow text-xs px-2 py-1.5 rounded text-white outline-hidden"
                        placeholder={t('Ej: Lanzamiento Espectroscópico', 'e.g. Wave Projection Warmup')}
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono uppercase text-gray-500 mb-0.5">{t('Duración', 'Duration')}</label>
                      <input
                        type="text"
                        required
                        value={act.duration}
                        onChange={(e) => handleUpdateActivity(aIdx, 'duration', e.target.value)}
                        className="w-full bg-[#131322] border border-slate-800 focus:border-yellow-glow text-xs px-2 py-1.5 rounded text-white outline-hidden font-mono"
                        placeholder="30 min"
                      />
                    </div>
                  </div>

                  <div className="mt-2">
                    <label className="block text-[9px] font-mono uppercase text-gray-500 mb-0.5">{t('Estrategia / Descripción Contextual', 'Strategy / Description details')}</label>
                    <textarea
                      required
                      value={act.description}
                      onChange={(e) => handleUpdateActivity(aIdx, 'description', e.target.value)}
                      rows={2}
                      className="w-full bg-[#131322] border border-slate-800 focus:border-yellow-glow text-xs p-2 rounded text-white outline-hidden leading-relaxed resize-none"
                      placeholder={t('Describa el desarrollo de la actividad para los alumnos...', 'Detail student instructions, steps...')}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="py-4 text-center text-xs font-mono text-gray-500 italic">
                {t('No hay actividades asociadas. Añade una para armar el bloque didáctico.', 'No educational activities specified. Press Add Activity.')}
              </div>
            )}
          </div>
        </div>

        {/* Section 5: Evaluation Criteria Scoring */}
        <div className="bg-[#0e0e1a]/80 border border-white/5 rounded p-5 relative">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-[#39ff14]" />
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="text-[#39ff14] font-mono text-xs">05.</span> {t('Criterios de Evaluación', 'Evaluation Criteria')}
            </h2>
            <button
              type="button"
              onClick={handleAddCriterion}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39ff14] hover:text-white transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t('+ Añadir Criterio', '+ Add Criterion')}</span>
            </button>
          </div>

          <div className="overflow-x-auto text-xs font-mono">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="py-2 pr-4">{t('Indicador del Alumno', 'Student Target Indicator')}</th>
                  <th className="py-2 pr-4 w-28">{t('Ponderación (%)', 'Weight (%)')}</th>
                  <th className="py-2 pr-4 w-52">{t('Técnica / Instrumento', 'Technique / Resource')}</th>
                  <th className="py-2 w-12 text-center">{t('Acción', 'Action')}</th>
                </tr>
              </thead>
              <tbody>
                {criteria.length > 0 ? (
                  criteria.map((crit, cIdx) => (
                    <tr key={crit.id} className="border-b border-white/5 hover:bg-white/1">
                      <td className="py-2 pr-4">
                        <input
                          type="text"
                          required
                          value={crit.indicator}
                          onChange={(e) => handleUpdateCriterion(cIdx, 'indicator', e.target.value)}
                          className="w-full bg-[#131322] border border-slate-800 text-xs p-1.5 rounded text-white"
                          placeholder={t('Ej: Aplica regla de Hund correctamente', 'e.g. Correct spin determination')}
                        />
                      </td>
                      <td className="py-2 pr-4">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            required
                            min="1"
                            max="100"
                            value={crit.weight}
                            onChange={(e) => handleUpdateCriterion(cIdx, 'weight', Number(e.target.value))}
                            className="w-16 bg-[#131322] border border-slate-800 text-xs p-1.5 rounded text-white font-mono text-center"
                          />
                          <span>%</span>
                        </div>
                      </td>
                      <td className="py-2 pr-4">
                        <input
                          type="text"
                          required
                          value={crit.technique}
                          onChange={(e) => handleUpdateCriterion(cIdx, 'technique', e.target.value)}
                          className="w-full bg-[#131322] border border-slate-800 text-xs p-1.5 rounded text-white"
                          placeholder={t('Ej: Rúbrica de Pruebas Escritas', 'e.g. Science Portfolio checklist')}
                        />
                      </td>
                      <td className="py-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveCriterion(cIdx)}
                          className="text-gray-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-4 text-center text-gray-500 italic">
                      {t('No hay criterios configurados.', 'No evaluation criteria formulated.')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Panel Panel */}
        <div className="flex flex-col sm:flex-row justify-end items-center gap-3 border-t border-white/5 pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded bg-white/5 text-gray-200 border border-white/10 hover:bg-white/10 hover:text-white transition-all font-mono text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            {t('Guardar Borrador', 'Save Plan Draft')}
          </button>
          
          <button
            type="button"
            onClick={handleSignDocumentTrans}
            className="w-full sm:w-auto px-6 py-2.5 rounded bg-gradient-to-r from-pink-glow to-purple-glow text-white hover:brightness-110 shadow-[0_0_15px_rgba(255,0,127,0.3)] transition-all font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{t('Certificar & Solicitar Firma', 'Certify & Request Signature')}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
