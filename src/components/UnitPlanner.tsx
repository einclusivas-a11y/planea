import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  ArrowLeft, 
  Save, 
  Trash2, 
  Plus, 
  Layers, 
  BookOpen, 
  AlertCircle,
  HelpCircle,
  X,
  FileCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AcademicUnit, SuggestedSession } from "../types";

interface UnitPlannerProps {
  initialUnit?: AcademicUnit | null;
  onSave: (unit: AcademicUnit) => void;
  onBack: () => void;
}

const CREATIVE_LOADING_STEPS = [
  "Analizando lineamientos y competencias escolares...",
  "Formulando objetivos de aprendizaje formativos...",
  "Diseñando secuencia lógica de sesiones pedagógicas...",
  "Seleccionando recursos didácticos y fichas de evaluación...",
  "Consolidando estructura de Unidad de Aprendizaje..."
];

export default function UnitPlanner({ initialUnit, onSave, onBack }: UnitPlannerProps) {
  // Main fields
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  
  // Dynamic list fields
  const [objectives, setObjectives] = useState<string[]>([]);
  const [sessions, setSessions] = useState<SuggestedSession[]>([]);
  const [resources, setResources] = useState<string[]>([]);
  
  // Edit items controllers
  const [newObjective, setNewObjective] = useState("");
  const [newResource, setNewResource] = useState("");
  const [newSessionTitle, setNewSessionTitle] = useState("");
  const [newSessionDesc, setNewSessionDesc] = useState("");

  // AI Generation configurations
  const [aiTopic, setAiTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  // Hydrate initial details if in "edit/view" mode
  useEffect(() => {
    if (initialUnit) {
      setTitle(initialUnit.title);
      setSubject(initialUnit.subject);
      setGrade(initialUnit.grade);
      setDuration(initialUnit.duration);
      setDescription(initialUnit.description);
      setObjectives(initialUnit.objectives);
      setSessions(initialUnit.sessions);
      setResources(initialUnit.resources);
      setAiTopic(initialUnit.title);
    } else {
      // Default selections for blank initial entry
      setSubject("Matemáticas");
      setGrade("4to de Primaria");
      setDuration("4 semanas");
    }
  }, [initialUnit]);

  // Loading steps motivator loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStepIdx((prev) => (prev + 1) % CREATIVE_LOADING_STEPS.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Execute PLANEA IA generation via Express API Endpoint
  const handleGenerateWithAi = async () => {
    if (!aiTopic.trim()) {
      setErrorMsg("Por favor, ingresa un concepto o tema base para formular tu Unidad con PLANEA IA.");
      return;
    }

    setErrorMsg("");
    setIsGenerating(true);
    setLoadingStepIdx(0);

    try {
      const response = await fetch("/api/generate/unit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiTopic,
          grade: grade,
          subject: subject,
          duration: duration
        })
      });

      if (!response.ok) {
        throw new Error("La solicitud al servidor de PLANEA IA falló. Intenta de nuevo.");
      }

      const data = await response.json();

      // Check structure
      if (data && data.title) {
        setTitle(data.title);
        setDescription(data.description || "");
        setObjectives(data.objectives || []);
        setSessions(data.sessions || []);
        setResources(data.resources || []);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Error al generar la Unidad Didáctica. Redirigiendo a modo manual.");
    } finally {
      setIsGenerating(false);
    }
  };

  // List management helpers
  const handleAddObjective = () => {
    if (newObjective.trim()) {
      setObjectives([...objectives, newObjective.trim()]);
      setNewObjective("");
    }
  };

  const handleRemoveObjective = (index: number) => {
    setObjectives(objectives.filter((_, i) => i !== index));
  };

  const handleAddResource = () => {
    if (newResource.trim()) {
      setResources([...resources, newResource.trim()]);
      setNewResource("");
    }
  };

  const handleRemoveResource = (index: number) => {
    setResources(resources.filter((_, i) => i !== index));
  };

  const handleAddSession = () => {
    if (newSessionTitle.trim()) {
      const nextNum = sessions.length + 1;
      const cleanSession: SuggestedSession = {
        sessionNum: nextNum,
        title: newSessionTitle.trim(),
        description: newSessionDesc.trim() || "Descripción detallada del desarrollo del trabajo de aprendizaje diario."
      };
      setSessions([...sessions, cleanSession]);
      setNewSessionTitle("");
      setNewSessionDesc("");
    }
  };

  const handleRemoveSession = (index: number) => {
    const updated = sessions
      .filter((_, i) => i !== index)
      .map((sess, idx) => ({ ...sess, sessionNum: idx + 1 })); // Recalibrate session markers indices
    setSessions(updated);
  };

  // Submit complete Unit object to database
  const handleSaveUnit = () => {
    if (!title.trim()) {
      setErrorMsg("El título de la Unidad Didáctica es indispensable para proceder a archivarla.");
      return;
    }

    const savedObject: AcademicUnit = {
      id: initialUnit?.id || `unit-${Date.now()}`,
      type: "unit",
      title: title.trim(),
      subject,
      grade,
      duration,
      description: description.trim(),
      objectives,
      sessions,
      resources,
      createdAt: initialUnit?.createdAt || new Date().toISOString()
    };

    onSave(savedObject);
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] py-8 font-body relative">
      <div 
        className="absolute inset-0 pointer-events-none opacity-40" 
        style={{
          backgroundImage: "radial-gradient(#d8e3fb 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="max-w-4xl mx-auto px-4 z-10 relative">
        
        {/* Superior Breadcrumb Header Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="px-3 py-1.5 hover:bg-[#e7eeff] text-[#00346f] font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            Volver al Dashboard
          </button>

          <span className="text-xs text-[#505f76] font-medium uppercase">
            {initialUnit ? "Editar Planificación" : "Nueva Planificación"}
          </span>
        </div>

        {/* Master AI Generative Callout Panel */}
        {!initialUnit && (
          <div className="bg-gradient-to-r from-[#00346f] to-[#004a99] rounded-xl text-white p-6 shadow-md mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg flex items-center justify-center text-[#9bbdff] mt-0.5">
                <Sparkles size={24} className="fill-[#9bbdff]" />
              </div>
              <div className="flex-1">
                <h3 className="font-headline font-bold text-lg leading-snug">
                  ¿Deseas formular tu Unidad usando PLANEA IA?
                </h3>
                <p className="text-xs text-white/80 mt-1 max-w-2xl leading-relaxed">
                  Ingresa un concepto amplio (ej. <i>&apos;Fracciones elementales&apos;</i>, <i>&apos;El ciclo del agua&apos;</i> o <i>&apos;Imperio Incaico&apos;</i>) y pulsa generar. Nuestro motor inteligente redactará la estructura, competencias pedagógicas y la secuencia de sesiones sugeridas.
                </p>

                <div className="mt-4 flex flex-col sm:flex-row items-stretch gap-2">
                  <input
                    type="text"
                    placeholder="Escribe el tema de la unidad didáctica aquí..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    className="flex-1 h-10 px-4 bg-white/10 text-white placeholder-white/55 border border-white/20 focus:border-white focus:ring-0 rounded-lg text-sm focus:outline-none"
                  />
                  <button
                    onClick={handleGenerateWithAi}
                    className="h-10 px-5 bg-white text-[#00346f] font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-100 transition-all cursor-pointer shadow-sm active:scale-[0.98]"
                  >
                    <Sparkles size={13} className="fill-[#00346f]" />
                    Generar con PLANEA IA
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Warning Notification bar */}
        {errorMsg && (
          <div className="flex items-start gap-2.5 p-4 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 mb-6 font-medium">
            <AlertCircle size={15} className="mt-0.5 text-red-600 shrink-0" />
            <div>{errorMsg}</div>
          </div>
        )}

        {/* Primary Workspace Sheet */}
        <div className="bg-white rounded-xl border border-[#c2c6d3] shadow-[0px_4px_25px_rgba(0,0,0,0.02)] overflow-hidden">
          
          {/* Internal Title Header Bar */}
          <div className="bg-[#f0f3ff] border-b border-[#c2c6d3] px-6 py-4 flex items-center gap-2">
            <Layers size={18} className="text-[#00346f]" />
            <h4 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide">
              Estructura Pedagógica de la Unidad
            </h4>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            
            {/* Context Inputs Rows */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Subject Column */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                  Área / Asignatura
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs font-semibold text-[#111c2d]"
                >
                  <option value="Matemáticas">Matemáticas</option>
                  <option value="Ciencia y Tecnología">Ciencia y Tecnología</option>
                  <option value="Comunicación / Lenguaje">Comunicación / Lenguaje</option>
                  <option value="Personal Social / Historia">Personal Social / Historia</option>
                  <option value="Inglés">Inglés</option>
                  <option value="Arte y Cultura">Arte y Cultura</option>
                </select>
              </div>

              {/* Grade Column */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                  Grado de Estudios
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full h-11 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs font-semibold text-[#111c2d]"
                >
                  <option value="1ero de Primaria">1ero de Primaria</option>
                  <option value="2do de Primaria">2do de Primaria</option>
                  <option value="3ero de Primaria">3ero de Primaria</option>
                  <option value="4to de Primaria">4to de Primaria</option>
                  <option value="5to de Primaria">5to de Primaria</option>
                  <option value="6to de Primaria">6to de Primaria</option>
                  <option value="1ero de Secundaria">1ero de Secundaria</option>
                  <option value="2do de Secundaria">2do de Secundaria</option>
                </select>
              </div>

              {/* Duration Column */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                  Duración Programada
                </label>
                <input
                  type="text"
                  placeholder="ej. 4 semanas"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full h-11 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs text-[#111c2d] placeholder-[#737783]/60 focus:outline-none"
                />
              </div>
            </div>

            {/* Title core row */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                Título Creativo de la Unidad
              </label>
              <input
                type="text"
                placeholder="ej. Explorando los reinos biológicos a través de un herbario escolar"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 px-4 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-sm text-[#111c2d] focus:outline-none focus:border-[#00346f]"
              />
            </div>

            {/* Description Text block */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                Descripción / Situación Significativa Contextualizada
              </label>
              <textarea
                rows={3}
                placeholder="Describe brevemente la meta de la unidad, la problemática o reto significativo que motiva el aprendizaje de los alumnos."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs leading-relaxed text-[#111c2d] outline-none"
              />
            </div>

            {/* Dynamic Competencies / Objectives block list */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                Objetivos de Aprendizaje / Propósitos Curriculares
              </label>
              
              {/* Inline input form */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Añadir un criterio u objetivo específico y pulsar agregar..."
                  value={newObjective}
                  onChange={(e) => setNewObjective(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddObjective()}
                  className="flex-1 h-10 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddObjective}
                  className="px-4 bg-[#e7eeff] hover:bg-[#dee8ff] border border-[#c2c6d3] text-[#00346f] text-xs font-bold rounded-lg flex items-center justify-center cursor-pointer"
                >
                  Agregar
                </button>
              </div>

              {/* Render items */}
              {objectives.length === 0 ? (
                <div className="text-xs text-[#505f76] italic bg-[#f9f9ff] p-3 rounded-lg border border-dashed border-[#c2c6d3] text-center">
                  No hay objetivos agregados. Utiliza la barra para insertar metas concretas.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 rounded-lg border border-[#c2c6d3]/60 overflow-hidden bg-[#f9f9ff]/50">
                  {objectives.map((obj, i) => (
                    <li key={i} className="flex justify-between items-start gap-4 p-3 text-xs leading-relaxed text-[#424751] group">
                      <div className="flex gap-2">
                        <span className="text-[#00346f] font-bold font-mono">{(i+1).toString().padStart(2, "0")}.</span>
                        <span>{obj}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveObjective(i)}
                        className="p-1 text-slate-300 hover:text-red-500 rounded transition-colors cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Interactive Suggested Lesson sequences Section */}
            <div className="space-y-4 pt-2">
              <label className="block text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                Secuencia Cronológica de Sesiones Sugeridas
              </label>

              {/* Session Builder interface panel */}
              <div className="bg-[#f9f9ff] p-4 rounded-xl border border-[#c2c6d3] space-y-3">
                <h5 className="font-headline font-bold text-xs text-[#00346f] uppercase">Formulador de Sesiones</h5>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-1 space-y-1">
                    <span className="text-[10px] text-[#505f76] font-bold uppercase">Título Sesión</span>
                    <input
                      type="text"
                      placeholder="Tema específico"
                      value={newSessionTitle}
                      onChange={(e) => setNewSessionTitle(e.target.value)}
                      className="w-full h-10 px-3 bg-white border border-[#c2c6d3] rounded-lg text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <span className="text-[10px] text-[#505f76] font-bold uppercase">Objetivo general / Tarea didáctica principal</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="ej. Los alumnos identifican fracciones homogéneas"
                        value={newSessionDesc}
                        onChange={(e) => setNewSessionDesc(e.target.value)}
                        className="flex-1 h-10 px-3 bg-white border border-[#c2c6d3] rounded-lg text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddSession}
                        className="h-10 px-3 bg-[#00346f] hover:bg-[#004a99] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Plus size={14} />
                        Añadir
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Display list of sessions */}
              {sessions.length === 0 ? (
                <div className="text-xs text-[#505f76] italic bg-[#f9f9ff] p-3 rounded-lg border border-dashed border-[#c2c6d3] text-center">
                  No hay sesiones programadas en este cronograma escolar. Introduce al menos una.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sessions.map((sess, idx) => (
                    <div 
                      key={idx}
                      className="p-4 bg-white border border-[#c2c6d3]/60 shadow-[0_1px_3px_rgba(0,0,0,0.01)] rounded-lg flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold font-mono rounded-full">
                            Sesión #{sess.sessionNum}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSession(idx)}
                            className="p-1 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <h6 className="font-headline font-semibold text-xs text-[#111c2d] mt-2">
                          {sess.title}
                        </h6>
                        <p className="text-[11px] text-[#505f76] leading-relaxed mt-1">
                          {sess.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dynamic Indispensable materials resource catalog */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-semibold text-[#111c2d] tracking-wider uppercase">
                Recursos Didácticos Sugeridos / Útiles Escolares
              </label>

              {/* Material entry */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="ej. Hojas de colores, proyectores, legos de plástico..."
                  value={newResource}
                  onChange={(e) => setNewResource(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddResource()}
                  className="flex-1 h-10 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddResource}
                  className="px-4 bg-[#e7eeff] hover:bg-[#dee8ff] border border-[#c2c6d3] text-[#00346f] text-xs font-bold rounded-lg flex items-center justify-center cursor-pointer"
                >
                  Agregar
                </button>
              </div>

              {/* Render elements list */}
              {resources.length === 0 ? (
                <div className="text-xs text-[#505f76] italic bg-[#f9f9ff] p-3 rounded-lg border border-dashed border-[#c2c6d3] text-center">
                  Ningún recurso específico listado.
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {resources.map((res, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-[#e7eeff] text-[#00346f] text-xs font-semibold rounded-full border border-blue-200/40 flex items-center gap-1.5"
                    >
                      {res}
                      <button
                        type="button"
                        onClick={() => handleRemoveResource(i)}
                        className="hover:text-red-600 focus:outline-none cursor-pointer"
                      >
                        <X size={11} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions section */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-[#f0f3ff]">
              <button
                type="button"
                onClick={onBack}
                className="h-11 px-5 border border-[#c2c6d3] text-[#505f76] hover:bg-[#f9f9ff] font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveUnit}
                className="h-11 px-6 bg-[#00346f] hover:bg-[#004a99] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 hover:shadow-md transition-all cursor-pointer shadow-sm"
              >
                <Save size={14} />
                Guardar Unidad Didáctica
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* AI Generating fullscreen Loading Modal overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#00346f]/60 backdrop-blur-md z-40 flex flex-col items-center justify-center text-white"
          >
            <div className="max-w-md w-full px-6 text-center space-y-6">
              {/* Animated Glowing Book container */}
              <div className="flex justify-center">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="bg-white text-[#00346f] p-5 rounded-full shadow-2xl flex items-center justify-center"
                >
                  <Sparkles size={44} className="fill-[#00346f] text-amber-500" />
                </motion.div>
              </div>

              <div className="space-y-2">
                <h3 className="font-headline font-bold text-xl">
                  Formulando con PLANEA IA
                </h3>
                <p className="text-xs text-white/80 leading-relaxed max-w-sm mx-auto">
                  Por favor, mantente en línea mientras la inteligencia artificial diseña y estructura tu planificación curricular.
                </p>
              </div>

              {/* Status checklist step indicator */}
              <div className="p-4 bg-white/10 rounded-xl border border-white/10 flex items-center justify-center min-h-[60px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={loadingStepIdx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="text-xs font-semibold text-amber-300 flex items-center gap-2"
                  >
                    <FileCheck size={14} className="text-amber-300 shrink-0" />
                    <span>{CREATIVE_LOADING_STEPS[loadingStepIdx]}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
