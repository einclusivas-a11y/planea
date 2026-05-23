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

    onAddPlan({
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
    <div className="absolute-fade-in max-w-2xl mx-auto pb-12">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-[#f0f3ff] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-[#00346f] rounded-lg text-white">
              <ClipboardList className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-extrabold text-sm text-[#00346f] uppercase tracking-wider">
                Registrar Nueva Planificación
              </h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Control de Auditoría PLANEA</p>
            </div>
          </div>
          <span className="text-xs bg-[#e7eeff] text-[#00346f] px-2.5 py-1 rounded font-extrabold">
            Paso {step} de 3
          </span>
        </div>

        {/* Stepper indicators visual */}
        <div className="px-6 pt-4 flex gap-2">
          <div className={`h-1.5 flex-1 rounded ${step >= 1 ? 'bg-[#00346f]' : 'bg-gray-100'}`} />
          <div className={`h-1.5 flex-1 rounded ${step >= 2 ? 'bg-[#00346f]' : 'bg-gray-100'}`} />
          <div className={`h-1.5 flex-1 rounded ${step >= 3 ? 'bg-[#00346f]' : 'bg-gray-100'}`} />
        </div>

        {/* Form Body block */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-12 space-y-4 animate-fade-in bg-emerald-50/50 p-6 rounded-lg border border-emerald-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-display font-bold text-emerald-800 text-sm">Planificación Insertada</h4>
              <p className="text-xs text-emerald-600 leading-relaxed max-w-md mx-auto">
                La planificación de "{titulo}" asignada a {docente} ha sido registrada con éxito en los registros de auditoría y se encuentra lista para firma digital.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="bg-red-50 text-[#ba1a1a] p-3 rounded text-xs font-semibold">
                  ⚠️ {errorMsg}
                </div>
              )}

              {/* Step 1: Docente Informer */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1.5">
                    <label htmlFor="docente-input" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Nombre Completo del Docente
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <User className="w-4.5 h-4.5" />
                      </span>
                      <input
                        type="text"
                        id="docente-input"
                        placeholder="Ej. Ricardo Morales"
                        value={docente}
                        onChange={(e) => setDocente(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-[#00346f] focus:outline-none focus:border-transparent transition-all"
                        required
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 block pt-0.5">
                      Ingrese el nombre que figura formalmente en las nóminas institucionales de contrataciones.
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dept-form-select" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Departamento de Adscripción
                    </label>
                    <div className="relative">
                      <select
                        id="dept-form-select"
                        value={departamento}
                        onChange={(e) => setDepartamento(e.target.value)}
                        className="w-full bg-[#f0f3ff] border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-[#00346f]"
                      >
                        <option value="Ciencias Exactas">Ciencias Exactas</option>
                        <option value="Humanidades">Humanidades</option>
                        <option value="Artes y Cultura">Artes y Cultura</option>
                        <option value="Educación Física">Educación Física</option>
                        <option value="Idiomas">Idiomas</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Plan Theme */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1.5">
                    <label htmlFor="titulo-input" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Título o Tema Curricular de la Planificación
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Award className="w-4.5 h-4.5" />
                      </span>
                      <input
                        type="text"
                        id="titulo-input"
                        placeholder="Ej. Cálculo Diferencial II o Álgebra Lineal"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-[#00346f] focus:outline-none focus:border-transparent transition-all"
                        required
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 block pt-0.5">
                      Use nomenclatura clara que sirva de referencia en las auditorías de acreditación externa.
                    </span>
                  </div>
                </div>
              )}

              {/* Step 3: Delay & Confirmation info */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1.5">
                    <label htmlFor="retraso-input" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Días de Retraso Inicial (para Simulación)
                    </label>
                    <input
                      type="number"
                      id="retraso-input"
                      min={0}
                      max={15}
                      value={retrasoDias}
                      onChange={(e) => setRetrasoDias(parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#00346f]"
                    />
                    <span className="text-[10px] text-[#ba1a1a] block pt-0.5">
                      *Si ingresa un valor superior a 8 días, este departamento generará un cuello de botella preventivo en el panel.
                    </span>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-xs text-gray-600 space-y-2">
                    <p className="font-bold text-[#00346f] uppercase text-[9px] tracking-wider mb-2">Resumen del borrador:</p>
                    <p>👨‍🏫 <strong>Docente:</strong> {docente}</p>
                    <p>🎓 <strong>Departamento:</strong> {departamento}</p>
                    <p>📚 <strong>Tema:</strong> {titulo}</p>
                    <p>⏳ <strong>Retraso previsto:</strong> {retrasoDias} días continuos</p>
                  </div>
                </div>
              )}

              {/* Navigation Actions Footer */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 border border-gray-200 text-gray-500 rounded-lg text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Retroceder anterior
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoBack}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-lg text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Salir
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-[#00346f] hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all"
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-300" />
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
