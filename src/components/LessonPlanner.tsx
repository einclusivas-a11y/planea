import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  ArrowLeft, 
  Save, 
  Trash2, 
  Plus, 
  BookOpen, 
  AlertCircle,
  FileText,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  HelpCircle,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LessonSession, LessonSequence } from "../types";

interface LessonPlannerProps {
  initialLesson?: LessonSession | null;
  onSave: (lesson: LessonSession) => void;
  onBack: () => void;
}

const LLM_PEDAGOGICAL_TASKS = [
  "Redactando metas de competencia y propósito escolar...",
  "Estructurando momento inicial (Motivación e hipótesis)...",
  "Desarrollando metodologías activas para el aula...",
  "Diseñando criterios evaluativos de metacognición...",
  "Compilando secuencia instructiva final..."
];

export default function LessonPlanner({ initialLesson, onSave, onBack }: LessonPlannerProps) {
  // Navigation stepper controllers
  const [activeStep, setActiveStep] = useState<"basics" | "sequence" | "evaluation">("basics");

  // Core Form fields
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [purpose, setPurpose] = useState("");
  
  // Sequence moments fields
  const [inicioMotivation, setInicioMotivation] = useState("");
  const [inicioConflict, setInicioConflict] = useState("");
  const [inicioDuration, setInicioDuration] = useState("");
  
  const [desarrolloActivities, setDesarrolloActivities] = useState("");
  const [desarrolloDuration, setDesarrolloDuration] = useState("");
  
  const [cierreEvaluation, setCierreEvaluation] = useState("");
  const [cierreDuration, setCierreDuration] = useState("");

  // Lists elements
  const [indicators, setIndicators] = useState<string[]>([]);
  const [resources, setResources] = useState<string[]>([]);

  // Addition targets
  const [newIndicator, setNewIndicator] = useState("");
  const [newResource, setNewResource] = useState("");

  // AI assist configurations
  const [aiTopic, setAiTopic] = useState("");
  const [extraInstructions, setExtraInstructions] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  // Populate data when entering edit mode
  useEffect(() => {
    if (initialLesson) {
      setTitle(initialLesson.title);
      setSubject(initialLesson.subject);
      setGrade(initialLesson.grade);
      setDate(initialLesson.date);
      setDuration(initialLesson.duration);
      setPurpose(initialLesson.purpose);
      
      // Sequence
      setInicioMotivation(initialLesson.sequence?.inicio?.motivation || "");
      setInicioConflict(initialLesson.sequence?.inicio?.conflict || "");
      setInicioDuration(initialLesson.sequence?.inicio?.duration || "15 minutos");
      
      setDesarrolloActivities(initialLesson.sequence?.desarrollo?.activities || "");
      setDesarrolloDuration(initialLesson.sequence?.desarrollo?.duration || "60 minutos");
      
      setCierreEvaluation(initialLesson.sequence?.cierre?.evaluation || "");
      setCierreDuration(initialLesson.sequence?.cierre?.duration || "15 minutos");

      setIndicators(initialLesson.indicators || []);
      setResources(initialLesson.resources || []);
      setAiTopic(initialLesson.title);
    } else {
      // blank init defaults
      setSubject("Ciencia y Tecnología");
      setGrade("4to de Primaria");
      setDuration("90 minutos");
      setDate(new Date().toISOString().split("T")[0]);
      
      setInicioDuration("15 minutos");
      setDesarrolloDuration("60 minutos");
      setCierreDuration("15 minutos");
    }
  }, [initialLesson]);

  // Loading indicator motivator loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStepIdx((prev) => (prev + 1) % LLM_PEDAGOGICAL_TASKS.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Call Express API endpoint to generate complete daily lesson sequence
  const handleGenerateDailyPlan = async () => {
    if (!aiTopic.trim()) {
      setErrorMsg("Escribe el tema básico de tu clase para que PLANEA IA pueda formular la secuencia de forma inteligente.");
      return;
    }

    setErrorMsg("");
    setIsGenerating(true);
    setLoadingStepIdx(0);

    try {
      const response = await fetch("/api/generate/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiTopic,
          grade: grade,
          subject: subject,
          duration: duration,
          extraInstructions: extraInstructions
        })
      });

      if (!response.ok) {
        throw new Error("Ocurrió un inconveniente al comunicarse con el servidor AI. Intenta de nuevo.");
      }

      const data = await response.json();

      if (data && data.title) {
        setTitle(data.title);
        setPurpose(data.purpose || "");
        setIndicators(data.indicators || []);
        setResources(data.resources || []);

        // Hydrate sequences
        if (data.sequence) {
          setInicioMotivation(data.sequence.inicio?.motivation || "");
          setInicioConflict(data.sequence.inicio?.conflict || "");
          setInicioDuration(data.sequence.inicio?.duration || "15 minutos");

          setDesarrolloActivities(data.sequence.desarrollo?.activities || "");
          setDesarrolloDuration(data.sequence.desarrollo?.duration || "60 minutos");

          setCierreEvaluation(data.sequence.cierre?.evaluation || "");
          setCierreDuration(data.sequence.cierre?.duration || "15 minutos");
        }
        
        // Progress step for better UI feedback
        setActiveStep("sequence");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Error al formular la Sesión de Aprendizaje con AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Add items list handlers
  const handleAddIndicator = () => {
    if (newIndicator.trim()) {
      setIndicators([...indicators, newIndicator.trim()]);
      setNewIndicator("");
    }
  };

  const handleRemoveIndicator = (idx: number) => {
    setIndicators(indicators.filter((_, i) => i !== idx));
  };

  const handleAddResource = () => {
    if (newResource.trim()) {
      setResources([...resources, newResource.trim()]);
      setNewResource("");
    }
  };

  const handleRemoveResource = (idx: number) => {
    setResources(resources.filter((_, i) => i !== idx));
  };

  // Archive session plan to local database array
  const handleSaveSession = () => {
    if (!title.trim()) {
      setErrorMsg("El título de la planificación es obligatorio.");
      return;
    }

    const savedSequence: LessonSequence = {
      inicio: {
        motivation: inicioMotivation.trim(),
        conflict: inicioConflict.trim(),
        duration: inicioDuration.trim()
      },
      desarrollo: {
        activities: desarrolloActivities.trim(),
        duration: desarrolloDuration.trim()
      },
      cierre: {
        evaluation: cierreEvaluation.trim(),
        duration: cierreDuration.trim()
      }
    };

    const savedSession: LessonSession = {
      id: initialLesson?.id || `lesson-${Date.now()}`,
      type: "lesson",
      title: title.trim(),
      subject,
      grade,
      date,
      duration,
      unitId: initialLesson?.unitId || undefined,
      purpose: purpose.trim(),
      indicators,
      sequence: savedSequence,
      resources,
      createdAt: initialLesson?.createdAt || new Date().toISOString()
    };

    onSave(savedSession);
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

          <span className="text-xs text-[#505f76] font-medium uppercase font-sans tracking-wide">
            {initialLesson ? "Editar Sesión Diaria" : "Planificar Nueva Sesión"}
          </span>
        </div>

        {/* Gemini Generative Tool Callout Panel */}
        {!initialLesson && (
          <div className="bg-gradient-to-r from-[#00346f] to-[#004a99] rounded-xl text-white p-6 shadow-md mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg flex items-center justify-center text-[#9bbdff] mt-0.5">
                <Sparkles size={24} className="fill-[#9bbdff]" />
              </div>
              <div className="flex-1">
                <h3 className="font-headline font-bold text-lg leading-snug">
                  Escribe con PLANEA IA tu ciclo instructivo
                </h3>
                <p className="text-xs text-white/80 mt-1 max-w-2xl leading-relaxed">
                  Formula el tema didáctico de hoy (ej. <i>&apos;Aparato circulatorio&apos;</i> o <i>&apos;Uso de las mayúsculas&apos;</i>). Nuestra AI redactará un propósio, criterios de evaluación, dinámica de inicio, desarrollo participativo y cierre reflexivo en segundos.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch gap-2">
                    <input
                      type="text"
                      placeholder="Tema central de la sesión..."
                      value={aiTopic}
                      onChange={(e) => setAiTopic(e.target.value)}
                      className="flex-1 h-10 px-4 bg-white/10 text-white placeholder-white/55 border border-white/20 focus:border-white focus:outline-none rounded-lg text-sm"
                    />
                    <button
                      onClick={handleGenerateDailyPlan}
                      className="h-10 px-5 bg-white text-[#00346f] font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-100 transition-all cursor-pointer shadow-sm active:scale-[0.98]"
                    >
                      <Sparkles size={13} className="fill-[#00346f]" />
                      Generar Plan Diario
                    </button>
                  </div>
                  
                  {/* Extra Instructions */}
                  <input
                    type="text"
                    placeholder="Instrucciones adicionales (ej: 'Integrar trabajo grupal con legos de plástico')"
                    value={extraInstructions}
                    onChange={(e) => setExtraInstructions(e.target.value)}
                    className="w-full h-8 px-3 bg-white/5 text-xs text-white/90 placeholder-white/40 border border-white/10 focus:border-white/45 focus:outline-none rounded-lg"
                  />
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

        {/* Progressive Visual Stepper Bar Indicators */}
        <div className="grid grid-cols-3 gap-1 px-1 mb-6 rounded-lg bg-slate-100 p-1 border border-[#c2c6d3]/40">
          <button
            type="button"
            onClick={() => setActiveStep("basics")}
            className={`py-2 text-center rounded-md font-semibold text-xs transition-all cursor-pointer ${
              activeStep === "basics" 
                ? "bg-white text-[#00346f] shadow-sm font-bold" 
                : "text-[#505f76] hover:text-[#111c2d]"
            }`}
          >
            1. Metadatos y Propósito
          </button>
          
          <button
            type="button"
            onClick={() => setActiveStep("sequence")}
            className={`py-2 text-center rounded-md font-semibold text-xs transition-all cursor-pointer ${
              activeStep === "sequence" 
                ? "bg-white text-[#00346f] shadow-sm font-bold" 
                : "text-[#505f76] hover:text-[#111c2d]"
            }`}
          >
            2. Secuencia Didáctica
          </button>

          <button
            type="button"
            onClick={() => setActiveStep("evaluation")}
            className={`py-2 text-center rounded-md font-semibold text-xs transition-all cursor-pointer ${
              activeStep === "evaluation" 
                ? "bg-white text-[#00346f] shadow-sm font-bold" 
                : "text-[#505f76] hover:text-[#111c2d]"
            }`}
          >
            3. Evaluación y Recursos
          </button>
        </div>

        {/* Primary Interactive Sheet */}
        <div className="bg-white rounded-xl border border-[#c2c6d3] shadow-[0px_4px_25px_rgba(0,0,0,0.02)] overflow-hidden">
          
          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: BASICS */}
              {activeStep === "basics" && (
                <motion.div
                  key="basics-step"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="border-b border-[#f0f3ff] pb-3 mb-2">
                    <h4 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide">
                      Metadatos Escolares Básicos
                    </h4>
                    <p className="text-[11px] text-[#505f76] mt-0.5">Define el área de estudios, tema de hoy y competencia pedagógica de inicio.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Subject Column */}
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-[#111c2d] uppercase">Asignatura</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full h-11 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs font-semibold text-[#111c2d]"
                      >
                        <option value="Ciencia y Tecnología">Ciencia y Tecnología</option>
                        <option value="Matemáticas">Matemáticas</option>
                        <option value="Comunicación / Lenguaje">Comunicación / Lenguaje</option>
                        <option value="Personal Social / Historia">Personal Social / Historia</option>
                        <option value="Inglés">Inglés</option>
                      </select>
                    </div>

                    {/* Grade Column */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#111c2d] uppercase">Grado</label>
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
                      </select>
                    </div>

                    {/* Date Column */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#111c2d] uppercase">Fecha dictada</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full h-11 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs text-[#111c2d]"
                      />
                    </div>
                  </div>

                  {/* Title and Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-xs font-semibold text-[#111c2d] uppercase font-sans">Título de la Sesión diaria</label>
                      <input
                        type="text"
                        placeholder="ej. Experimento: Comprobando por qué flota el aceite sobre el agua"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full h-11 px-4 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs font-medium text-[#111c2d]"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#111c2d] uppercase">Duración de clase</label>
                      <input
                        type="text"
                        placeholder="ej. 90 minutos"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full h-11 px-4 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs text-[#111c2d]"
                      />
                    </div>
                  </div>

                  {/* Curricular Purpose */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#111c2d] uppercase">Propósito General de Aprendizaje</label>
                    <textarea
                      rows={3}
                      placeholder="Define de manera formal qué competencia o capacidades curriculares se propone movilizar el docente en el aula de clases hoy."
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full p-4 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs leading-relaxed text-[#111c2d]"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 2: PEDAGOGICAL SEQUENCE (INICIO, DESARROLLO, CIERRE) */}
              {activeStep === "sequence" && (
                <motion.div
                  key="sequence-step"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="border-b border-[#f0f3ff] pb-3 mb-2">
                    <h4 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide">
                      Momentos de la Secuencia Educativa
                    </h4>
                    <p className="text-[11px] text-[#505f76] mt-0.5">Sigue los tres pasos de rigor pedagógico recomendados para consolidar el conocimiento.</p>
                  </div>

                  {/* MOMENTO 1: INICIO */}
                  <div className="p-5 bg-[#f0f3ff]/40 rounded-xl border border-blue-100 flex flex-col gap-4">
                    <div className="flex justify-between items-center bg-blue-100/60 px-3 py-1.5 rounded-lg border border-blue-200/20">
                      <h5 className="font-headline font-bold text-xs text-[#00346f] uppercase">MOMENTO 1: INICIO (Motivación e Hipótesis)</h5>
                      <div className="flex items-center gap-1.5">
                        <Clock size={11} className="text-[#00346f]" />
                        <input
                          type="text"
                          value={inicioDuration}
                          onChange={(e) => setInicioDuration(e.target.value)}
                          className="w-20 text-[10px] bg-white border border-blue-200 rounded px-1.5 text-[#00346f] font-bold text-center"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#505f76] font-bold uppercase block">Estrategia de motivación / Saberes Previos</span>
                        <textarea
                          rows={2}
                          placeholder="Describe la dinámica inicial para enfocar la clase (preguntas, videos, juegos sencillos, anécdotas)."
                          value={inicioMotivation}
                          onChange={(e) => setInicioMotivation(e.target.value)}
                          className="w-full p-3 bg-white border border-[#c2c6d3] rounded-lg text-xs leading-relaxed"
                        />
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] text-[#505f76] font-bold uppercase block">Conflicto cognitivo y Planteamiento del Reto</span>
                        <textarea
                          rows={2}
                          placeholder="Fórmula el misterio o reto conceptual que desafíe los preconceptos elementales de tus estudiantes."
                          value={inicioConflict}
                          onChange={(e) => setInicioConflict(e.target.value)}
                          className="w-full p-3 bg-white border border-[#c2c6d3] rounded-lg text-xs leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>

                  {/* MOMENTO 2: DESARROLLO */}
                  <div className="p-5 bg-purple-50/20 rounded-xl border border-purple-100 flex flex-col gap-4">
                    <div className="flex justify-between items-center bg-purple-50 px-3 py-1.5 rounded-lg border border-purple-200/20">
                      <h5 className="font-headline font-bold text-xs text-purple-800 uppercase">MOMENTO 2: DESARROLLO (Construcción del Saber)</h5>
                      <div className="flex items-center gap-1.5">
                        <Clock size={11} className="text-purple-700" />
                        <input
                          type="text"
                          value={desarrolloDuration}
                          onChange={(e) => setDesarrolloDuration(e.target.value)}
                          className="w-20 text-[10px] bg-white border border-purple-200 rounded px-1.5 text-purple-700 font-bold text-center"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-[#505f76] font-bold uppercase block">Gestión, investigación grupal y trabajo activo</span>
                      <textarea
                        rows={4}
                        placeholder="Explica qué harán los estudiantes de manera colaborativa, científica o artística para resolver el problema inicial, y cómo monitorearás o guiarás."
                        value={desarrolloActivities}
                        onChange={(e) => setDesarrolloActivities(e.target.value)}
                        className="w-full p-3 bg-white border border-[#c2c6d3] rounded-lg text-xs leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* MOMENTO 3: CIERRE */}
                  <div className="p-5 bg-amber-50/20 rounded-xl border border-amber-100 flex flex-col gap-4">
                    <div className="flex justify-between items-center bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200/20">
                      <h5 className="font-headline font-bold text-xs text-amber-800 uppercase font-sans">MOMENTO 3: CIERRE (Metacognición y Reflexiones)</h5>
                      <div className="flex items-center gap-1.5">
                        <Clock size={11} className="text-amber-700" />
                        <input
                          type="text"
                          value={cierreDuration}
                          onChange={(e) => setCierreDuration(e.target.value)}
                          className="w-20 text-[10px] bg-white border border-amber-200 rounded px-1.5 text-amber-700 font-bold text-center"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-[#505f76] font-bold uppercase block">Transferencia de saberes y reflexiones finales</span>
                      <textarea
                        rows={2}
                        placeholder="Diseña tu estrategia para consolidar la lección: tickets de salida, plenario de debates o preguntas metacognitivas."
                        value={cierreEvaluation}
                        onChange={(e) => setCierreEvaluation(e.target.value)}
                        className="w-full p-3 bg-white border border-[#c2c6d3] rounded-lg text-xs leading-relaxed"
                      />
                    </div>
                  </div>

                </motion.div>
              )}

              {/* STEP 3: EVALUATION & RESOURCES */}
              {activeStep === "evaluation" && (
                <motion.div
                  key="evaluation-step"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="border-b border-[#f0f3ff] pb-3 mb-2">
                    <h4 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide">
                      Evidencias, Criterios y Recursos fácticos
                    </h4>
                    <p className="text-[11px] text-[#505f76] mt-0.5">Establece qué evidencias recolectarás y los materiales indispensables para equipar el aula.</p>
                  </div>

                  {/* Evaluation Indicators */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-[#111c2d] uppercase block">Criterios de Evaluación escolar</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="ej. Formula conclusiones razonadas sobre la propagación y rechazo a la luz..."
                        value={newIndicator}
                        onChange={(e) => setNewIndicator(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddIndicator()}
                        className="flex-1 h-10 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddIndicator}
                        className="px-4 bg-[#e7eeff] hover:bg-[#dee8ff] border border-[#c2c6d3] text-[#00346f] text-xs font-bold rounded-lg cursor-pointer"
                      >
                        Añadir
                      </button>
                    </div>

                    {/* Rendering items */}
                    {indicators.length === 0 ? (
                      <div className="text-xs text-[#505f76] italic bg-[#f9f9ff] p-3 rounded-lg border border-dashed border-[#c2c6d3] text-center">
                        Ningún indicador de evaluación agregado. Redacta criterios de logro claros.
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-100 rounded-lg border border-[#c2c6d3]/60 bg-[#f9f9ff]/50 overflow-hidden">
                        {indicators.map((ind, i) => (
                          <li key={i} className="flex justify-between items-start gap-4 p-3 text-xs text-[#424751] leading-relaxed">
                            <div className="flex gap-2">
                              <span className="text-[#00346f] font-bold">✓</span>
                              <span>{ind}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveIndicator(i)}
                              className="p-1 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                            >
                              <Trash2 size={13} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Resources lists */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-[#111c2d] uppercase block">Recursos fácticos y Equipos didácticos</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="ej. Linternas LED, prismas ópticos, cartulinas, plastilinas..."
                        value={newResource}
                        onChange={(e) => setNewResource(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddResource()}
                        className="flex-1 h-10 px-3 bg-[#f9f9ff] border border-[#c2c6d3] rounded-lg text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddResource}
                        className="px-4 bg-[#e7eeff] hover:bg-[#dee8ff] border border-[#c2c6d3] text-[#00346f] text-xs font-bold rounded-lg cursor-pointer"
                      >
                        Añadir
                      </button>
                    </div>

                    {/* Rendering resource tags */}
                    {resources.length === 0 ? (
                      <div className="text-xs text-[#505f76] italic bg-[#f9f9ff] p-3 rounded-lg border border-dashed border-[#c2c6d3] text-center">
                        Ningún material o útil fáctico ingresado.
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
                </motion.div>
              )}

            </AnimatePresence>

            {/* Stepper Footer Controls */}
            <div className="flex items-center justify-between gap-3 pt-6 border-t border-[#f0f3ff] mt-8">
              
              {/* Back step btn */}
              <div>
                {activeStep !== "basics" ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStep === "sequence") setActiveStep("basics");
                      if (activeStep === "evaluation") setActiveStep("sequence");
                    }}
                    className="h-10 px-4 border border-[#c2c6d3] text-[#505f76] hover:bg-[#f9f9ff] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                    Paso Anterior
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBack}
                    className="h-10 px-4 border border-dashed border-[#c2c6d3] text-[#505f76] hover:bg-slate-50 rounded-lg text-xs cursor-pointer"
                  >
                    Salir
                  </button>
                )}
              </div>

              {/* Forward / Save buttons */}
              <div className="flex items-center gap-2">
                {activeStep !== "evaluation" ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStep === "basics") {
                        if (!title.trim()) {
                          setErrorMsg("Por favor, introduce el título didáctico para avanzar.");
                          return;
                        }
                        setErrorMsg("");
                        setActiveStep("sequence");
                      } else if (activeStep === "sequence") {
                        setActiveStep("evaluation");
                      }
                    }}
                    className="h-10 px-5 bg-[#e7eeff] hover:bg-[#dee8ff] text-[#00346f] font-bold text-xs rounded-lg flex items-center gap-1 transition-colors cursor-pointer border border-[#c2c6d3]/60"
                  >
                    Siguiente paso
                    <ChevronRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveSession}
                    className="h-10 px-6 bg-[#00346f] hover:bg-[#004a99] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Save size={14} />
                    Guardar Sesión Diaria
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Fullscreen Intelligent Loading Overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#00346f]/60 backdrop-blur-md z-40 flex flex-col items-center justify-center text-white"
          >
            <div className="max-w-md w-full px-6 text-center space-y-6">
              <div className="flex justify-center">
                <motion.div 
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white text-[#00346f] p-5 rounded-full shadow-2xl flex items-center justify-center"
                >
                  <Sparkles size={44} className="fill-[#00346f] text-amber-500 animate-pulse" />
                </motion.div>
              </div>

              <div className="space-y-2">
                <h3 className="font-headline font-bold text-xl">
                  Redactando con PLANEA IA
                </h3>
                <p className="text-xs text-white/80 leading-relaxed max-w-sm mx-auto">
                  Nuestro asesor cognitivo está escribiendo un guion secuencial de 90 minutos adaptado a pedagogía escolar activa.
                </p>
              </div>

              {/* Loading Status Indicator steps */}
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
                    <CheckCircle size={14} className="text-amber-300 shrink-0" />
                    <span>{LLM_PEDAGOGICAL_TASKS[loadingStepIdx]}</span>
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
