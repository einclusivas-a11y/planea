import React, { useState } from 'react';
import { 
  Activity, 
  BookOpen, 
  Compass, 
  History, 
  User, 
  Bell, 
  Settings, 
  Menu, 
  X, 
  Sparkles, 
  AlertTriangle,
  Volume2,
  Check,
  Send,
  HelpCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types and mock database imports
import { 
  ActivityLog, 
  AuditEntry, 
  DepartmentStats, 
  UserProfile, 
  SystemNotificationSettings 
} from './types';
import { 
  INITIAL_ACTIVITY_LOGS, 
  INITIAL_AUDIT_ENTRIES, 
  INITIAL_DEPT_STATS, 
  DEFAULT_PROFILE, 
  DEFAULT_NOTIFICATIONS 
} from './initialData';

// Component views imports
import DashboardView from './components/DashboardView';
import MetricsView from './components/MetricsView';
import AuditLogView from './components/AuditLogView';
import ProfileView from './components/ProfileView';
import SystemSettingsView from './components/SystemSettingsView';

export default function App() {
  // Navigation active tab State (Defaults to 'Dashboard')
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core Data persistent simulators
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [deptStats, setDeptStats] = useState<DepartmentStats[]>(INITIAL_DEPT_STATS);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [notifications, setNotifications] = useState<SystemNotificationSettings>(DEFAULT_NOTIFICATIONS);

  // Interventions Global Report modal simulator
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [customReportText, setCustomReportText] = useState('Se solicita a todo el equipo regularizar la entrega de hashes académicos correspondientes al ciclo corriente.');
  const [selectedReportDept, setSelectedReportDept] = useState('Artes y Cultura');

  // Interactive Toast Notifications State
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  // Audio simulation mute/unmute
  const [muted, setMuted] = useState(false);

  // Helper function to mount toast alerts
  const triggerToast = (title: string, message: string) => {
    setToast({ title, message });
    // Audio synthesis trick for modern cyber feel
    if (!muted) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime); 
        osc.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.15);
        gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.22);
      } catch (e) {
        // Suppress audio contexts block errors gracefully
      }
    }
    // Auto clear toast after 4s
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Submits global administrative warning
  const handleSubmitReportAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customReportText) {
      alert('Favor introducir una descripción válida.');
      return;
    }
    
    // Add new activity log
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      user: {
        name: profile.name,
        avatarInitials: profile.name.split(' ').map(n => n[0]).filter((_, i) => i < 2).join(''),
        avatarColor: 'primary'
      },
      celula: `Alerta: ${selectedReportDept}`,
      timestamp: 'Justo ahora',
      status: 'Observed'
    };

    setActivityLogs([newLog, ...activityLogs]);
    setReportModalOpen(false);
    triggerToast('Notificación Emitida', `Alerta enviada correctamente a tódos los nodos de ${selectedReportDept}.`);
  };

  // Navigates and auto scrolls to top
  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // List of tabs configuration
  const tabsList = [
    { name: 'Dashboard', label: 'Portal Académico', icon: Compass },
    { name: 'Métricas', label: 'Métricas Comparativas', icon: BookOpen },
    { name: 'Audit Log', label: 'Historial de Escalamientos', icon: History },
    { name: 'Perfil', label: 'Configuración de Perfil', icon: User },
    { name: 'Notificaciones', label: 'Ajustes de Notificaciones', icon: Bell }
  ];

  return (
    <div className="min-h-screen bg-background-dark text-white font-sans cyber-grid selection:bg-primary selection:text-white relative pb-16">
      
      {/* Visual cyber scanline element */}
      <div className="scanline" />

      {/* Main Container Layer */}
      <div className="flex flex-col lg:flex-row min-h-screen">

        {/* ========== LEFT NAVIGATION SIDEBAR BAR (Desktop) ========== */}
        <aside className="hidden lg:flex flex-col w-80 bg-[#07070d] border-r border-[#ff2d78]/15 select-none relative z-20 shrink-0">
          
          {/* Neon branded upper section */}
          <div className="px-8 py-10 border-b border-[#ff2d78]/10 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#ff2d78]/5 to-transparent">
            <div className="absolute top-2 right-2 flex items-center gap-2">
              <button 
                onClick={() => setMuted(!muted)}
                className="text-white/20 hover:text-white transition-colors"
                title={muted ? "Activar efectos de sonido" : "Silenciar efectos de sonido"}
              >
                <Volume2 className={`w-4 h-4 ${muted ? 'opacity-30' : 'text-secondary animate-pulse'}`} />
              </button>
            </div>

            <div className="relative mb-3 flex items-center justify-center">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary to-secondary opacity-30 blur-md"></div>
              <Activity className="w-10 h-10 text-primary relative animate-spin" style={{ animationDuration: '24s' }} />
            </div>

            <h1 className="text-2xl font-black tracking-[0.2em] font-headline text-white mt-2">
              PLANEA<span className="text-secondary">_SYS</span>
            </h1>
            <p className="text-[9px] font-bold text-secondary font-label tracking-[0.3em] uppercase mt-1">
              Gateway Académico
            </p>
          </div>

          {/* Nav List links */}
          <nav className="flex-1 py-8 px-4 space-y-2 font-label">
            {tabsList.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  onClick={() => handleTabChange(tab.name)}
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 relative group text-left ${
                    isSelected
                      ? 'bg-[#181827] text-white border border-primary/30 shadow-[0_0_15px_rgba(255,45,120,0.15)] font-bold'
                      : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Glowing left strip indicator */}
                  {isSelected && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary shadow-[0_0_8px_#ff2d78]" />
                  )}
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-primary' : 'text-[#94a3b8] group-hover:text-white'}`} />
                  <span className="text-xs uppercase tracking-wider">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Account / Profile bottom widget */}
          <div className="p-6 border-t border-outline-dark/30 bg-[#0a0a14]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  alt={profile.name} 
                  className="w-10 h-10 rounded-lg object-cover border border-secondary" 
                  src={profile.imgUrl} 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#0d0d18] animate-ping" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-none tracking-wide">{profile.name.split(' ').slice(0, 2).join(' ')}</p>
                <p className="text-[10px] text-secondary font-mono tracking-wider uppercase mt-1 leading-none">{profile.cargo}</p>
              </div>
            </div>
          </div>

        </aside>

        {/* ========== MOBILE HEADER BAR ========== */}
        <header className="lg:hidden bg-[#07070d] border-b border-[#ff2d78]/15 px-6 py-4 flex items-center justify-between sticky top-0 z-30 select-none">
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-primary" />
            <span className="font-headline font-black tracking-widest text-[#e0e0e6] text-sm">PLANEA_SYS</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMuted(!muted)}
              className="text-white/40 hover:text-white focus:outline-none"
            >
              <Volume2 className="w-4 h-4 text-secondary" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#e2e2e9] hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>

        {/* ========== MOBILE MENU DRAWER ========== */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden bg-[#0a0a15] border-b border-[#ff2d78]/15 fixed top-[57px] left-0 right-0 z-20 overflow-hidden text-center py-6 shadow-2xl font-label flex flex-col gap-2"
            >
              {tabsList.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.name;
                return (
                  <button
                    key={tab.name}
                    onClick={() => handleTabChange(tab.name)}
                    className={`w-full flex items-center justify-center gap-3 py-3 text-xs uppercase tracking-widest transition-all ${
                      isSelected 
                        ? 'text-primary font-bold bg-[#14141e]' 
                        : 'text-[#94a3b8] hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========== MAIN INNER WRAPPER & SUB-VIEW CONTAINERS ========== */}
        <main className="flex-1 p-6 md:p-12 relative z-10 max-w-7xl mx-auto w-full">
          
          {/* Subheading dynamic system status bar */}
          <div className="flex items-center justify-between text-[10px] text-[#94a3b8] font-mono border-b border-outline-dark/20 pb-4 mb-10 flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]"></span>
              <span>SECURE_CONNECTION: PORT_3000 // AES-256</span>
            </div>
            <div className="flex items-center gap-3">
              <span>LATENCY: 12ms</span>
              <span>HASH_RATE: 412 h/s</span>
            </div>
          </div>

          {/* Active view renderer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'Dashboard' && (
                <DashboardView 
                  activityLogs={activityLogs} 
                  onNavigateToView={handleTabChange}
                  onOpenReportModal={() => setReportModalOpen(true)}
                />
              )}

              {activeTab === 'Métricas' && (
                <MetricsView 
                  initialDeptStats={deptStats}
                  onOpenReportModal={() => setReportModalOpen(true)}
                />
              )}

              {activeTab === 'Audit Log' && (
                <AuditLogView 
                  auditEntries={INITIAL_AUDIT_ENTRIES}
                />
              )}

              {activeTab === 'Perfil' && (
                <ProfileView 
                  profile={profile}
                  onChangeProfile={setProfile}
                  onShowNotification={triggerToast}
                />
              )}

              {activeTab === 'Notificaciones' && (
                <SystemSettingsView 
                  initialSettings={notifications}
                  onShowNotification={triggerToast}
                />
              )}
            </motion.div>
          </AnimatePresence>

        </main>

      </div>

      {/* ========== GLOBAL MODAL: INTERVENTIONS WARNING SYSTEM ========== */}
      <AnimatePresence>
        {reportModalOpen && (
          <div className="fixed inset-0 bg-background-dark/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface-dark border-2 border-primary p-8 rounded-2xl max-w-lg w-full shadow-[0_0_35px_rgba(255,45,120,0.3)] relative neon-border-glow font-sans"
            >
              <div className="absolute -top-3 left-6 px-3 bg-primary text-white text-[9px] font-black uppercase tracking-[0.2em] rounded">
                Sistemas de Contingencia
              </div>

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-headline font-black text-white uppercase tracking-tight">
                    EMISIÓN DE ALERTA GLOBAL
                  </h3>
                  <p className="text-xs text-[#a0a0b0] mt-1 pr-6">
                    Advertencia centralizada con publicación forzada de hash secundario en el stream público del portal.
                  </p>
                </div>
                <button 
                  onClick={() => setReportModalOpen(false)}
                  className="p-1 text-white/50 hover:text-white border border-[#ff2d78]/30 hover:border-primary rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReportAlert} className="space-y-6">
                
                <div className="flex flex-col gap-2 font-label">
                  <label className="text-[10px] font-bold text-[#a0a0b0] uppercase tracking-wider">Departamento Objetivo</label>
                  <select 
                    value={selectedReportDept}
                    onChange={(e) => setSelectedReportDept(e.target.value)}
                    className="bg-black/50 border border-outline-dark/40 rounded-xl p-3.5 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
                  >
                    <option value="Artes y Cultura">Artes y Cultura</option>
                    <option value="Ciencias Exactas">Ciencias Exactas</option>
                    <option value="Humanidades">Humanidades</option>
                    <option value="Idiomas">Idiomas</option>
                    <option value="Física">Física</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2 font-label">
                  <label className="text-[10px] font-bold text-[#a0a0b0] uppercase tracking-wider">Descripción del Retraso / Requerimiento</label>
                  <textarea 
                    value={customReportText}
                    onChange={(e) => setCustomReportText(e.target.value)}
                    rows={4}
                    className="bg-black/50 border border-outline-dark/40 rounded-xl p-4 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none placeholder:text-[#a0a0b0]/30 font-mono"
                  />
                </div>

                <div className="flex justify-end gap-4 pt-2 font-label">
                  <button 
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-6 py-2.5 text-[#a0a0b0] hover:text-white font-bold text-xs uppercase tracking-widest rounded"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(255,45,120,0.5)] transition-all flex items-center gap-2 duration-300"
                  >
                    <Send className="w-3.5 h-3.5" />
                    ENVIAR ALERTA GLOBAL
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========== GLOBAL TOAST NOTIFICATION CORNER ========== */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, x: 50, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-background-dark border-2 border-secondary p-5 rounded-xl shadow-[0_0_25px_rgba(0,f3,ff,0.35)] flex items-start gap-4 neon-border-glow-cyan font-sans"
          >
            <div className="p-2 bg-secondary/15 rounded text-secondary animate-pulse">
              <Check className="w-5 h-5 text-secondary" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-headline font-bold text-white mb-0.5">{toast.title}</h4>
              <p className="text-xs text-[#a0a0b0] leading-relaxed">{toast.message}</p>
            </div>
            <button 
              onClick={() => setToast(null)}
              className="text-[#a0a0b0] hover:text-white focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
