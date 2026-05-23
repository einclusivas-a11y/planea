import React, { useState } from 'react';
import { 
  Bell, 
  Mail, 
  HelpCircle, 
  Check, 
  Save, 
  RefreshCw,
  Sliders,
  Sparkles
} from 'lucide-react';
import { SystemNotificationSettings } from '../types';

interface SystemSettingsViewProps {
  initialSettings: SystemNotificationSettings;
  onShowNotification: (title: string, message: string) => void;
}

export default function SystemSettingsView({ initialSettings, onShowNotification }: SystemSettingsViewProps) {
  // Local state managers
  const [revAcad, setRevAcad] = useState(initialSettings.revisionesAcademicas);
  const [comFeed, setComFeed] = useState(initialSettings.comentariosFeedback);
  const [alertSys, setAlertSys] = useState(initialSettings.alertasSistema);
  const [frecuencia, setFrecuencia] = useState<'Inmediato' | 'Resumen Diario' | 'Semanal'>(initialSettings.frecuencia);

  const [savingState, setSavingState] = useState(false);

  const handleSaveSettings = () => {
    setSavingState(true);
    setTimeout(() => {
      setSavingState(false);
      onShowNotification('Preferencias Sincronizadas', 'Configuración de alertas actualizada en el nodo central.');
    }, 900);
  };

  return (
    <div className="space-y-12">
      {/* Title */}
      <div>
        <h1 className="text-4xl font-extrabold text-[#e0e0e6] mb-3 tracking-tighter neon-text-pink font-headline uppercase">
          Ajustes de <span className="text-secondary neon-text-cyan">Notificaciones</span>
        </h1>
        <p className="text-[#a0a0b0] max-w-2xl text-lg font-sans">
          Establezca los canales de alertas y la periodicidad del recopilador de datos automático para sus firmas de planes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left main info column (span 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Categories switches */}
          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-xl">
            <div className="px-8 py-5 border-b border-outline-dark/20 bg-white/[0.02] flex items-center justify-between font-label">
              <h3 className="text-lg font-headline font-bold text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-secondary" />
                Categorías de Notificación
              </h3>
              <span className="text-xs text-secondary font-bold">DIGEST_VERSION_2.0</span>
            </div>

            <div className="p-8 space-y-6">
              
              {/* Row 1: academic revisions */}
              <div className="flex items-center justify-between p-6 bg-black/40 border border-outline-dark/15 rounded-2xl">
                <div className="flex-1 pr-6">
                  <p className="text-sm font-bold text-[#e0e0e6] mb-1 font-headline">Revisiones Académicas</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Alertas cuando se le asigna un plan para revisión institucional o control de contenidos.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={revAcad}
                    onChange={(e) => setRevAcad(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-[#2d2d44] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary peer-checked:shadow-[0_0_12px_rgba(0,242,255,0.5)]"></div>
                </label>
              </div>

              {/* Row 2: comments and feedback */}
              <div className="flex items-center justify-between p-6 bg-black/40 border border-outline-dark/15 rounded-2xl">
                <div className="flex-1 pr-6">
                  <p className="text-sm font-bold text-[#e0e0e6] mb-1 font-headline">Comentarios y Feedback</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Notificación instantánea cuando un docente comenta el estado de carga o emite observaciones.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={comFeed}
                    onChange={(e) => setComFeed(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-[#2d2d44] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary peer-checked:shadow-[0_0_12px_rgba(0,242,255,0.5)]"></div>
                </label>
              </div>

              {/* Row 3: system and latency notifications */}
              <div className="flex items-center justify-between p-6 bg-black/40 border border-outline-dark/15 rounded-2xl">
                <div className="flex-1 pr-6">
                  <p className="text-sm font-bold text-[#e0e0e6] mb-1 font-headline">Alertas de Sistema</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Actualización crítica de latencias en el gateway integrador y estado de red de datos.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={alertSys}
                    onChange={(e) => setAlertSys(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-[#2d2d44] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary peer-checked:shadow-[0_0_12px_rgba(0,242,255,0.5)]"></div>
                </label>
              </div>

            </div>
          </div>

          {/* Section 2: Frequency selector */}
          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-xl">
            <div className="px-8 py-5 border-b border-outline-dark/20 bg-white/[0.02] flex items-center justify-between font-label">
              <h3 className="text-lg font-headline font-bold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Frecuencia del Resumen de Correo
              </h3>
              <span className="text-xs text-primary font-bold">SMTP_SECURE: ENCRYPTED</span>
            </div>

            <div className="p-8">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-label">
                
                {/* Option 1: instant */}
                <div 
                  onClick={() => setFrecuencia('Inmediato')}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                    frecuencia === 'Inmediato'
                      ? 'bg-secondary/10 border-secondary shadow-[inset_0_0_10px_rgba(0,243,255,0.1)]'
                      : 'bg-black/30 border-outline-dark/30 hover:border-outline-dark'
                  }`}
                >
                  <p className="text-sm font-bold text-white mb-2 uppercase font-headline">Inmediato</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Reciba notificaciones de inmediato ante cambio imprevisto de estado.</p>
                </div>

                {/* Option 2: daily */}
                <div 
                  onClick={() => setFrecuencia('Resumen Diario')}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                    frecuencia === 'Resumen Diario'
                      ? 'bg-secondary/10 border-secondary shadow-[inset_0_0_10px_rgba(0,243,255,0.1)]'
                      : 'bg-black/30 border-outline-dark/30 hover:border-outline-dark'
                  }`}
                >
                  <p className="text-sm font-bold text-white mb-2 uppercase font-headline">Diario</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Compilación de eventos académicos consolidado cada tarde de forma organizada.</p>
                </div>

                {/* Option 3: weekly */}
                <div 
                  onClick={() => setFrecuencia('Semanal')}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                    frecuencia === 'Semanal'
                      ? 'bg-secondary/10 border-secondary shadow-[inset_0_0_10px_rgba(0,243,255,0.1)]'
                      : 'bg-black/30 border-outline-dark/30 hover:border-outline-dark'
                  }`}
                >
                  <p className="text-sm font-bold text-white mb-2 uppercase font-headline">Semanal</p>
                  <p className="text-xs text-[#a0a0b0] font-sans">Análisis retrospectivo institucional de latencia enviado cada viernes.</p>
                </div>

              </div>

            </div>
          </div>

          {/* Action Save Bar */}
          <div className="flex justify-end gap-6 font-label">
            <button 
              onClick={handleSaveSettings}
              disabled={savingState}
              className="px-10 py-4 bg-primary text-white font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(255,45,120,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 duration-300 uppercase tracking-widest"
            >
              <Save className="w-4 h-4" />
              {savingState ? 'SINCRONIZANDO...' : 'GUARDAR PREFERENCIAS'}
            </button>
          </div>

        </div>

        {/* Right side helper cards column (span 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="p-6 bg-[#161621] rounded-2xl border border-outline-dark/30 relative overflow-hidden">
            <div className="absolute right-4 bottom-4 text-[#a0a0b8]/5"><Sliders className="w-24 h-24" /></div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-3 font-label">Ayuda del Sistema</h4>
            <p className="text-xs text-[#a0a0b0] leading-relaxed mb-4">
              Cada notificación enviada por PLANEA contiene un ID cifrado SHA256 único, garantizando la privacidad de las métricas.
            </p>
            <div className="flex items-center gap-2 text-xs text-secondary font-bold font-label">
              <HelpCircle className="w-4 h-4 text-secondary" />
              <span>Ver Guía de Alertas</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#ff2d78]/10 to-[#00f3ff]/10 p-6 rounded-2xl border border-primary/20 relative overflow-hidden">
            <div className="absolute top-2 right-2 text-primary animate-pulse"><Sparkles className="w-4 h-4" /></div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-2 font-label">Optimizador PLANEA</h4>
            <p className="text-xs text-[#a0a0b0] leading-relaxed mb-4">
              La activación del canal "Alertas de Sistema" disminuye el tiempo de respuesta del equipo de soporte institucional en un 42%.
            </p>
            <div className="flex items-center gap-2 text-xs text-primary font-bold font-label">
              <Check className="w-4 h-4 text-primary" />
              <span>Protocolo Activo</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
