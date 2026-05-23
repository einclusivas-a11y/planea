import React, { useState } from 'react';
import { User } from '../types';
import { Award, CheckCircle, Sparkles, Trophy, Download, Plus, Star, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CertificateViewProps {
  currentUser: User;
}

export default function CertificateView({ currentUser }: CertificateViewProps) {
  const [shineActive, setShineActive] = useState(false);
  const [showCelebrateModal, setShowCelebrateModal] = useState(false);

  const requirements = [
    { text: 'Alineación Curricular Regional > 90%', done: true, value: '92.4% Registrado' },
    { text: 'Validación Completa en Nodo Descentralizado', done: true, value: 'HASH_MD5_COMPLIED' },
    { text: 'Planificaciones Impartidas Firmadas', done: true, value: '12 Planificaciones' },
    { text: 'Validación Escolar por Sello QR', done: true, value: 'NODO_CHILE_OK' },
  ];

  const triggerShineEffect = () => {
    setShineActive(true);
    setTimeout(() => setShineActive(false), 2000);
  };

  const handleEnrollMaster = () => {
    setShowCelebrateModal(true);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      {/* Light spots spots */}
      <div className="absolute top-[20%] right-[10%] w-80 h-80 bg-amber-glow/5 rounded-full filter blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-pink-glow/5 rounded-full filter blur-[130px] pointer-events-none" />

      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/2 p-5 border border-white/5 rounded relative">
        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#ffee00] shadow-[0_0_8px_rgba(255,238,0,0.8)]" />
        <div>
          <h1 className="text-xl font-display font-extrabold text-white tracking-tight uppercase flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400 animate-bounce" />
            Logros & Diplomas de Certificación
          </h1>
          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
            Sello Académico Profesional Autenticado • PLANEA ACHIEVEMENT BOARD
          </p>
        </div>

        <button
          onClick={triggerShineEffect}
          className="px-4 py-2 bg-yellow-400 text-black text-xs font-mono font-black uppercase tracking-wider rounded transition-all hover:scale-105 active:scale-95 shadow-[0_0_12px_rgba(255,238,0,0.3)] hover:shadow-[0_0_20px_rgba(255,238,0,0.6)] cursor-pointer"
        >
          {shineActive ? 'Proyectando Holograma...' : 'Proyectar Brillo Sello'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* LEFT THREE SPANS: Holographic Certificate Frame */}
        <div className="lg:col-span-3 space-y-4">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
            Previsualización del Diploma Digital
          </div>

          <div 
            className={`relative bg-[#0d091a]/95 border border-amber-glow/20 p-8 rounded-lg shadow-2xl transition-all duration-500 overflow-hidden ${
              shineActive ? 'ring-2 ring-yellow-400/80 shadow-[0_0_40px_rgba(255,238,0,0.3)]' : ''
            }`}
            id="certificate-container"
          >
            {/* Hologram shine overlay line */}
            {shineActive && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full animate-[shimmer_2s_infinite] pointer-events-none" style={{
                animation: 'shimmer 2s infinite',
                backgroundImage: 'linear-gradient(to right, transparent, rgba(255,238,0,0.15), white, rgba(255,100,200,0.15), transparent)'
              }} />
            )}

            {/* Glowing borders */}
            <div className="absolute top-1 right-1 w-12 h-12 border-t-2 border-r-2 border-yellow-400/30" />
            <div className="absolute bottom-1 left-1 w-12 h-12 border-b-2 border-l-2 border-yellow-400/30" />
            <div className="absolute top-1 left-1 w-12 h-12 border-t-2 border-l-2 border-yellow-400/30" />
            <div className="absolute bottom-1 right-1 w-12 h-12 border-b-2 border-r-2 border-yellow-400/30" />

            {/* Main Certificate Design Interior */}
            <div className="border border-white/5 p-6 rounded-md bg-[#130d25]/60 text-center space-y-6 relative">
              
              {/* Header Badge */}
              <div className="flex items-center justify-center gap-1.5 font-mono text-[9px] tracking-[0.25em] text-[#ffee00] uppercase">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span>PLANEA ACADEMIC SPECIALIST</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              </div>

              {/* Title degree name name */}
              <div className="space-y-1">
                <h2 className="text-2xl font-display font-black text-white px-2 leading-none">
                  Advanced Pedagogy Specialist
                </h2>
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mt-1">
                  Especialista en Cobertura y Planificación Curricular Avanzada
                </p>
              </div>

              {/* Divider Divider */}
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto" />

              {/* Awarded user recipient */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-gray-500 uppercase">OTORGADO OFICIALMENTE A:</span>
                <h3 className="text-xl font-sans font-black text-cyan-glow tracking-wide uppercase leading-none">
                  {currentUser.name}
                </h3>
                <p className="text-[10px] text-gray-400 font-mono italic">
                  Identificador Docente Sincronizado: {currentUser.email}
                </p>
              </div>

              <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                Por haber completado con excelencia el 100% de las planificaciones requeridas para el ciclo anual, logrando un porcentaje verificable de cobertura escolar superior al 90% avalado por firmas digitales inmutables.
              </p>

              {/* Footer details details */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 text-[10px] font-mono text-left">
                <div className="space-y-1">
                  <span className="text-gray-500 uppercase">AUTORIDAD EMISORA:</span>
                  <div className="text-white font-bold leading-normal flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Dpto. General de Calidad PLANEA</span>
                  </div>
                  <span className="text-gray-500 text-[8px] uppercase break-all">H_KEY: 0x93FA02EB29...12D9</span>
                </div>
                
                <div className="text-right space-y-1">
                  <span className="text-gray-500 uppercase">FIRMA VALIDADA:</span>
                  <div className="text-cyan-glow font-bold leading-normal">
                    SELLO QR VERIFICADO
                  </div>
                  <span className="text-gray-400 text-[9px]">Sello No: 2026-CHILE-SPL</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT TWO SPANS: Checklist panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
            Requisitos de Calificación
          </div>

          <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-5 space-y-5 relative flex flex-col justify-between h-[368px]">
            <div className="space-y-4">
              <div>
                <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider">Estado de Requisitos</h2>
                <p className="text-[10px] font-mono text-gray-500 uppercase">Alineamiento de metas para el diplomado</p>
              </div>

              <div className="space-y-3">
                {requirements.map((req, rIdx) => (
                  <div key={rIdx} className="p-3 bg-white/2 border border-white/5 rounded flex justify-between items-center text-xs font-mono">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span className="text-gray-300 pr-2">{req.text}</span>
                    </div>
                    <span className="text-cyan-glow text-[10px] font-bold uppercase shrink-0">
                      {req.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Enroll Master */}
            <div className="pt-4 border-t border-white/5">
              <button
                onClick={handleEnrollMaster}
                className="w-full py-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 hover:brightness-110 active:scale-[0.98] text-black font-mono text-xs font-black uppercase tracking-widest rounded shadow-[0_0_15px_rgba(251,191,36,0.35)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-black stroke-[3px]" />
                <span>MEJORAR A NIVEL MASTER</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* GRADUATION ENROLL/CONGRATS MODAL */}
      <AnimatePresence>
        {showCelebrateModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 font-mono text-center">
            <motion.div
              initial={{ scale: 0.90, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.90, opacity: 0 }}
              className="bg-[#0f091f] border-2 border-yellow-400 max-w-md w-full p-8 text-center rounded-lg shadow-[0_0_50px_rgba(255,238,0,0.3)] relative clip-cyber"
            >
              <div className="absolute top-2 right-2">
                <button onClick={() => setShowCelebrateModal(false)} className="text-gray-400 hover:text-white p-1 cursor-pointer">
                  ✕
                </button>
              </div>

              <div className="inline-flex items-center justify-center p-4 rounded-full bg-yellow-400/10 border border-yellow-400/30 mb-4 animate-[bounce_2s_infinite]">
                <Zap className="w-10 h-10 text-yellow-400 fill-yellow-400/20" />
              </div>

              <h2 className="text-lg font-display font-black text-white uppercase tracking-wider mb-2">
                ¡ENHORABUENA REGISTRADA!
              </h2>
              
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Te has matriculado de forma prioritaria en la certificación ministerial: <br />
                <strong className="text-cyan-glow text-sm block mt-2">"Master of Curricular Coherence & Holographic Planning V5"</strong>
              </p>

              <div className="bg-white/2 p-3.5 border border-white/5 rounded-sm mb-6 text-[10px] text-gray-400 leading-normal">
                Sello del Sindicato Regional de Profesores validado. <br />
                Se enviarán materiales lectivos cuánticos interactivos a tu terminal correo: <br />
                <span className="text-[#39ff14] font-bold">{currentUser.email}</span>
              </div>

              <button
                onClick={() => setShowCelebrateModal(false)}
                className="w-full py-2 bg-yellow-400 text-black font-bold uppercase text-xs tracking-wider rounded cursor-pointer hover:bg-yellow-300"
              >
                CERRAR TELEMETRÍA
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export { CertificateView };
