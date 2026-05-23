import React, { useState } from 'react';
import { 
  ShieldCheck, Award, Calendar, Fingerprint, RefreshCw, Download, 
  Trash2, Copy, CheckCircle2, AlertCircle, FileLock, Layers, Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SystemUser, SignatureHistory } from '../types';

interface SignatureProps {
  user: SystemUser;
  history: SignatureHistory[];
  onTriggerToast: (title: string, desc: string, type: 'success' | 'warning' | 'info') => void;
  onSignRevoke: () => void;
}

export const Signature: React.FC<SignatureProps> = ({ user, history, onTriggerToast, onSignRevoke }) => {
  const [copied, setCopied] = useState(false);
  const [isRenewing, setIsRenewing] = useState(false);
  const [isRevoked, setIsRevoked] = useState(false);

  const handleCopyHash = () => {
    navigator.clipboard.writeText(user.signatureCertId);
    setCopied(true);
    onTriggerToast("Copiado al portapapeles", "Huella dactilar criptográfica copiada con éxito.", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRenewCert = () => {
    setIsRenewing(true);
    setTimeout(() => {
      setIsRenewing(false);
      onTriggerToast("Firma Digital Renovada", "Tu certificado de firma digital se ha sincronizado correctamente con la entidad certificadora central.", "success");
    }, 1500);
  };

  const handleRevoke = () => {
    if (window.confirm("¿Estás seguro de que deseas revocar tu firma digital? Esto invalidará tu clave para futuras operaciones hasta que registres un nuevo par de llaves.")) {
      setIsRevoked(true);
      onSignRevoke();
      onTriggerToast("Firma Digital Revocada", "El certificado ha sido revocado. Debes generar un nuevo par de llaves antes de poder volver a firmar.", "warning");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
      id="signature-view"
    >
      {/* View Header */}
      <div className="border-b border-slate-100 pb-5" id="signature-header">
        <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight" id="signature-title">Gestión de Firma Digital</h1>
        <p className="text-sm text-slate-500 mt-1">Administra tu credencial criptográfica institucional para la aprobación oficial de planificaciones académicas.</p>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="signature-grid">
        {/* Left column (Certificate & Verification History) */}
        <div className="lg:col-span-2 space-y-6" id="signature-left-panel">
          {/* Active Certificate detail */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 space-y-5" id="cert-panel">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${isRevoked ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-600'}`}>
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Certificado de Firma Activo</h3>
                  <p className="text-xs text-slate-400 font-medium">Validado formalmente bajo directrices académicas</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider self-start sm:self-center border ${
                isRevoked 
                  ? 'bg-red-50 text-red-700 border-red-200' 
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}>
                {isRevoked ? 'Revocado / Inactivo' : 'Vigente / Validado'}
              </span>
            </div>

            {/* Cert Details Card */}
            <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Propietario / Docente</span>
                <p className="font-bold text-slate-800 text-sm">{user.name}</p>
                <p className="text-[10px] text-slate-500 font-medium">{user.role} — {user.department}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Entidad Emisora</span>
                <p className="font-bold text-slate-800">PLANEA Central de Autoridad Registral (CAR)</p>
                <p className="text-[10px] text-slate-500 font-medium">Servicio institucional homologado por el Minedu</p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Huella Criptográfica SHA-256</span>
                  <button 
                    onClick={handleCopyHash}
                    className="flex items-center gap-1 text-[10px] text-indigo-600 font-bold hover:text-indigo-800 transition-colors cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? '¡Copiado!' : 'Copiar Hash'}
                  </button>
                </div>
                <p className="font-mono text-[10px] text-slate-500 bg-white border border-slate-200 p-2.5 rounded-lg select-all break-all leading-relaxed">
                  {isRevoked ? 'N/A' : user.signatureCertId}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 sm:col-span-2">
                <Calendar className="h-3.5 w-3.5" />
                Válido hasta: <strong className="text-slate-600">24 de Noviembre de 2026</strong>
              </div>
            </div>

            {/* Verification Status Stepper */}
            <div className="space-y-3" id="signature-stepper">
              <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider">Flujo de Emisión del Certificado</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${isRevoked ? 'bg-slate-50 border-slate-200' : 'bg-emerald-50/40 border-emerald-100'}`}>
                  <CheckCircle2 className={`h-4.5 w-4.5 ${isRevoked ? 'text-slate-400' : 'text-emerald-500'}`} />
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-slate-700 leading-tight">Generación de Llaves</p>
                    <p className="text-[9px] text-slate-400 font-medium">Claves pública/privada creadas</p>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${isRevoked ? 'bg-slate-50 border-slate-200' : 'bg-emerald-50/40 border-emerald-100'}`}>
                  <CheckCircle2 className={`h-4.5 w-4.5 ${isRevoked ? 'text-slate-400' : 'text-emerald-500'}`} />
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-slate-700 leading-tight">Validación Identidad</p>
                    <p className="text-[9px] text-slate-400 font-medium">Identificación biométrica OK</p>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${isRevoked ? 'bg-red-50/40 border-red-100' : 'bg-emerald-50/40 border-emerald-100'}`}>
                  {isRevoked ? (
                    <AlertCircle className="h-4.5 w-4.5 text-red-500" />
                  ) : (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                  )}
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-slate-700 leading-tight">Estado de Validación</p>
                    <p className="text-[9px] text-slate-400 font-medium">{isRevoked ? 'Certificado Revocado' : 'Estampado de Firma Activo'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cert actions */}
            <div className="flex flex-wrap items-center gap-3 pt-3.5 border-t border-slate-100" id="cert-actions">
              <button 
                disabled={isRenewing || isRevoked}
                onClick={handleRenewCert}
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-indigo-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <RefreshCw className={`h-4 w-4 ${isRenewing ? 'animate-spin' : ''}`} />
                {isRenewing ? 'Sincronizando...' : 'Renovar Certificado'}
              </button>
              <button 
                disabled={isRevoked}
                className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Descargar Clave Pública
              </button>
              <button 
                disabled={isRevoked}
                onClick={handleRevoke}
                className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs px-4 py-2.5 rounded-xl transition-all ml-auto disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                id="btn-revoke-signature"
              >
                <Trash2 className="h-4 w-4" />
                Revocar Firma
              </button>
            </div>
          </div>

          {/* Validation History Table */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5" id="history-panel">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-500" />
              Historial de Validaciones Recientes
            </h3>
            <div className="overflow-x-auto" id="signature-hist-tbl">
              <table className="w-full text-left font-sans text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="pb-3 pl-2">Planificación</th>
                    <th className="pb-3">Fecha y Hora</th>
                    <th className="pb-3">Tipo de Acción</th>
                    <th className="pb-3">Código Hash</th>
                    <th className="pb-3 text-right pr-2">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {history.map((hist) => (
                    <tr key={hist.id} className="hover:bg-slate-50/50 transition-colors" id={`hist-row-${hist.id}`}>
                      <td className="py-3.5 pl-2 font-bold text-slate-800">{hist.planTitle}</td>
                      <td className="py-3.5 text-slate-500 font-medium">{hist.dateTime}</td>
                      <td className="py-3.5 text-slate-600 font-semibold">{hist.actionType}</td>
                      <td className="py-3.5 font-mono text-[10px] text-slate-400 select-all">{hist.hashCode}</td>
                      <td className="py-3.5 text-right pr-2">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                          hist.status === 'Success' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}>
                          {hist.status === 'Success' ? 'Éxito' : 'Rechazado'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right column (How it works side Block) */}
        <div className="space-y-5" id="signature-right-panel">
          {/* How does it work info card */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white border border-transparent rounded-2xl shadow-xl p-5 relative overflow-hidden" id="info-card-firma">
            {/* Background elements */}
            <div className="absolute top-0 right-0 h-32 w-32 bg-indigo-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 h-24 w-24 bg-violet-600/10 rounded-full blur-xl" />

            <div className="flex items-center gap-2 text-indigo-300">
              <FileLock className="h-5 w-5" />
              <h4 className="font-bold text-xs uppercase tracking-wider">¿Cómo funciona?</h4>
            </div>

            <h3 className="font-bold text-base mt-2.5 text-indigo-50/95 leading-snug">
              Firmado Digital PLANEA
            </h3>
            <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
              El proceso garantiza el no repudio, autenticidad e integridad inalterable de cada propuesta académica.
            </p>

            {/* Stepper list */}
            <div className="mt-6 space-y-4 text-xs" id="how-steps">
              <div className="flex gap-3">
                <div className="p-1 px-2.5 h-6 bg-indigo-500/20 border border-indigo-500/30 font-bold text-[10px] text-indigo-300 rounded-lg shrink-0">
                  1
                </div>
                <div>
                  <h5 className="font-bold text-indigo-100">Cifrado de Llaves</h5>
                  <p className="text-[11px] text-indigo-200/80 mt-0.5 leading-relaxed">Tu contraseña desencripta de forma puramente local la llave privada en tu navegador. Ni la clave ni la llave se envían crudas a red.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-1 px-2.5 h-6 bg-indigo-500/20 border border-indigo-500/30 font-bold text-[10px] text-indigo-300 rounded-lg shrink-0">
                  2
                </div>
                <div>
                  <h5 className="font-bold text-indigo-100">Estampado Cronológico</h5>
                  <p className="text-[11px] text-indigo-200/80 mt-0.5 leading-relaxed">El servidor asigna un sello de tiempo oficial sincronizado que verifica la fecha exacta en las actas de forma inapelable.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-1 px-2.5 h-6 bg-indigo-500/20 border border-indigo-500/30 font-bold text-[10px] text-indigo-300 rounded-lg shrink-0">
                  3
                </div>
                <div>
                  <h5 className="font-bold text-indigo-100">Inmutabilidad</h5>
                  <p className="text-[11px] text-indigo-200/80 mt-0.5 leading-relaxed">Se computa el SHA-256 de la planificación física. Si se cambia un solo carácter posterior, la firma se reporta rota.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-indigo-800 bg-indigo-950/40 p-3 rounded-xl flex gap-2" id="safety-compliance">
              <Info className="h-4 w-4 text-indigo-300 shrink-0 mt-0.5" />
              <p className="text-[10px] text-indigo-200 leading-snug">
                <strong>Valor Legal Homologado:</strong> La firma digital institucional cuenta con plena validez regulatoria dentro del marco de resoluciones de consejos facultativos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
