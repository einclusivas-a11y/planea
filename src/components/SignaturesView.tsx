import React, { useState } from 'react';
import { Planificacion, ValidationRecord, User } from '../types';
import { MOCK_VALIDATIONS } from '../data';
import { 
  FileSignature, 
  Download, 
  CheckCircle, 
  ShieldCheck, 
  Copy, 
  Terminal, 
  QrCode, 
  Clock, 
  Search, 
  ExternalLink,
  Shield,
  BookOpen,
  Lock,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SignaturesViewProps {
  currentUser: User;
  allPlanificaciones: Planificacion[];
  allValidations: ValidationRecord[];
  onSignPlanChange: (updatedPlan: Planificacion, newValidation: ValidationRecord) => void;
}

export default function SignaturesView({ 
  currentUser, 
  allPlanificaciones, 
  allValidations,
  onSignPlanChange
}: SignaturesViewProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(allPlanificaciones[0]?.id || 'plan_atomic');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [searchVal, setSearchVal] = useState('');
  
  // Modals visibility states
  const [showSignModal, setShowSignModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [signingPin, setSigningPin] = useState('');
  const [isSigningLoading, setIsSigningLoading] = useState(false);
  const [signProgress, setSignProgress] = useState('');

  // Selected Planificacion object
  const activePlan = allPlanificaciones.find((p) => p.id === selectedPlanId) || allPlanificaciones[0];

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleTriggerSign = () => {
    if (activePlan.status === 'signed') {
      alert("Este plan ya se encuentra firmado y certificado digitalmente.");
      return;
    }
    setShowSignModal(true);
    setSigningPin('24729-MD5');
  };

  const handleExecuteSignature = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningLoading(true);
    setSignProgress('ENCRIPTANDO HASH SHA-256 CON CURVA DE CLIENTE...');

    setTimeout(() => {
      setSignProgress('SOMETIENDO SELLO A COBERTURA DE NODO ACADÉMICO...');
      setTimeout(() => {
        setSignProgress('VALIDACIÓN DE TRANSPARENCIA EXITOSA. COMPILANDO CERTIFICADO...');
        setTimeout(() => {
          // Generate new simulated Hash
          const newHash = '0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
          const todayString = new Date().toLocaleDateString('es-ES', {hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false});
          
          const updatedPlan: Planificacion = {
            ...activePlan,
            status: 'signed',
            progress: 100,
            signatureHash: newHash,
            signatureDate: todayString + ' UTC',
            qrVerified: true
          };

          const newValidation: ValidationRecord = {
            id: `val_${Date.now()}`,
            planId: activePlan.id,
            planTitle: activePlan.title,
            validatorName: currentUser.name,
            timestamp: todayString + ' UTC',
            status: 'approved',
            hash: newHash,
            grade: activePlan.grade
          };

          onSignPlanChange(updatedPlan, newValidation);
          setIsSigningLoading(false);
          setShowSignModal(false);
        }, 800);
      }, 700);
    }, 600);
  };

  // Filter validations validations list
  const filteredValidations = allValidations.filter((val) =>
    val.planTitle.toLowerCase().includes(searchVal.toLowerCase()) ||
    val.validatorName.toLowerCase().includes(searchVal.toLowerCase()) ||
    val.hash.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-glow/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Screen title title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/2 p-5 border border-white/5 rounded relative">
        <div className="absolute top-0 left-0 w-[4px] h-full bg-purple-glow" />
        <div>
          <h1 className="text-xl font-display font-black text-white tracking-wide uppercase flex items-center gap-2">
            <FileSignature className="w-5 h-5 text-purple-glow" /> 
            Gestión de Firma Digital
          </h1>
          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase">
            Plataforma de Integridad Académica • Verificación Descentralizada de Contenidos
          </p>
        </div>

        {/* Action Panel Panel */}
        <div className="flex items-center gap-2 font-mono text-xs w-full sm:w-auto">
          {activePlan && activePlan.status === 'signed' && (
            <button
              onClick={() => window.print()}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 rounded cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Imprimir Certificado</span>
            </button>
          )}

          <button
            onClick={handleTriggerSign}
            disabled={activePlan?.status === 'signed'}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 text-white font-bold rounded cursor-pointer transition-all ${
              activePlan?.status === 'signed'
                ? 'bg-[#39ff14]/10 text-[#39ff14]/40 border border-[#39ff14]/10 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#ff007f] to-purple-glow hover:brightness-110 shadow-[0_0_12px_rgba(255,0,127,0.30)]'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{activePlan?.status === 'signed' ? 'Certificado Firmado' : 'Firmar Documento'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Switcher Bar for Document Selection */}
      <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-4 flex flex-wrap items-center gap-3">
        <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">Seleccione Planificación:</span>
        <div className="flex flex-wrap gap-2">
          {allPlanificaciones.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPlanId(p.id)}
              className={`px-3 py-1.5 rounded text-xs font-mono border transition-all cursor-pointer ${
                selectedPlanId === p.id
                  ? 'bg-purple-shadow border-purple-glow text-white shadow-[0_0_8px_rgba(157,0,255,0.25)]'
                  : 'bg-[#131322] border-slate-800 text-gray-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${p.status === 'signed' ? 'bg-[#39ff14]' : 'bg-yellow-400'}`} />
                <span>{p.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePlan ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Selected Document Glass Card Display */}
          <div className="lg:col-span-2 bg-[#0e0e1a]/85 border border-purple-glow/15 p-6 rounded relative flex flex-col md:flex-row gap-6 items-center">
            {/* Stamp / Hologram Left Segment */}
            <div className="text-center shrink-0 w-full md:w-48 bg-[#13111e] border border-white/5 p-4 rounded flex flex-col items-center justify-center relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-glow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded" />
              
              <div className="relative cursor-pointer" onClick={() => setShowQrModal(true)}>
                <div className="absolute inset-0 bg-purple-glow/10 rounded-full animate-ping [animation-duration:3s]" />
                <QrCode className="w-24 h-24 text-gray-300 relative z-10 p-2 bg-white/5 border border-purple-glow/30 shadow-[0_0_15px_rgba(157,0,255,0.15)] rounded" />
              </div>

              <span className="text-[9px] font-mono text-gray-500 uppercase mt-3">Sello Escaneable QR</span>

              <div className="mt-3.5 flex items-center justify-center gap-1.5 px-3 py-1 rounded bg-[#39ff14]/10 border border-[#39ff14]/20 text-[#39ff14] text-[10px] font-mono leading-none">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="font-bold">
                  {activePlan.status === 'signed' ? 'Sello Validado' : 'Firma Solicitada'}
                </span>
              </div>
            </div>

            {/* Document Core & Integrity Hash Right Segment */}
            <div className="flex-1 space-y-4">
              <div>
                <span className="text-xs font-mono text-cyan-glow bg-cyan-glow/10 border border-cyan-glow/20 px-2 py-0.5 rounded leading-none uppercase tracking-wide">
                  {activePlan.grade}
                </span>
                <h2 className="text-lg font-display font-extrabold text-white mt-1.5">
                  {activePlan.title}
                </h2>
                <p className="text-xs text-gray-400 font-mono mt-0.5">
                  {activePlan.unit} • Por {activePlan.authorName}
                </p>
              </div>

              {/* Integrity Parameters */}
              <div className="bg-white/2 p-4 border border-white/5 rounded-sm space-y-2">
                <div className="text-[10px] font-mono tracking-wider text-purple-glow uppercase font-bold">
                  Parámetros de Integridad Digital
                </div>
                
                <div className="space-y-1.5 text-xs font-mono">
                  {/* Integrity Hash */}
                  <div>
                    <span className="text-gray-500 uppercase">Integrity Hash:</span>
                    <div className="flex items-center gap-2 bg-[#131322] border border-slate-800 p-2 rounded text-gray-200 break-all select-all font-mono leading-relaxed text-[11px] mt-1 relative group">
                      <span>{activePlan.signatureHash || 'PENDIENTE_FIRMA_ELECTRONICA'}</span>
                      {activePlan.signatureHash && (
                        <button
                          onClick={() => handleCopyHash(activePlan.signatureHash || '')}
                          className="text-gray-400 hover:text-cyan-glow absolute right-2 top-1.5 p-1 bg-white/2 rounded hover:bg-white/5 cursor-pointer"
                          title="Copiar Hash"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* protocol & nodes */}
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/5 text-[10px] text-gray-400">
                    <div>
                      <span className="text-gray-500 uppercase">Protocolo:</span>
                      <p className="text-white mt-0.5">ECDSA SHA-256 Curve</p>
                    </div>
                    <div>
                      <span className="text-gray-500 uppercase">Nodo Emisor:</span>
                      <p className="text-white mt-0.5">NODO-SISTEMA-VIÑA-04</p>
                    </div>
                    <div>
                      <span className="text-gray-500 uppercase">Estado Llave:</span>
                      <p className="text-[#39ff14] font-bold mt-0.5 uppercase">ACTIVA Y CONFIGURADA</p>
                    </div>
                    <div>
                      <span className="text-gray-500 uppercase">Fecha Sello:</span>
                      <p className="text-white mt-0.5 truncate">{activePlan.signatureDate || 'PENDIENTE'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Review checklist box */}
          <div className="bg-[#0e0e1a]/85 border border-[#ffee00]/15 rounded p-5 relative space-y-3">
            <div>
              <h3 className="text-sm font-display font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#ffee00]" /> Check de Estructura
              </h3>
              <p className="text-[10px] font-mono text-gray-500 uppercase">Algoritmo de alineación planar</p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between p-2 rounded bg-white/2 border border-white/5">
                <span className="text-gray-400">Objetivo Pedagógico</span>
                <span className="text-[#39ff14] font-bold uppercase text-[10px]">Listo (100%)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/2 border border-white/5">
                <span className="text-gray-400">Saber Tridimensional</span>
                <span className="text-[#39ff14] font-bold uppercase text-[10px]">Analizado</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/2 border border-white/5">
                <span className="text-gray-400">Secuencia de Tiempos</span>
                <span className="text-[#39ff14] font-bold uppercase text-[10px]">Cuadrado</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/2 border border-white/5">
                <span className="text-gray-400">Criterio Rúbrica</span>
                <span className="text-[#39ff14] font-bold uppercase text-[10px]">Completado</span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-amber-400/10 border border-amber-400/20 text-yellow-500 text-[11px] leading-relaxed">
              <strong>Info:</strong> Validado por redundancia local contra directrices del Ministerio de Educación de Chile escolar.
            </div>
          </div>

        </div>
      ) : null}

      {/* HISTORIAL DE VALIDACIONES TABLE */}
      <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-5 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <h2 className="text-md font-display font-bold text-white">Historial de Validaciones Recientes</h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase">Registros de firmas acreditadas en el bloque escolar</p>
          </div>

          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-500">
              <Search className="w-3.5 h-3.5 text-purple-glow" />
            </span>
            <input
              type="text"
              placeholder="Filtrar por título, validador, hash..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-[#131122] border border-slate-800 focus:border-purple-glow text-xs pl-8 pr-2 py-1.5 rounded font-mono text-white outline-hidden"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-[10px] uppercase tracking-wider">
                <th className="py-2.5 pr-4">Planificación / Curso</th>
                <th className="py-2.5 pr-4">Hologram Sello Digital Hash</th>
                <th className="py-2.5 pr-4">Autoridad Validadora</th>
                <th className="py-2.5 pr-4">Marca de Tiempo (UTC)</th>
                <th className="py-2.5 w-24 text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredValidations.length > 0 ? (
                filteredValidations.map((v) => (
                  <tr key={v.id} className="border-b border-white/5 hover:bg-white/1 transition-all">
                    <td className="py-3 pr-4">
                      <div className="font-bold text-white">{v.planTitle}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{v.grade}</div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1.5 text-gray-300">
                        <span className="truncate w-36 select-all font-mono leading-none">{v.hash}</span>
                        <button 
                          onClick={() => handleCopyHash(v.hash)}
                          className="p-1 hover:text-cyan-glow hover:bg-white/5 rounded cursor-pointer shrink-0"
                          title="Copiar Hash"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-gray-200">
                      {v.validatorName}
                    </td>
                    <td className="py-3 pr-4 text-gray-400 text-[11px]">
                      {v.timestamp}
                    </td>
                    <td className="py-3 text-center">
                      <span className="inline-block text-[10px] select-none font-bold bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/30 px-2 py-0.5 rounded leading-none">
                        APROBADO
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-gray-500 italic">
                    Sin registros de validación que coincidan con "{searchVal}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: FIRMAR DOCUMENTO (AUTHENTICATION SIGN FLOW) */}
      <AnimatePresence>
        {showSignModal && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50 font-mono">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0e0e1a] border border-[#ff007f] shadow-[0_0_40px_rgba(255,0,127,0.3)] max-w-md w-full p-6 rounded relative clip-cyber"
            >
              {/* Corner cyan marks */}
              <div className="absolute top-0 right-0 w-6 h-[2px] bg-cyan-glow" />
              <div className="absolute top-0 right-0 w-[2px] h-6 bg-cyan-glow" />

              <h2 className="text-md font-display font-black text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-pink-glow animate-pulse" /> 
                Autorizar Sello de Firma
              </h2>
              <p className="text-[10px] text-gray-400 mb-4 uppercase leading-relaxed">
                Vas a estampar la firma inmutable de la institución {currentUser.name}. Se registrará el blockHash de integridad académica.
              </p>

              {!isSigningLoading ? (
                <form onSubmit={handleExecuteSignature} className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase mb-1">Clave de firma / PIN Key</label>
                    <input
                      type="password"
                      required
                      value={signingPin}
                      onChange={(e) => setSigningPin(e.target.value)}
                      className="w-full bg-[#131322] border border-slate-800 focus:border-pink-glow p-2.5 rounded text-white text-center tracking-widest text-sm"
                      placeholder="• • • • • •"
                    />
                    <div className="text-[9px] text-[#00f3ff] mt-1.5 uppercase text-center">
                      Pre-filled Pin: 24729-MD5
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSignModal(false)}
                      className="flex-1 py-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-gray-300 text-xs font-bold uppercase transition-all cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded bg-gradient-to-r from-pink-glow to-purple-glow hover:brightness-110 text-white text-xs font-bold uppercase transition-all shadow-[0_0_10px_rgba(255,0,127,0.2)] cursor-pointer"
                    >
                      Firmar Ahora
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-glow animate-spin [animation-duration:5s]" />
                    <div className="absolute inset-1.5 rounded-full border-2 border-slate-800 border-t-pink-glow animate-spin" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-white tracking-widest animate-pulse leading-normal">
                      {signProgress}
                    </div>
                    <div className="text-[8px] text-[#00f3ff]">SYSTEM HANDSHAKE SECURE IP4</div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: QR CODE FULL PREVIEW MODAL */}
      <AnimatePresence>
        {showQrModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 font-mono">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0e0e1a] border border-[#00f3ff] shadow-[0_0_30px_rgba(0,243,255,0.25)] max-w-sm w-full p-6 text-center rounded relative"
            >
              <button 
                onClick={() => setShowQrModal(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-white p-1 text-sm cursor-pointer"
              >
                ✕
              </button>

              <h3 className="text-sm font-display font-extrabold text-white uppercase tracking-wider mb-1">
                Escanear Sello PLANEA
              </h3>
              <p className="text-[9px] text-[#00f3ff] mb-4 uppercase">Verificación Criptográfica Descentralizada</p>

              <div className="p-4 bg-white rounded inline-block shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <QrCode className="w-48 h-48 text-black" />
              </div>

              <div className="mt-4 text-[10px] text-gray-400 leading-normal bg-white/2 p-2.5 rounded border border-white/5 space-y-1">
                <div>
                  <strong>Document:</strong> {activePlan.title}
                </div>
                <div>
                  <strong>Hash:</strong> <span className="text-[#00f3ff] text-[9px] break-all select-all font-mono">{activePlan.signatureHash || 'PENDIENTE'}</span>
                </div>
                <div>
                  <strong>Acreditación:</strong> MINISTERIO SELLO CHILE NO.4-2026
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
