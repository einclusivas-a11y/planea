import React, { useState, useRef, useEffect } from 'react';
import { Planificacion } from '../types';
import { PenTool, CheckCircle, Smartphone, Award, RefreshCw, X, ShieldAlert, Award as BadgeCheck } from 'lucide-react';

interface DigitalSignaturesViewProps {
  planificaciones: Planificacion[];
  onSignPlan: (id: string) => void;
}

export default function DigitalSignaturesView({ planificaciones, onSignPlan }: DigitalSignaturesViewProps) {
  const pendingPlans = planificaciones.filter(p => p.estado !== 'FINALIZADO');
  const finishedPlans = planificaciones.filter(p => p.estado === 'FINALIZADO');

  const [selectedPlanId, setSelectedPlanId] = useState<string>('');
  const [passcode, setPasscode] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Signature Drawing State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const selectedPlanObj = planificaciones.find(p => p.id === selectedPlanId);

  // Initialize selectedPlan if empty
  useEffect(() => {
    if (pendingPlans.length > 0 && !selectedPlanId) {
      setSelectedPlanId(pendingPlans[0].id);
    }
  }, [pendingPlans, selectedPlanId]);

  // Handle scribble drawing pad
  const handleStartDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasDrawn(true);
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#00346f';
    ctx.lineCap = 'round';
  };

  const handleDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleStopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleExecuteSign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlanId) return;

    if (!hasDrawn) {
      alert("Por favor trace su firma digital en la cámara de dibujo antes de validar.");
      return;
    }

    onSignPlan(selectedPlanId);
    setSuccessMsg(`¡Planificación de "${selectedPlanObj?.titulo}" validada y sellada de forma exitosa!`);
    
    // Clear draw canvas
    handleClearSignature();

    setTimeout(() => {
      setSuccessMsg('');
      setPasscode('');
      if (pendingPlans.length > 1) {
        const nextPending = pendingPlans.find(p => p.id !== selectedPlanId);
        if (nextPending) setSelectedPlanId(nextPending.id);
      }
    }, 2500);
  };

  return (
    <div className="absolute-fade-in space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Pending selection column LIST */}
        <section className="col-span-12 lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs">
            <h3 className="font-display font-bold text-xs text-[#00346f] mb-4 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Pendientes de Firma ({pendingPlans.length})
            </h3>
            <div className="space-y-2 max-h-[50vh] overflow-y-auto">
              {pendingPlans.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-400 bg-gray-50 rounded">
                  ✅ Todas las firmas están cubiertas.
                </div>
              ) : (
                pendingPlans.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setSelectedPlanId(p.id); handleClearSignature(); }}
                    className={`w-full p-3.5 rounded-lg border text-left text-xs transition-all pointer-events-auto block cursor-pointer ${
                      selectedPlanId === p.id
                        ? 'bg-[#e7eeff] border-[#00346f] text-[#00346f] font-bold shadow-xs'
                        : 'bg-white border-gray-100 text-gray-700 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between font-bold mb-1">
                      <span>{p.docente}</span>
                      <span className="text-[9px] bg-[#ffdad6] text-[#ba1a1a] px-1.5 py-0.5 rounded uppercase">
                        {p.estado}
                      </span>
                    </div>
                    <p className="text-gray-500 font-medium truncate">{p.titulo}</p>
                    <span className="text-[10px] text-gray-400 block pt-1.5 font-bold uppercase">{p.departamento}</span>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Recently signed list summary */}
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs">
            <h3 className="font-display font-medium text-xs text-gray-500 mb-4 uppercase tracking-wider">
              Firmados en esta sesión ({finishedPlans.length})
            </h3>
            <div className="space-y-2 max-h-[25vh] overflow-y-auto">
              {finishedPlans.length === 0 ? (
                <span className="text-[11px] text-gray-400 block text-center py-2">Ninguno en esta sesión curricular.</span>
              ) : (
                finishedPlans.map(fp => (
                  <div key={fp.id} className="p-3 bg-emerald-50/50 border border-emerald-100 rounded text-xs flex justify-between items-center text-emerald-800">
                    <div>
                      <span className="font-bold">{fp.docente}</span>
                      <p className="truncate text-[10px] text-emerald-600 font-medium">{fp.titulo}</p>
                    </div>
                    <BadgeCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0 ml-2" />
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Dynamic validation pad workspace */}
        <section className="col-span-12 lg:col-span-8 bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-md">
          {successMsg ? (
            <div className="text-center py-20 bg-emerald-50/20 rounded-lg border border-emerald-100 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h2 className="font-display text-emerald-800 font-extrabold text-sm">{successMsg}</h2>
              <p className="text-xs text-gray-400">Generando hash del certificado digital y persistiendo firmas...</p>
            </div>
          ) : selectedPlanObj ? (
            <form onSubmit={handleExecuteSign} className="space-y-6">
              {/* Plan Metadata heading */}
              <div className="bg-[#f9f9ff] p-5 rounded-lg border border-gray-150 relative">
                <span className="absolute top-4 right-4 text-[10px] font-bold bg-[#00346f] text-white py-0.5 px-2 rounded uppercase tracking-wider">
                  Auditoría {selectedPlanObj.id}
                </span>
                <p className="text-[10px] text-[#737783] font-bold block uppercase tracking-wider mb-2">Planificación seleccionada:</p>
                <h4 className="font-display text-base font-extrabold text-[#00346f] leading-tight">{selectedPlanObj.titulo}</h4>
                
                <div className="grid grid-cols-2 gap-4 mt-4 text-xs font-semibold">
                  <div>
                    <span className="text-gray-400 text-[10px] block font-medium">Docente Titular:</span>
                    <span className="text-gray-700">{selectedPlanObj.docente}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block font-medium">Clasificación:</span>
                    <span className="text-gray-700">{selectedPlanObj.departamento}</span>
                  </div>
                </div>
              </div>

              {/* Draw Pad module */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <PenTool className="w-4.5 h-4.5 text-[#004a99]" />
                    Cámara de Dibujo de Firma Digital
                  </span>
                  {hasDrawn && (
                    <button
                      type="button"
                      onClick={handleClearSignature}
                      className="text-[11px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Limpiar trazo
                    </button>
                  )}
                </div>
                <div className="border border-gray-200 rounded-lg p-1.5 bg-gray-50">
                  <canvas
                    ref={canvasRef}
                    width={500}
                    height={160}
                    onMouseDown={handleStartDrawing}
                    onMouseMove={handleDraw}
                    onMouseUp={handleStopDrawing}
                    onMouseLeave={handleStopDrawing}
                    className="w-full bg-white rounded cursor-crosshair border border-dashed border-gray-300 shadow-inner block"
                  />
                </div>
                <span className="text-[10px] text-gray-400 block pt-1 leading-snug font-medium">
                  Trace su rúbrica utilizando el ratón (clic sostenido) o la pantalla táctil en el recuadro blanco de arriba para sellar digitalmente.
                </span>
              </div>

              {/* Passcode validation key */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1 block">
                  <Smartphone className="w-4 h-4 text-[#004a99]" />
                  Clave de seguridad de un solo uso (OTP)
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="password"
                    maxLength={6}
                    id="otp-input"
                    placeholder="Clave numérica de 6 dígitos"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ''))}
                    className="col-span-2 bg-[#f0f3ff] border border-gray-200 rounded-lg p-2 text-xs focus:bg-white focus:ring-1 focus:ring-[#00346f]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const tempCode = Math.floor(100000 + Math.random() * 900000).toString();
                      setPasscode(tempCode);
                      alert(`Clave simulada autorizada: ${tempCode}`);
                    }}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 rounded text-[10px] font-bold text-center border cursor-pointer border-transparent"
                  >
                    Generar clave OTP
                  </button>
                </div>
              </div>

              {/* Action triggering submit */}
              <button
                type="submit"
                className="w-full bg-[#00346f] hover:bg-[#00224d] text-white py-3 px-4 rounded-xl font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer flex justify-center items-center gap-2"
              >
                🔐 AUTORIZAR Y APLICAR FIRMA ELECTRÓNICA
              </button>
            </form>
          ) : (
            <div className="text-center py-20 text-gray-400 font-medium">
              Seleccione una planificación pendiente para validar y firmar digitalmente.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
