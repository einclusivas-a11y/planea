import React, { useState } from 'react';
import { 
  Bell, Mail, Monitor, Volume2, Save, Sparkles, Shield, User, HeartHandshake, CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NotificationSetting } from '../types';

interface SettingsProps {
  notifications: NotificationSetting[];
  onToggleNotification: (id: string) => void;
  onTriggerToast: (title: string, desc: string, type: 'success' | 'warning' | 'info') => void;
}

export const Settings: React.FC<SettingsProps> = ({ notifications, onToggleNotification, onTriggerToast }) => {
  const [activeTab, setActiveTab] = useState<'notifications' | 'general' | 'security'>('notifications');
  const [frequency, setFrequency] = useState<'realtime' | 'daily' | 'weekly'>('realtime');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveChanges = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onTriggerToast("Configuración Guardada", "Los canales y frecuencias de notificación académica se actualizaron con éxito.", "success");
    }, 1000);
  };

  const getSubcategoryNotifications = (cat: 'reviews' | 'signatures' | 'migrations' | 'general') => {
    return notifications.filter(n => n.category === cat);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
      id="settings-view"
    >
      {/* Upper header */}
      <div className="border-b border-slate-100 pb-5" id="settings-header">
        <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight" id="settings-title">Ajustes del Sistema</h1>
        <p className="text-sm text-slate-500 mt-1">Configura las alertas de auditoría institucional, firma digital de actas académicas y frecuencias de correo.</p>
      </div>

      {/* Settings Navigation Tabs representing Image 1 */}
      <div className="flex border-b border-slate-100 gap-1 text-xs" id="settings-tabs">
        <button 
          onClick={() => setActiveTab('notifications')}
          className={`px-4 py-2.5 font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'notifications' 
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/25' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="btn-tab-notif"
        >
          <Bell className="h-4 w-4" />
          Alertas y Notificaciones
        </button>

        <button 
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2.5 font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'general' 
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/25' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="h-4 w-4" />
          Perfil General
        </button>

        <button 
          onClick={() => setActiveTab('security')}
          className={`px-4 py-2.5 font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'security' 
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/25' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Shield className="h-4 w-4" />
          Seguridad y Llaves
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* ACTIVE TAB: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <motion.div 
            key="tab-notif"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="settings-notif-grid">
              
              {/* Left Column: Email Event Toggles & Platform Alerts */}
              <div className="lg:col-span-2 space-y-6" id="settings-toggles-left">
                {/* 1. Email alerts card */}
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4" id="email-notif-box">
                  <div className="flex items-center gap-2.5 border-b border-slate-50 pb-3.5">
                    <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">Notificaciones por Correo Electrónico</h3>
                      <p className="text-[10px] text-slate-400 font-medium">Eventos académicos puntuales que gatillarán correos de alerta.</p>
                    </div>
                  </div>

                  {/* Toggle list */}
                  <div className="divide-y divide-slate-100 text-xs">
                    {/* Reviews */}
                    {getSubcategoryNotifications('reviews').map((n) => (
                      <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800">{n.title}</p>
                          <p className="text-[10px] text-slate-400 leading-normal">{n.description}</p>
                        </div>
                        <button 
                          onClick={() => onToggleNotification(n.id)}
                          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            n.enabled ? 'bg-indigo-600' : 'bg-slate-200'
                          }`}
                          id={`toggle-${n.id}`}
                        >
                          <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            n.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}

                    {/* Signatures */}
                    {getSubcategoryNotifications('signatures').map((n) => (
                      <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800">{n.title}</p>
                          <p className="text-[10px] text-slate-400 leading-normal">{n.description}</p>
                        </div>
                        <button 
                          onClick={() => onToggleNotification(n.id)}
                          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            n.enabled ? 'bg-indigo-600' : 'bg-slate-200'
                          }`}
                          id={`toggle-${n.id}`}
                        >
                          <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            n.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}

                    {/* Migrations */}
                    {getSubcategoryNotifications('migrations').map((n) => (
                      <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800">{n.title}</p>
                          <p className="text-[10px] text-slate-400 leading-normal">{n.description}</p>
                        </div>
                        <button 
                          onClick={() => onToggleNotification(n.id)}
                          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            n.enabled ? 'bg-indigo-600' : 'bg-slate-200'
                          }`}
                          id={`toggle-${n.id}`}
                        >
                          <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            n.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Platform visual visual / feedback indicators card */}
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4" id="platform-feedback-box">
                  <div className="flex items-center gap-2.5 border-b border-slate-50 pb-3.5">
                    <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Monitor className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">Alertas en la Plataforma</h3>
                      <p className="text-[10px] text-slate-400 font-medium">Burbujas, alertas emergentes de auditoría y efectos de sonido interactivos.</p>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100 text-xs text-slate-600">
                    {getSubcategoryNotifications('general').map((n) => (
                      <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="space-y-0.5 flex-1">
                          <div className="flex items-center gap-1.5">
                            {n.id === 'not-5' ? <Volume2 className="h-3.5 w-3.5 text-slate-400" /> : <Monitor className="h-3.5 w-3.5 text-slate-400" />}
                            <p className="font-bold text-slate-800">{n.title}</p>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal">{n.description}</p>
                        </div>
                        <button 
                          onClick={() => onToggleNotification(n.id)}
                          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            n.enabled ? 'bg-indigo-600' : 'bg-slate-200'
                          }`}
                          id={`toggle-${n.id}`}
                        >
                          <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            n.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Notification Frequency Options */}
              <div className="space-y-4" id="settings-frequency-right">
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-start" id="frequency-combo">
                  <div className="flex items-center gap-2.5 border-b border-slate-50 pb-3" id="freq-header">
                    <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Bell className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm">Frecuencia de Notificación</h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">Sincroniza y dosifica la carga de alerta de actas directivas en tu buzón.</p>

                  {/* Radio buttons list representing Image 1 */}
                  <div className="space-y-2.5 text-xs">
                    {/* Instantly frequency */}
                    <div 
                      onClick={() => setFrequency('realtime')}
                      className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex gap-3 text-left relative overflow-hidden ${
                        frequency === 'realtime' 
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-sm shadow-indigo-500/5' 
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                      id="opt-freq-realtime"
                    >
                      <div className="p-1 bg-white border border-slate-200 rounded-full h-5 w-5 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                        {frequency === 'realtime' && <div className="h-2 w-2 bg-indigo-600 rounded-full" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">En tiempo real</h4>
                        <p className="text-[10px] text-slate-500 mt-1 leading-snug">Recibe correos inmediatamente después de cada firma, aprobación u observación académica.</p>
                      </div>
                    </div>

                    {/* Daily frequency */}
                    <div 
                      onClick={() => setFrequency('daily')}
                      className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex gap-3 text-left relative overflow-hidden ${
                        frequency === 'daily' 
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-sm shadow-indigo-500/5' 
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                      id="opt-freq-daily"
                    >
                      <div className="p-1 bg-white border border-slate-200 rounded-full h-5 w-5 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                        {frequency === 'daily' && <div className="h-2 w-2 bg-indigo-600 rounded-full" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">Resumen Diario</h4>
                        <p className="text-[10px] text-slate-500 mt-1 leading-snug">Recibe un único correo consolidado a las 18:00 hrs con el detalle de las planificaciones del día.</p>
                      </div>
                    </div>

                    {/* Weekly frequency */}
                    <div 
                      onClick={() => setFrequency('weekly')}
                      className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex gap-3 text-left relative overflow-hidden ${
                        frequency === 'weekly' 
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-sm shadow-indigo-500/5' 
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                      id="opt-freq-weekly"
                    >
                      <div className="p-1 bg-white border border-slate-200 rounded-full h-5 w-5 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                        {frequency === 'weekly' && <div className="h-2 w-2 bg-indigo-600 rounded-full" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">Resumen Semanal</h4>
                        <p className="text-[10px] text-slate-500 mt-1 leading-snug">Se envía recopilaciones de firmas pendientes únicamente los viernes, optimizando tu bandeja de entrada.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Form Actions Save Button */}
            <div className="pt-4 border-t border-slate-100 flex justify-end" id="settings-actions">
              <button 
                onClick={handleSaveChanges}
                disabled={isSaving}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-indigo-500/10 hover:-translate-y-0.5 transition-all cursor-pointer"
                id="btn-settings-save"
              >
                <Save className="h-4 w-4" />
                {isSaving ? 'Guardando...' : 'Guardar Cambios de Ajuste'}
              </button>
            </div>
          </motion.div>
        )}

        {/* ACTIVE TAB: PROFILE GENERAL */}
        {activeTab === 'general' && (
          <motion.div 
            key="tab-gen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4 max-w-lg mx-auto text-xs text-slate-600 text-center"
          >
            <div className="relative inline-flex mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" 
                alt="user avatar" 
                className="h-16 w-16 rounded-2xl object-cover border-4 border-slate-100 shadow-md"
                referrerPolicy="no-referrer"
              />
              <span className="p-1 bg-emerald-500 rounded-full h-3.5 w-3.5 border-2 border-white absolute bottom-0 right-0 animate-pulse" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 text-sm">Dr. Alejandro Ruiz Valenzuela</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Coordinador de Facultad de Ciencias</p>
            </div>

            <div className="space-y-4 text-left pt-3.5 border-t border-slate-50">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Oficina de Coordinación</span>
                  <p className="font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-100">Lab C-302, Pabellón de Ciencias Básicas</p>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Correo Institucional</span>
                  <p className="font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-100">a.ruiz.v@planea.edu</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ACTIVE TAB: SECURITY AND TOKENS */}
        {activeTab === 'security' && (
          <motion.div 
            key="tab-sec"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-600 max-w-lg mx-auto space-y-4"
          >
            <div className="flex gap-3 text-left">
              <Shield className="h-6 w-6 text-indigo-600 shrink-0" />
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Cifrado AES de Llave Privada</h3>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                  Tu llave privada de firma se almacena bajo cifrado simétrico en el motor LocalStorage de tu navegador. Debes introducir tu contraseña maestra para autorizar operaciones criptográficas.
                </p>
              </div>
            </div>

            <div className="p-3 bg-indigo-50/40 rounded-xl flex gap-2 border border-indigo-100 text-[10px] text-indigo-700 leading-relaxed">
              <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
              <span><strong>Estado de Auditoría:</strong> Su firma está auditada por las políticas del Consejo de Planificación de Pregrado de PLANEA.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
