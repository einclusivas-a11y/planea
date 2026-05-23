import React, { useState } from 'react';
import { Planificacion } from '../types';
import { ClipboardList, User, Award, CheckCircle2, ChevronRight, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';

interface NewPlanViewProps {
  onAddPlan: (plan: Omit<Planificacion, 'id' | 'iniciales' | 'ultimaAccion'>) => void;
  onGoBack: () => void;
}

export default function NewPlanView({ onAddPlan, onGoBack }: NewPlanViewProps) {
  // Simple stepper form state
  const [step, setStep] = useState(1);

  // Form states
  const [docente, setDocente] = useState('');
  const [titulo, setTitulo] = useState('');
  const [departamento, setDepartamento] = useState('Ciencias Exactas');
  const [retrasoDias, setRetrasoDias] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const handleNextStep = () => {
    if (step === 1 && !docente.trim()) {
      setErrorMsg('Por favor ingrese el nombre completo del docente encargado.');
      return;
    }
    if (step === 2 && !titulo.trim()) {
      setErrorMsg('Por favor ingrese el título / tema de la planificación académica.');
      return;
    }
    setErrorMsg('');
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setErrorMsg('');
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docente.trim() || !titulo.trim()) {
      setErrorMsg('Faltan campos obligatorios para registrar la planificación.');
      return;
    }

    // Map the form values to the Planificacion fields expected by LibraryView
    // LibraryView displays `plan.title` and `plan.subject`, so we set those explicitly.
    // Additional fields like `description` and `status` are optional but improve UI rendering.
    onAddPlan({
      // Title of the plan (used by LibraryView)
      title: titulo.trim(),
      // Subject/department of the plan (used by LibraryView as `subject`)
      subject: departamento,
      // Optional description – can be empty initially
      description: '',
      // Status for visual badge (draft)
      status: 'Borrador',
      // Preserve other legacy fields for backward compatibility
      docente: docente.trim(),
      titulo: titulo.trim(),
      departamento,
      fecha: 'Planificación registrada hace unos momentos',
      estado: 'PENDIENTE',
      retrasoDias
    });

    setSuccess(true);
    setTimeout(() => {
      // Reset
      setDocente('');
      setTitulo('');
      setDepartamento('Ciencias Exactas');
      setRetrasoDias(0);
      setStep(1);
      setSuccess(false);
      onGoBack(); // return to dashboard or listing
    }, 2500);
  };

  return (
    <div className="max-w-2xl mx-auto pb-12">
      <div className="bg-[#0a0a14]/80 rounded-2xl border border-emerald-500/30 overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.12)]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-500/10 to-transparent border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30">
              <ClipboardList className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-headline font-extrabold text-sm text-white uppercase tracking-widest">
                Registrar Nueva Planificación
              </h2>
              <p className="text-[10px] text-emerald-400/70 font-mono uppercase tracking-widest mt-0.5">Control de Auditoría PLANEA</p>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-bold tracking-wider">
            PASO {step} / 3
          </span>
        </div>

        {/* Stepper indicators */}
        <div className="px-6 pt-5 flex gap-2">
          <div className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-white/5'}`} />
          <div className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-white/5'}`} />
          <div className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= 3 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-white/5'}`} />
        </div>

        {/* Form Body */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-12 space-y-4 animate-fade-in bg-emerald-500/5 p-6 rounded-xl border border-emerald-500/20">
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-headline font-bold text-emerald-300 text-base tracking-wide">¡Planificación Registrada!</h4>
              <p className="text-xs text-emerald-400/70 leading-relaxed max-w-md mx-auto font-mono">
                La planificación <span className="text-emerald-300 font-bold">"{titulo}"</span> asignada a <span className="text-white">{docente}</span> ha sido insertada en el registro de auditoría y se encuentra disponible para firma digital.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-label">
              {errorMsg && (
                <div className="bg-red-900/20 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <span className="text-base">⚠️</span> {errorMsg}
                </div>
              )}

              {/* Step 1: Docente */}
              {step === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="space-y-2">
                    <label htmlFor="docente-input" className="block text-[10px] font-bold text-[#a0a0b0] uppercase tracking-widest">
                      Nombre Completo del Docente
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/60">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        id="docente-input"
                        placeholder="Ej. Ricardo Morales"
                        value={docente}
                        onChange={(e) => setDocente(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 hover:border-emerald-500/30 focus:border-emerald-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                        required
                      />
                    </div>
                    <span className="text-[10px] text-white/30 block font-mono">
                      Ingrese el nombre que figura en las nóminas institucionales de contrataciones.
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="dept-form-select" className="block text-[10px] font-bold text-[#a0a0b0] uppercase tracking-widest">
                      Departamento de Adscripción
                    </label>
                    <select
                      id="dept-form-select"
                      value={departamento}
                      onChange={(e) => setDepartamento(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 hover:border-emerald-500/30 focus:border-emerald-500 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/50 appearance-none transition-all"
                    >
                      <option value="Ciencias Exactas">Ciencias Exactas</option>
                      <option value="Humanidades">Humanidades</option>
                      <option value="Artes y Cultura">Artes y Cultura</option>
                      <option value="Educación Física">Educación Física</option>
                      <option value="Idiomas">Idiomas</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Título */}
              {step === 2 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="space-y-2">
                    <label htmlFor="titulo-input" className="block text-[10px] font-bold text-[#a0a0b0] uppercase tracking-widest">
                      Título o Tema Curricular de la Planificación
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/60">
                        <Award className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        id="titulo-input"
                        placeholder="Ej. Cálculo Diferencial II"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 hover:border-emerald-500/30 focus:border-emerald-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                        required
                      />
                    </div>
                    <span className="text-[10px] text-white/30 block font-mono">
                      Use nomenclatura clara que sirva de referencia en las auditorías de acreditación.
                    </span>
                  </div>
                </div>
              )}

              {/* Step 3: Retraso & Confirmación */}
              {step === 3 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="space-y-2">
                    <label htmlFor="retraso-input" className="block text-[10px] font-bold text-[#a0a0b0] uppercase tracking-widest">
                      Días de Retraso Inicial
                    </label>
                    <input
                      type="number"
                      id="retraso-input"
                      min={0}
                      max={15}
                      value={retrasoDias}
                      onChange={(e) => setRetrasoDias(parseInt(e.target.value) || 0)}
                      className="w-full bg-black/40 border border-white/10 hover:border-emerald-500/30 focus:border-emerald-500 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                    />
                    <span className="text-[10px] text-red-400/70 block font-mono">
                      * Valores {'>'} 8 días generarán un alerta de cuello de botella en el panel principal.
                    </span>
                  </div>

                  <div className="bg-white/[0.03] p-5 rounded-xl border border-white/5 text-sm text-white/60 space-y-2.5 font-mono">
                    <p className="font-bold text-emerald-400 uppercase text-[9px] tracking-widest mb-3">// Resumen del borrador</p>
                    <p><span className="text-white/30">DOCENTE:</span> <span className="text-white">{docente}</span></p>
                    <p><span className="text-white/30">DEPARTAMENTO:</span> <span className="text-white">{departamento}</span></p>
                    <p><span className="text-white/30">TEMA:</span> <span className="text-emerald-300">{titulo}</span></p>
                    <p><span className="text-white/30">RETRASO:</span> <span className={retrasoDias > 8 ? 'text-red-400' : 'text-white'}>{retrasoDias} días</span></p>
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex justify-between items-center pt-6 border-t border-white/5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2.5 border border-white/10 text-white/50 hover:text-white hover:border-white/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    ← Anterior
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoBack}
                    className="px-4 py-2.5 border border-white/10 text-white/40 hover:text-white hover:border-white/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 cursor-pointer transition-all"
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    Registrar en Auditoría
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
