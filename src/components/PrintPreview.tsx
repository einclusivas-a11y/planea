import React from "react";
import { 
  ArrowLeft, 
  Printer, 
  FileText, 
  Layers, 
  Calendar, 
  User, 
  Award, 
  Clock, 
  Compass, 
  BookOpen 
} from "lucide-react";
import { AcademicUnit, LessonSession, UserSession } from "../types";

interface PrintPreviewProps {
  unit?: AcademicUnit | null;
  lesson?: LessonSession | null;
  onBack: () => void;
  userSession: UserSession;
}

export default function PrintPreview({ unit, lesson, onBack, userSession }: PrintPreviewProps) {
  const isUnit = !!unit;
  const activeTitle = isUnit ? unit.title : lesson?.title;

  const handleTriggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 font-body text-[#111c2d] print:bg-white print:py-0 print:px-0">
      
      {/* Dynamic Floating Floating Controls (Hidden in Print Mode) */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <button
          onClick={onBack}
          className="px-3 py-1.5 bg-white border border-[#c2c6d3] hover:bg-[#e7eeff] text-[#00346f] font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Volver a la edición
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleTriggerPrint}
            className="h-10 px-4 bg-[#00346f] hover:bg-[#004a99] text-white font-bold text-xs rounded-lg flex items-center gap-1.5 hover:shadow-md transition-all cursor-pointer shadow-sm active:scale-[0.98]"
          >
            <Printer size={14} />
            Imprimir Planificación / Exportar PDF
          </button>
        </div>
      </div>

      {/* Structured Physical Paper Sheet Mockup */}
      <div className="max-w-4xl mx-auto bg-white border border-slate-300 print:border-none rounded-xl print:rounded-none shadow-2xl print:shadow-none p-8 md:p-12 space-y-10 min-h-[1100px] relative">
        
        {/* Superior Institutional Banner */}
        <div className="flex justify-between items-start border-b-2 border-[#00346f] pb-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#00346f] p-3 rounded-xl flex items-center justify-center text-white print:border print:border-[#00346f]">
              <BookOpen size={30} className="stroke-[1.5]" />
            </div>
            <div>
              <h2 className="font-headline font-extrabold text-lg text-[#00346f] tracking-tight">
                SISTEMA INTEGRAL DE PLANIFICACIÓN CURRICULAR
              </h2>
              <p className="text-xs text-[#505f76] font-bold uppercase tracking-wider">
                {userSession.institution}
              </p>
              <p className="text-[10px] text-[#737783] mt-0.5">
                Validez Pedagógica Escolar Interna - V. 2024.1.0
              </p>
            </div>
          </div>

          <div className="text-right text-[10px] text-[#505f76] font-semibold uppercase font-sans space-y-0.5">
            <div>CÓDIGO: REG-CUR-2026</div>
            <div>{new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long" })}</div>
          </div>
        </div>

        {/* Informative Table Metadata Block */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider block">Planificador / Docente</span>
            <span className="font-semibold text-slate-800">{userSession.name}</span>
          </div>
          
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider block">Asignatura / Área</span>
            <span className="font-semibold text-slate-800">{isUnit ? unit.subject : lesson?.subject}</span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider block">Grado / Nivel</span>
            <span className="font-semibold text-slate-800">{isUnit ? unit.grade : lesson?.grade}</span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider block">Duración Estimada</span>
            <span className="font-semibold text-slate-800">{isUnit ? unit.duration : lesson?.duration}</span>
          </div>
        </div>

        {/* Title of Document Header */}
        <div className="space-y-2">
          <span className="px-2.5 py-1 bg-[#e7eeff] text-[#00346f] border border-blue-200/50 rounded font-bold text-[10px] tracking-widest uppercase">
            {isUnit ? "DOCUMENTO OFICIAL: UNIDAD DIDÁCTICA" : "DOCUMENTO OFICIAL: SESIÓN DIARIA DE APRENDIZAJE"}
          </span>
          <h1 className="font-headline font-bold text-2xl text-[#111c2d] tracking-tight leading-tight pt-1">
            {activeTitle}
          </h1>
        </div>

        {/* RENDER THE CONTENT BASED ON SELECTION */}
        {isUnit ? (
          /* ================== ACADEMIC UNIT FORMAT ================== */
          <div className="space-y-8 text-xs leading-relaxed text-[#424751]">
            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <FileText size={14} />
                I. Justificación y Situación Significativa
              </h3>
              <p className="text-slate-600 font-medium whitespace-pre-wrap leading-relaxed">
                {unit.description || "No se ha ingresado una descripción general."}
              </p>
            </div>

            {/* Objectives */}
            <div className="space-y-3">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Award size={14} />
                II. Propósitos Curriculares / Objetivos Estratégicos
              </h3>
              {unit.objectives?.length === 0 ? (
                <p className="italic text-slate-400">Ninguno especificado.</p>
              ) : (
                <ol className="list-decimal pl-5 space-y-2 text-slate-600">
                  {unit.objectives?.map((obj, i) => (
                    <li key={i} className="pl-1">
                      {obj}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Suggested sessions List */}
            <div className="space-y-3">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Layers size={14} />
                III. Cronograma y Secuencia Temática de Sesiones Sugeridas
              </h3>
              {unit.sessions?.length === 0 ? (
                <p className="italic text-slate-400">No se ha programado ninguna sesión en la secuencia.</p>
              ) : (
                <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-100 bg-white">
                  {unit.sessions?.map((sess) => (
                    <div key={sess.sessionNum} className="p-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <div className="sm:col-span-1 font-bold text-[#00346f] uppercase tracking-wider text-[10px] sm:text-right sm:pr-4 border-r border-[#c2c6d3]/20">
                        Sesión {sess.sessionNum}
                      </div>
                      <div className="sm:col-span-3">
                        <strong className="block text-slate-800 font-semibold mb-0.5">{sess.title}</strong>
                        <p className="text-slate-500 text-[11px] leading-relaxed">{sess.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Resources list */}
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Compass size={14} />
                IV. Recursos Educativos y Materiales Didácticos Indispensables
              </h3>
              {unit.resources?.length === 0 ? (
                <p className="italic text-slate-400">No listados.</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  {unit.resources?.map((res, i) => (
                    <li key={i}>{res}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : (
          /* ================== DAILY LESSON FORMAT ================== */
          <div className="space-y-8 text-xs leading-relaxed text-[#424751]">
            {/* Purpose */}
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Award size={14} />
                I. Propósito Pedagógico del Día (Competencias)
              </h3>
              <p className="text-slate-600 font-medium whitespace-pre-wrap leading-relaxed">
                {lesson?.purpose || "No especificado."}
              </p>
            </div>

            {/* Assessment Indicators */}
            <div className="space-y-3">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <FileText size={14} />
                II. Criterios de Evaluación / Evidencias de Logro
              </h3>
              {lesson?.indicators?.length === 0 ? (
                <p className="italic text-slate-400">Ningún criterio agregado en este plan.</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  {lesson?.indicators?.map((ind, i) => (
                    <li key={i}>{ind}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Didactic sequence (Three moments detail) */}
            <div className="space-y-4">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Layers size={14} />
                III. Secuencia Didáctica / Proceso de Aprendizaje (Fases)
              </h3>
              
              <div className="space-y-5">
                {/* 1. INICIO */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
                  <div className="flex justify-between items-center mb-2.5">
                    <strong className="text-slate-800 text-xs font-bold uppercase tracking-wider">Fase I: Inicio (Motivación e hipótesis)</strong>
                    <span className="font-bold text-slate-500 font-mono">Duración: {lesson?.sequence?.inicio?.duration || "15 mins"}</span>
                  </div>
                  <div className="space-y-2 text-slate-600 leading-relaxed">
                    <div>
                      <span className="font-bold text-[#00346f] text-[10px] uppercase block mb-0.5">Motivación y saberes previos:</span>
                      <p>{lesson?.sequence?.inicio?.motivation || "No listado."}</p>
                    </div>
                    <div className="pt-2">
                      <span className="font-bold text-[#00346f] text-[10px] uppercase block mb-0.5">Conflicto cognitivo y reto escolar:</span>
                      <p>{lesson?.sequence?.inicio?.conflict || "No listado."}</p>
                    </div>
                  </div>
                </div>

                {/* 2. DESARROLLO */}
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2.5">
                    <strong className="text-slate-800 text-xs font-bold uppercase tracking-wider">Fase II: Desarrollo (Construcción del Saber)</strong>
                    <span className="font-bold text-slate-500 font-mono">Duración: {lesson?.sequence?.desarrollo?.duration || "60 mins"}</span>
                  </div>
                  <div className="text-slate-600 leading-relaxed">
                    <span className="font-bold text-[#00346f] text-[10px] uppercase block mb-0.5 font-sans">Gestión y Acompañamiento del Aprendizaje:</span>
                    <p>{lesson?.sequence?.desarrollo?.activities || "No listado."}</p>
                  </div>
                </div>

                {/* 3. CIERRE */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
                  <div className="flex justify-between items-center mb-2.5">
                    <strong className="text-slate-800 text-xs font-bold uppercase tracking-wider">Fase III: Cierre (Metacognición grupal)</strong>
                    <span className="font-bold text-slate-500 font-mono">Duración: {lesson?.sequence?.cierre?.duration || "15 mins"}</span>
                  </div>
                  <div className="text-slate-600 leading-relaxed">
                    <span className="font-bold text-[#00346f] text-[10px] uppercase block mb-0.5">Evaluación Formativa y Cierre reflexivo:</span>
                    <p>{lesson?.sequence?.cierre?.evaluation || "No se ha redactado una estrategia de metacognición activa."}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resources list */}
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-sm text-[#00346f] uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Compass size={14} />
                IV. Recursos Fácticos / Equipos Didácticos del Aula
              </h3>
              {lesson?.resources?.length === 0 ? (
                <p className="italic text-slate-400">No listados.</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  {lesson?.resources?.map((res, i) => (
                    <li key={i}>{res}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Authorized Signature Block */}
        <div className="pt-16 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
          <div className="space-y-1">
            <div className="w-48 border-b border-[#00346f] mx-auto pt-8"></div>
            <strong className="block text-slate-800 font-semibold">{userSession.name}</strong>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Docente Responsable</span>
          </div>

          <div className="space-y-1">
            <div className="w-48 border-b border-dashed border-slate-300 mx-auto pt-8"></div>
            <strong className="block text-slate-800 font-semibold">Dirección Académica</strong>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Aprobación de Contenidos</span>
          </div>
        </div>

      </div>
    </div>
  );
}
