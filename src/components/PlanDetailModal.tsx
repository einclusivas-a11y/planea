import React, { useState } from 'react';
import { 
  X, CheckCircle, FileText, Calendar, Compass, Feather, Award, 
  MapPin, ShieldCheck, HelpCircle, Eye, CornerDownRight, ArrowUpRight 
} from 'lucide-react';
import { motion } from 'motion/react';
import { AcademicPlan } from '../types';

interface PlanDetailModalProps {
  plan: AcademicPlan;
  onClose: () => void;
  onSignPlan: (id: string) => void;
}

export const PlanDetailModal: React.FC<PlanDetailModalProps> = ({ plan, onClose, onSignPlan }) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'weeks' | 'workflow'>('syllabus');

  // Weeks mock structured data
  const mockWeeks = [
    { week: 1, topic: "Límites y Continuidad", activity: "Presentación teórica y gráficos interactivos", evaluation: "Práctica calificada 1 (10%)" },
    { week: 2, topic: "Cálculo de Derivadas Básicas", activity: "Derivación por definición y regla de la cadena", evaluation: "Portafolio de ejercicios" },
    { week: 3, topic: "Teoremas de Valor Medio", activity: "Aplicaciones prácticas en física de proyectiles", evaluation: "Sin evaluación periódica" },
    { week: 4, topic: "Modelado y Optimización", activity: "Resolución de problemas industriales y geométricos", evaluation: "Examen Parcial Escrito (30%)" }
  ];

  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-40 backdrop-blur-xs z-50 flex items-center justify-end" id="plan-detail-drawer">
      <motion.div 
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="h-full w-full max-w-xl bg-white border-l border-slate-200 shadow-2xl flex flex-col relative"
      >
        {/* Header bar of Drawer */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-slate-400 bg-white border border-slate-200 p-1 px-2.5 rounded-lg uppercase tracking-wider">{plan.code}</span>
            <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
              plan.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
              plan.status === 'InRevision' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
              plan.status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-100' :
              'bg-slate-150 text-slate-700 border border-slate-250'
            }`}>
              {plan.status === 'Approved' ? 'Aprobado' :
               plan.status === 'InRevision' ? 'En Revisión' :
               plan.status === 'Rejected' ? 'Rechazado' : 'Borrador'}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
            id="btn-close-drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Title details bar */}
        <div className="p-6 border-b border-slate-100 relative">
          <h2 className="text-lg font-bold text-slate-900 leading-snug tracking-tight pr-4">{plan.title}</h2>
          <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-xs text-slate-500 font-medium">
            <span className="font-semibold text-slate-700">{plan.subject}</span>
            <span className="text-slate-300">•</span>
            <span>{plan.grade}</span>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-[11px]">{plan.department}</span>
          </div>

          <div className="mt-4 flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100/60 text-xs">
            <img src={plan.teacherAvatar} alt={plan.teacher} className="h-9 w-9 rounded-xl object-cover" />
            <div className="truncate">
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Docente Ponente</p>
              <p className="font-bold text-slate-800 truncate">{plan.teacher}</p>
            </div>
          </div>
        </div>

        {/* Tab view dividers inside Drawer */}
        <div className="flex border-b border-slate-100 px-6 gap-2 text-xs" id="drawer-tabs">
          <button 
            onClick={() => setActiveTab('syllabus')}
            className={`py-3.5 font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'syllabus' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Syllabus y Saberes
          </button>
          <button 
            onClick={() => setActiveTab('weeks')}
            className={`py-3.5 font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'weeks' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Semanas y Evaluaciones
          </button>
          <button 
            onClick={() => setActiveTab('workflow')}
            className={`py-3.5 font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'workflow' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Firma y Sello de Auditoría
          </button>
        </div>

        {/* Scrollable Body Block */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs text-slate-600 leading-relaxed" id="drawer-scrollable-body">
          
          {/* TAB: SYLLABUS AND OBJECTIVES */}
          {activeTab === 'syllabus' && (
            <div className="space-y-5 animate-[fade-in_0.2s_ease-out]">
              <div className="space-y-1.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-850 uppercase tracking-wide text-[10px] flex items-center gap-1.5">
                  <Feather className="h-4 w-4 text-indigo-500" />
                  Presupuesto del Curso
                </h4>
                <p className="text-slate-600">Este plan detalla los fundamentos curriculares y de aprendizaje del área. Se enfoca en estructurar destrezas analíticas avanzadas, razonamiento inductivo, y articulación de respuestas lógicas.</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-850 uppercase tracking-wide text-[10px]">Competencias Transversales</h4>
                <div className="space-y-2">
                  <div className="flex gap-2.5 items-start">
                    <Award className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-700">Resolución de Complejidades</p>
                      <p className="text-[11px] text-slate-500">Capacidad de descomponer sistemas lógicos robustos en variables elementales computables.</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Compass className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-700">Razonamiento Axiomático</p>
                      <p className="text-[11px] text-slate-500">Demostración formal y articulación de inferencias deductivas correctas paso a paso.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: WEEKS AND EVALUATION PATHWAYS */}
          {activeTab === 'weeks' && (
            <div className="space-y-4 animate-[fade-in_0.2s_ease-out]" id="weeks-timeline">
              <h4 className="font-bold text-slate-850 uppercase tracking-wide text-[10px] mb-2 font-sans flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-indigo-500" />
                Cronograma Lectivo Inicial ({mockWeeks.length} Semanas)
              </h4>

              <div className="space-y-3 relative before:absolute before:inset-y-0 before:left-3 before:w-[2px] before:bg-slate-100">
                {mockWeeks.map((wk, i) => (
                  <div key={i} className="flex gap-3.5 relative pl-7 group">
                    <div className="absolute left-[7px] top-[5px] h-3.5 w-3.5 rounded-full border-2 border-indigo-600 bg-white group-hover:bg-indigo-600 transition-colors" />
                    <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-3.5 flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-805 text-xs">Semana {wk.week}: {wk.topic}</span>
                        {wk.evaluation !== 'Sin evaluación periódica' && (
                          <span className="bg-amber-50 text-amber-700 text-[9px] font-bold px-1.5 py-0.5 rounded border border-amber-100">Evaluación</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-normal">{wk.activity}</p>
                      <p className="text-[9px] text-indigo-600 font-mono italic mt-1.5 flex items-center gap-1">
                        <CornerDownRight className="h-3.5 w-3.5" />
                        {wk.evaluation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: WORKFLOW AND CRYPTO SIGNING */}
          {activeTab === 'workflow' && (
            <div className="space-y-5 animate-[fade-in_0.2s_ease-out]">
              <div className="bg-indigo-50/15 border border-indigo-100 p-4 rounded-xl space-y-1">
                <h4 className="font-bold text-indigo-950 text-xs flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-indigo-600" />
                  Cadena de Certificación Escolar
                </h4>
                <p className="text-[11px] text-indigo-700 mt-1 leading-normal">
                  Este plan curricular requiere el visado oficial del Coordinador de Escuela vigente para habilitar su edición en el aula.
                </p>
              </div>

              {/* Steps indicators representing historical chain */}
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                  <div>
                    <h5 className="font-bold text-slate-850">1. Elaboración Docente</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">{plan.teacher} — Completitud: {plan.progress}%</p>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Completado</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                  <div>
                    <h5 className="font-bold text-slate-850">2. Revisión Técnica Académica</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">Visado del departamento de Ciencias Básicas</p>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Aprobado</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                  <div>
                    <h5 className="font-bold text-slate-850">3. Firma y Conclusión Rectoral</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">Sello criptográfico del coordinador del departamento</p>
                  </div>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    plan.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700 animate-pulse'
                  }`}>
                    {plan.status === 'Approved' ? 'Certificado' : 'Firma Pendiente'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action controls footer */}
        <div className="p-5 border-t border-slate-150 flex items-center justify-between bg-slate-50 gap-4" id="drawer-footer">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Auditoría centralizada</span>
          <div className="flex gap-2">
            <button 
              onClick={onClose}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl font-bold cursor-pointer transition-colors text-xs text-slate-600"
            >
              Cerrar
            </button>
            {plan.status === 'InRevision' && (
              <button 
                onClick={() => {
                  onSignPlan(plan.id);
                  onClose();
                }}
                className="flex items-center gap-1.5 px-4.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all cursor-pointer shadow-md shadow-emerald-500/10 hover:-translate-y-0.5"
                id="btn-drawer-sign-approve"
              >
                <Feather className="h-4 w-4" />
                Firmar y Aprobar
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
