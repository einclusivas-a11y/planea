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
  Clock,
  Cpu,
  Layers,
  PenTool,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { logout } from './utils/auth';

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
import CreatorView from './components/CreatorView';
import CopilotoIAFlow from './components/CopilotoIAFlow';
import PlannerCreatorView from './components/PlannerCreatorView';
import UnitPlanner from './components/UnitPlanner';
import LessonPlanner from './components/LessonPlanner';
import NewPlanView from './components/NewPlanView';
import LibraryView from './components/LibraryView';
import LoginScreen from './components/LoginScreen';
import { INITIAL_PLANIFICATIONS, HISTORIC_PLANIFICATIONS } from './data';

export default function App() {
  // Navigation active tab State (Defaults to 'Dashboard')
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loadingSession, setLoadingSession] = useState(true);

  // Curriculum Planner subviews state
  const [activePlannerView, setActivePlannerView] = useState<'selector' | 'creator' | 'copilot' | 'unit' | 'lesson' | 'new_plan'>('selector');
  const [selectedEditingPlan, setSelectedEditingPlan] = useState<any | null>(null);
  const [selectedEditingUnit, setSelectedEditingUnit] = useState<any | null>(null);
  const [selectedEditingLesson, setSelectedEditingLesson] = useState<any | null>(null);

  // Verify session on mount
  React.useEffect(() => {
    const checkSession = async () => {
      try {
        const token = localStorage.getItem('planea_token');
        const headers: HeadersInit = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch('api/auth.php?action=verify', { headers });
        if (response.ok) {
          const data = await response.json();
          if (data && data.authenticated) {
            setIsAuthenticated(true);
            setProfile({
              name: data.user.nombre,
              email: data.user.email,
              cargo: data.user.cargo || 'Docente',
              ciclo: data.user.ciclo_activo || 'Ciclo 2026',
              imgUrl: data.user.avatar_url || DEFAULT_PROFILE.imgUrl,
              rolAcademico: data.user.rol || 'docente',
              estado: 'En Línea',
              twoFactorEnabled: true
            });
          }
        }
      } catch (e) {
        console.warn('Session verification failed, using offline simulation mode.');
        if (import.meta.env.DEV) {
          setIsAuthenticated(true);
          setProfile({
            name: 'Profesor Carlos',
            email: 'test@institucion.edu',
            cargo: 'Docente Senior',
            ciclo: 'Ciclo 2026',
            imgUrl: DEFAULT_PROFILE.imgUrl,
            rolAcademico: 'docente',
            estado: 'En Línea',
            twoFactorEnabled: true
          });
        }
      } finally {
        setLoadingSession(false);
      }
    };
    checkSession();
  }, []);

  // Fetch planificaciones from database once authenticated
  React.useEffect(() => {
    if (!isAuthenticated) return;
    
    const loadPlans = async () => {
      try {
        const token = localStorage.getItem('planea_token');
        const headers: HeadersInit = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch('api/planificaciones.php', { headers });
        if (response.ok) {
          const result = await response.json();
          if (result.success && Array.isArray(result.data)) {
            const mappedPlans = result.data.map((plan: any) => ({
              id: plan.id,
              title: plan.titulo,
              subject: plan.asignatura,
              level: plan.grado,
              grade: plan.grado,
              cycle: plan.ciclo,
              status: plan.estado,
              progress: plan.progreso || 0,
              authorName: plan.autor_nombre,
              isGuestAuthor: plan.autor_es_invitado === 1 || plan.autor_email === 'invitado@planea.local',
              lastModifiedText: 'Actualizado: ' + new Date(plan.updated_at).toLocaleDateString(),
              lastModifiedDate: plan.updated_at,
              isArchived: plan.estado === 'Archivado',
              description: plan.objetivo_general || 'Sin descripción.',
              objectives: Array.isArray(plan.objetivos) ? plan.objetivos.map((o: any) => o.descripcion) : [],
              contents: {
                conceptual: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'conceptual').map((c: any) => c.descripcion_tematica).join(', ') : '',
                procedimental: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'procedimental').map((c: any) => c.descripcion_tematica).join(', ') : '',
                actitudinal: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'actitudinal').map((c: any) => c.descripcion_tematica).join(', ') : ''
              },
              activities: Array.isArray(plan.actividades) ? plan.actividades.map((a: any) => ({
                id: a.id,
                title: a.titulo,
                duration: a.duracion_minutos + ' min',
                description: a.descripcion,
                type: a.fase.toLowerCase()
              })) : [],
              criteria: Array.isArray(plan.evaluacion) ? plan.evaluacion.map((e: any) => ({
                id: e.id,
                indicator: e.indicators_desempeno || e.indicadores_desempeno || '',
                weight: e.peso_porcentual || 100,
                technique: e.tecnica_evaluacion || ''
              })) : []
            }));
            
            setActivePlans(mappedPlans.filter((p: any) => !p.isArchived));
            setHistoricPlans(mappedPlans.filter((p: any) => p.isArchived));
          }
        }
      } catch (e) {
        console.warn('Failed to load planificaciones from database, using defaults.', e);
      }
    };
    loadPlans();
  }, [isAuthenticated]);

  // Core Data persistent simulators
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [deptStats, setDeptStats] = useState<DepartmentStats[]>(INITIAL_DEPT_STATS);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [notifications, setNotifications] = useState<SystemNotificationSettings>(DEFAULT_NOTIFICATIONS);
  const [activePlans, setActivePlans] = useState<any[]>(INITIAL_PLANIFICATIONS);
  const [historicPlans, setHistoricPlans] = useState<any[]>(HISTORIC_PLANIFICATIONS);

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

  const simulateCopilotoPlanSave = (formData: any) => {
    const fakePlan = {
      id: `copiloto-${Date.now()}`,
      title: formData.titulo || 'Planificación generada por Copiloto IA',
      subject: formData.subject || 'Asignatura simulada',
      level: formData.level || 'Nivel simulado',
      grade: formData.level || 'Grado simulado',
      cycle: '2026-I',
      status: 'Borrador',
      progress: 0,
      authorName: profile.name || 'Profesor Simulado',
        isGuestAuthor: true,

      lastModifiedText: 'Guardado local en modo simulación',
      lastModifiedDate: new Date().toISOString(),
      isArchived: false,
      description: formData.description || 'Planificación guardada localmente en modo de simulación.',
      objectives: formData.objetivos || [],
      contents: {
        conceptual: formData.contenidos?.conceptual || '',
        procedimental: formData.contenidos?.procedimental || '',
        actitudinal: formData.contenidos?.actitudinal || ''
      },
      activities: Array.isArray(formData.actividades)
        ? formData.actividades.map((a: any) => ({
            id: a.id || `actividad-${Date.now()}-${Math.random()}`,
            title: a.title || a,
            duration: a.duration || 'N/A',
            description: a.description || a,
            type: a.type || 'desarrollo'
          }))
        : [],
      metasAlineadas: formData.marcos?.metas || [],
      adecuaciones: formData.adecuaciones || []
    };

    setActivePlans(prev => [fakePlan, ...prev]);
    triggerToast('Guardado simulado', 'La planificación Copiloto se ha guardado localmente en modo de simulación.');
    return fakePlan;
  };

  // Helper function to add activity log for planning events
  const logPlannerActivity = (planName: string | undefined, actionType: string) => {
    const safePlanName = planName || 'Plan sin título';
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      user: {
        name: profile.name,
        avatarInitials: profile.name.split(' ').map(n => n[0]).filter((_, i) => i < 2).join(''),
        avatarColor: 'secondary'
      },
      celula: safePlanName,
      timestamp: 'Justo ahora',
      status: 'Synced'
    };
    setActivityLogs([newLog, ...activityLogs]);
    triggerToast('Actividad Registrada', `${actionType} para "${safePlanName}".`);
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

  const openCopilotoView = () => {
    setSelectedEditingPlan(null);
    setActiveTab('Diseñar');
    setActivePlannerView('copilot');
  };

  React.useEffect(() => {
    if (activePlannerView === 'copilot' && activeTab !== 'Diseñar') {
      setActiveTab('Diseñar');
    }
  }, [activePlannerView, activeTab]);

  // List of tabs configuration
  const tabsList = [
    { name: 'Dashboard', label: 'Portal Académico', icon: Compass },
    { name: 'Diseñar', label: 'Diseñar Planificaciones', icon: Sparkles },
    { name: 'Biblioteca', label: 'Biblioteca Curricular', icon: BookOpen },
    { name: 'Métricas', label: 'Métricas Comparativas', icon: Activity },
    { name: 'Audit Log', label: 'Historial de Escalamientos', icon: History },
    { name: 'Perfil', label: 'Configuración de Perfil', icon: User },
    { name: 'Notificaciones', label: 'Ajustes de Notificaciones', icon: Bell }
  ];

  if (loadingSession) {
    return (
      <div className="min-h-screen bg-[#07070d] flex flex-col items-center justify-center relative text-center">
        <div className="scanline" />
        <Activity className="w-10 h-10 text-primary animate-spin" />
        <p className="text-xs font-mono tracking-widest text-slate-500 uppercase mt-4">Verificando conexión segura...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginScreen
        onLoginSuccess={(session) => {
          setIsAuthenticated(true);
          setProfile({
            name: session.name || "Profesor Carlos",
            email: session.email,
            cargo: "Docente Senior",
            ciclo: "Ciclo 2026",
            imgUrl: DEFAULT_PROFILE.imgUrl,
            rolAcademico: "docente",
            estado: "En Línea",
            twoFactorEnabled: true
          });
        }}
      />
    );
  }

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
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 relative group text-left ${isSelected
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
            <div className="flex items-center justify-between gap-2">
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
              <button
                onClick={async () => { await logout(); }}
                className="p-2 text-[#94a3b8] hover:text-primary transition-colors cursor-pointer"
                title="Cerrar sesión"
              >
                <LogOut className="w-5 h-5" />
              </button>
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
              onClick={async () => { await logout(); }}
              className="text-white/40 hover:text-primary focus:outline-none cursor-pointer"
              title="Cerrar sesión"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMuted(!muted)}
              className="text-white/40 hover:text-white focus:outline-none cursor-pointer"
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
                    className={`w-full flex items-center justify-center gap-3 py-3 text-xs uppercase tracking-widest transition-all ${isSelected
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
                  activePlans={activePlans}
                  onNavigateToView={handleTabChange}
                  onOpenReportModal={() => setReportModalOpen(true)}
                />
              )}

              {activeTab === 'Diseñar' && (
                activePlannerView === 'selector' ? (
                  <div className="space-y-8 animate-fade-in text-left">
                    <div>
                      <h1 className="text-4xl font-extrabold text-[#e0e0e6] mb-3 tracking-tighter neon-text-pink font-headline uppercase">
                        Ecosistema de Diseño Curricular
                      </h1>
                      <p className="text-[#a0a0b0] max-w-2xl text-lg">
                        Seleccione una de las múltiples metodologías y herramientas para comenzar a formular sus planificaciones académicas.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                      {/* Card 1: Creador Neon */}
                      <div className="neon-card p-6 rounded-2xl bg-[#0a0a14]/65 border border-primary/20 hover:border-primary hover:shadow-[0_0_20px_rgba(255,45,120,0.25)] transition-all duration-300 flex flex-col justify-between h-80 relative group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-transparent opacity-50"></div>
                        <div>
                          <div className="p-3 bg-primary/25 rounded-xl text-primary w-fit mb-4">
                            <PenTool className="w-6 h-6 neon-text-pink" />
                          </div>
                          <h3 className="text-lg font-bold text-white font-headline tracking-wide uppercase mb-2">
                            Creador de Planificaciones
                          </h3>
                          <p className="text-xs text-[#9494b8] leading-relaxed">
                            Diseño curricular detallado paso a paso. Configura saberes conceptuales, procedimentales y actitudinales y asocia criterios de logro.
                          </p>
                          <span className="text-[9px] font-mono tracking-widest text-[#00f2ff] bg-cyan-glow/10 border border-cyan-glow/20 px-2 py-0.5 rounded mt-3 inline-block uppercase">
                            Edición Neon
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedEditingPlan(null);
                            setActivePlannerView('creator');
                          }}
                          className="w-full mt-4 py-2.5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_12px_rgba(255,45,120,0.4)] transition-all duration-200 cursor-pointer"
                        >
                          Iniciar Creador
                        </button>
                      </div>

                      {/* Card 2: Copiloto IA */}
                      <div className="neon-card p-6 rounded-2xl bg-[#0a0a14]/65 border border-secondary/20 hover:border-secondary hover:shadow-[0_0_20px_rgba(0,243,255,0.25)] transition-all duration-300 flex flex-col justify-between h-80 relative group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-secondary to-transparent opacity-50"></div>
                        <div>
                          <div className="p-3 bg-secondary/25 rounded-xl text-secondary w-fit mb-4">
                            <Cpu className="w-6 h-6 neon-text-cyan" />
                          </div>
                          <h3 className="text-lg font-bold text-white font-headline tracking-wide uppercase mb-2">
                            Copiloto Curricular IA
                          </h3>
                          <p className="text-xs text-[#9494b8] leading-relaxed">
                            Genera estructuras didácticas completas a partir de un tema clave usando los modelos de lenguaje integrados de PLANEA.
                          </p>
                          <span className="text-[9px] font-mono tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded mt-3 inline-block uppercase">
                            Asistido por IA
                          </span>
                        </div>
                        <button
                          onClick={openCopilotoView}
                          className="w-full mt-4 py-2.5 bg-secondary text-black font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_12px_rgba(0,243,255,0.4)] transition-all duration-200 cursor-pointer"
                        >
                          Abrir Copiloto
                        </button>
                      </div>

                      {/* Card 3: Unit Planner */}
                      <div className="neon-card p-6 rounded-2xl bg-[#0a0a14]/65 border border-amber-500/20 hover:border-amber-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300 flex flex-col justify-between h-80 relative group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-amber-500 to-transparent opacity-50"></div>
                        <div>
                          <div className="p-3 bg-amber-500/25 rounded-xl text-amber-500 w-fit mb-4">
                            <Layers className="w-6 h-6" />
                          </div>
                          <h3 className="text-lg font-bold text-white font-headline tracking-wide uppercase mb-2">
                            Planificación de Unidades
                          </h3>
                          <p className="text-xs text-[#9494b8] leading-relaxed">
                            Diseño macro. Estructure unidades completas organizadas en semanas y proponga la secuencia didáctica global de sesiones.
                          </p>
                          <span className="text-[9px] font-mono tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded mt-3 inline-block uppercase">
                            Estructura Macro
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedEditingUnit(null);
                            setActivePlannerView('unit');
                          }}
                          className="w-full mt-4 py-2.5 bg-amber-500 text-black font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all duration-200 cursor-pointer"
                        >
                          Crear Unidad
                        </button>
                      </div>

                      {/* Card 4: Lesson Planner */}
                      <div className="neon-card p-6 rounded-2xl bg-[#0a0a14]/65 border border-[#4ea4ff]/20 hover:border-[#4ea4ff] hover:shadow-[0_0_20px_rgba(78,164,255,0.25)] transition-all duration-300 flex flex-col justify-between h-80 relative group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#4ea4ff] to-transparent opacity-50"></div>
                        <div>
                          <div className="p-3 bg-[#4ea4ff]/25 rounded-xl text-[#4ea4ff] w-fit mb-4">
                            <Clock className="w-6 h-6" />
                          </div>
                          <h3 className="text-lg font-bold text-white font-headline tracking-wide uppercase mb-2">
                            Sesión de Aprendizaje
                          </h3>
                          <p className="text-xs text-[#9494b8] leading-relaxed">
                            Planifica clases diarias. Formula detalladamente las actividades para los momentos de motivación, desarrollo y metacognición.
                          </p>
                          <span className="text-[9px] font-mono tracking-widest text-[#4ea4ff] bg-[#4ea4ff]/10 border border-[#4ea4ff]/20 px-2 py-0.5 rounded mt-3 inline-block uppercase">
                            Detalle Diario
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedEditingLesson(null);
                            setActivePlannerView('lesson');
                          }}
                          className="w-full mt-4 py-2.5 bg-[#4ea4ff] text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_12px_rgba(78,164,255,0.4)] transition-all duration-200 cursor-pointer"
                        >
                          Planificar Clase
                        </button>
                      </div>

                      {/* Card 5: NewPlanView */}
                      <div className="neon-card p-6 rounded-2xl bg-[#0a0a14]/65 border border-emerald-500/20 hover:border-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all duration-300 flex flex-col justify-between h-80 relative group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-transparent opacity-50"></div>
                        <div>
                          <div className="p-3 bg-emerald-500/25 rounded-xl text-emerald-500 w-fit mb-4">
                            <AlertTriangle className="w-6 h-6" />
                          </div>
                          <h3 className="text-lg font-bold text-white font-headline tracking-wide uppercase mb-2">
                            Registro Rápido (Auditoría)
                          </h3>
                          <p className="text-xs text-[#9494b8] leading-relaxed">
                            Formulario guiado paso a paso para dar de alta rápidamente planificaciones para control de acreditación y firmas digitales.
                          </p>
                          <span className="text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded mt-3 inline-block uppercase">
                            Control de Firmas
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setActivePlannerView('new_plan');
                          }}
                          className="w-full mt-4 py-2.5 bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_12px_rgba(16,185,129,0.4)] transition-all duration-200 cursor-pointer"
                        >
                          Registrar Plan
                        </button>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="animate-fade-in relative bg-[#0a0a12]/80 border border-white/5 p-6 rounded-2xl shadow-2xl">
                    <button
                      onClick={() => setActivePlannerView('selector')}
                      className="mb-6 px-4 py-2 bg-transparent hover:bg-white/5 border border-white/10 hover:border-white/20 text-[#a0a0b0] hover:text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-all flex items-center gap-1.5 duration-200 cursor-pointer text-left"
                    >
                      <Compass className="w-4 h-4 rotate-180" /> Volver al Ecosistema
                    </button>

                    {activePlannerView === 'creator' && (
                      <CreatorView
                        initialPlan={selectedEditingPlan}
                        onSave={async (savedPlan) => {
                          let savedSuccessfully = false;
                          let serverAttempted = false;
                          try {
                            const token = localStorage.getItem('planea_token');
                            const isEdit = savedPlan.id && !savedPlan.id.toString().startsWith('plan_') && !isNaN(Number(savedPlan.id));
                            const url = isEdit ? `api/planificaciones.php?id=${savedPlan.id}` : 'api/planificaciones.php';
                            const method = isEdit ? 'PUT' : 'POST';
                            serverAttempted = true;
                            
                            const payloadBody = {
                              title: savedPlan.title,
                              subject: savedPlan.subject,
                              level: savedPlan.grade,
                              cycle: savedPlan.cycle || '2026-I',
                              date: savedPlan.date,
                              duration: savedPlan.duration,
                              description: savedPlan.description || '',
                              contents: savedPlan.contents,
                              objectives: savedPlan.objectives,
                              activities: savedPlan.activities,
                              criteria: savedPlan.criteria,
                              selectedInstrument: savedPlan.selectedInstrument || 'RÚBRICA',
                              status: savedPlan.status
                            };
                            console.log('DEBUG CreatorView onSave - Plan object:', savedPlan);
                            console.log('DEBUG CreatorView onSave - Payload being sent:', payloadBody);
                            
                            const response = await fetch(url, {
                              method: method,
                              headers: {
                                'Content-Type': 'application/json',
                                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                              },
                              body: JSON.stringify(payloadBody)
                            });
                            
                            if (response.ok) {
                              const loadRes = await fetch('api/planificaciones.php', {
                                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                              });
                              if (loadRes.ok) {
                                const result = await loadRes.json();
                                if (result.success && Array.isArray(result.data)) {
                                  const mapped = result.data.map((plan: any) => ({
                                    id: plan.id,
                                    title: plan.titulo,
                                    subject: plan.asignatura,
                                    level: plan.grado,
                                    grade: plan.grado,
                                    cycle: plan.ciclo,
                                    status: plan.estado,
                                    progress: plan.progreso || 0,
                                    authorName: plan.autor_nombre,
                                isGuestAuthor: plan.autor_es_invitado === 1 || plan.autor_email === 'invitado@planea.local',
                                    lastModifiedText: 'Actualizado: ' + new Date(plan.updated_at).toLocaleDateString(),
                                    lastModifiedDate: plan.updated_at,
                                    isArchived: plan.estado === 'Archivado',
                                    description: plan.objetivo_general || 'Sin descripción.',
                                    objectives: Array.isArray(plan.objetivos) ? plan.objetivos.map((o: any) => o.descripcion) : [],
                                    contents: {
                                      conceptual: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'conceptual').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      procedimental: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'procedimental').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      actitudinal: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'actitudinal').map((c: any) => c.descripcion_tematica).join(', ') : ''
                                    },
                                    activities: Array.isArray(plan.actividades) ? plan.actividades.map((a: any) => ({
                                      id: a.id,
                                      title: a.titulo,
                                      duration: a.duracion_minutos + ' min',
                                      description: a.descripcion,
                                      type: a.fase.toLowerCase()
                                    })) : [],
                                    criteria: Array.isArray(plan.evaluacion) ? plan.evaluacion.map((e: any) => ({
                                      id: e.id,
                                      indicator: e.indicators_desempeno || e.indicadores_desempeno || '',
                                      weight: e.peso_porcentual || 100,
                                      technique: e.tecnica_evaluacion || ''
                                    })) : []
                                  }));
                                  setActivePlans(mapped.filter((p: any) => !p.isArchived));
                                  setHistoricPlans(mapped.filter((p: any) => p.isArchived));
                                  savedSuccessfully = true;
                                }
                              }
                            }
                          } catch (err) {
                            console.error('Error saving plan to server:', err);
                          }
                          
                          if (!savedSuccessfully) {
                            if (serverAttempted) {
                              triggerToast('Plan guardado localmente', 'No se pudo sincronizar el plan con el servidor. Revisa la conexión o el backend.');
                            }
                            setActivePlans(prev => {
                              const exists = prev.some(p => p.id === savedPlan.id);
                              if (exists) {
                                return prev.map(p => p.id === savedPlan.id ? savedPlan : p);
                              } else {
                                return [savedPlan, ...prev];
                              }
                            });
                          } else {
                            triggerToast('Plan guardado', 'La planificación se guardó correctamente en el servidor.');
                          }
                          logPlannerActivity(savedPlan.title || 'Plan sin título', 'Plan Guardado (Creador Neon)');
                          setActivePlannerView('selector');
                        }}
                        onSignLink={async (signedPlan) => {
                          try {
                            const token = localStorage.getItem('planea_token');
                            const isEdit = signedPlan.id && !signedPlan.id.toString().startsWith('plan_') && !isNaN(Number(signedPlan.id));
                            const url = isEdit ? `api/planificaciones.php?id=${signedPlan.id}` : 'api/planificaciones.php';
                            const method = isEdit ? 'PUT' : 'POST';
                            
                            const response = await fetch(url, {
                              method: method,
                              headers: {
                                'Content-Type': 'application/json',
                                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                              },
                              body: JSON.stringify({
                                title: signedPlan.title,
                                subject: signedPlan.subject,
                                level: signedPlan.grade,
                                cycle: signedPlan.cycle || '2026-I',
                                date: signedPlan.date,
                                duration: signedPlan.duration,
                                description: signedPlan.description || '',
                                contents: signedPlan.contents,
                                objectives: signedPlan.objectives,
                                activities: signedPlan.activities,
                                criteria: signedPlan.criteria,
                                selectedInstrument: signedPlan.selectedInstrument || 'RÚBRICA',
                                status: 'Aprobado'
                              })
                            });
                            
                            if (response.ok) {
                              const loadRes = await fetch('api/planificaciones.php', {
                                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                              });
                              if (loadRes.ok) {
                                const result = await loadRes.json();
                                if (result.success && Array.isArray(result.data)) {
                                  const mapped = result.data.map((plan: any) => ({
                                    id: plan.id,
                                    title: plan.titulo,
                                    subject: plan.asignatura,
                                    level: plan.grado,
                                    grade: plan.grado,
                                    cycle: plan.ciclo,
                                    status: plan.estado,
                                    progress: plan.progreso || 0,
                                    authorName: plan.autor_nombre,
                                isGuestAuthor: plan.autor_es_invitado === 1 || plan.autor_email === 'invitado@planea.local',
                                    lastModifiedText: 'Actualizado: ' + new Date(plan.updated_at).toLocaleDateString(),
                                    lastModifiedDate: plan.updated_at,
                                    isArchived: plan.estado === 'Archivado',
                                    description: plan.objetivo_general || 'Sin descripción.',
                                    objectives: Array.isArray(plan.objetivos) ? plan.objetivos.map((o: any) => o.descripcion) : [],
                                    contents: {
                                      conceptual: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'conceptual').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      procedimental: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'procedimental').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      actitudinal: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'actitudinal').map((c: any) => c.descripcion_tematica).join(', ') : ''
                                    },
                                    activities: Array.isArray(plan.actividades) ? plan.actividades.map((a: any) => ({
                                      id: a.id,
                                      title: a.titulo,
                                      duration: a.duracion_minutos + ' min',
                                      description: a.descripcion,
                                      type: a.fase.toLowerCase()
                                    })) : [],
                                    criteria: Array.isArray(plan.evaluacion) ? plan.evaluacion.map((e: any) => ({
                                      id: e.id,
                                      indicator: e.indicators_desempeno || e.indicadores_desempeno || '',
                                      weight: e.peso_porcentual || 100,
                                      technique: e.tecnica_evaluacion || ''
                                    })) : []
                                  }));
                                  setActivePlans(mapped.filter((p: any) => !p.isArchived));
                                  setHistoricPlans(mapped.filter((p: any) => p.isArchived));
                                }
                              }
                            }
                          } catch (err) {
                            console.error('Error signing plan on server:', err);
                          }
                          
                          // Local fallback update
                          setActivePlans(prev => {
                            const updatedPlan = { ...signedPlan, status: 'Aprobado', progress: 100 };
                            const exists = prev.some(p => p.id === updatedPlan.id);
                            if (exists) {
                              return prev.map(p => p.id === updatedPlan.id ? updatedPlan : p);
                            } else {
                              return [updatedPlan, ...prev];
                            }
                          });
                          logPlannerActivity(signedPlan.title || 'Plan sin título', 'Firma y Certificación Solicitada');
                          setActivePlannerView('selector');
                        }}
                        authorId="trainee_042"
                        authorName={profile.name}
                      />
                    )}

                    {activePlannerView === 'copilot' && (
                      <CopilotoIAFlow
                        onComplete={async (formData) => {
                          let savedSuccessfully = false;
                          let serverAttempted = false;
                          try {
                            const token = localStorage.getItem('planea_token');
                            
                            // Crear planificación base desde formData del Copiloto
                            const newPlan = {
                              title: formData.titulo || 'Planificación generada por Copiloto IA',
                              subject: formData.subject || 'General',
                              level: formData.level || 'Intermedio',
                              description: formData.description || 'Planificación generada automáticamente por el Copiloto IA.',
                              objectives: formData.objetivos || [],
                              contents: formData.contenidos || { conceptual: '', procedimental: '', actitudinal: '' },
                              status: 'Borrador',
                              cycle: '2026-I',
                              modeloOrganizativo: formData.modeloOrganizativo,
                              documentos: formData.documentos,
                              metasAlineadas: formData.marcos?.metas || [],
                              isArchived: false
                            };

                            const response = await fetch('api/planificaciones.php', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                              },
                              body: JSON.stringify(newPlan)
                            });

                            serverAttempted = true;

                            if (response.ok) {
                              const loadRes = await fetch('api/planificaciones.php', {
                                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                              });
                              if (loadRes.ok) {
                                const result = await loadRes.json();
                                if (result.success && Array.isArray(result.data)) {
                                  const mapped = result.data.map((plan: any) => ({
                                    id: plan.id,
                                    title: plan.titulo,
                                    subject: plan.asignatura,
                                    level: plan.grado,
                                    grade: plan.grado,
                                    cycle: plan.ciclo,
                                    status: plan.estado,
                                    progress: plan.progreso || 0,
                                    authorName: plan.autor_nombre,
                                isGuestAuthor: plan.autor_es_invitado === 1 || plan.autor_email === 'invitado@planea.local',
                                    lastModifiedText: 'Actualizado: ' + new Date(plan.updated_at).toLocaleDateString(),
                                    lastModifiedDate: plan.updated_at,
                                    isArchived: plan.estado === 'Archivado',
                                    description: plan.objetivo_general || 'Sin descripción.',
                                    objectives: Array.isArray(plan.objetivos) ? plan.objetivos.map((o: any) => o.descripcion) : [],
                                    contents: {
                                      conceptual: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'conceptual').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      procedimental: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'procedimental').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      actitudinal: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'actitudinal').map((c: any) => c.descripcion_tematica).join(', ') : ''
                                    },
                                    activities: Array.isArray(plan.actividades) ? plan.actividades.map((a: any) => ({
                                      id: a.id,
                                      title: a.titulo,
                                      duration: a.duracion_minutos + ' min',
                                      description: a.descripcion,
                                      type: a.fase.toLowerCase()
                                    })) : [],
                                    criteria: Array.isArray(plan.evaluacion) ? plan.evaluacion.map((e: any) => ({
                                      id: e.id,
                                      indicator: e.indicators_desempeno || e.indicadores_desempeno || '',
                                      weight: e.peso_porcentual || 100,
                                      technique: e.tecnica_evaluacion || ''
                                    })) : []
                                  }));
                                  setActivePlans(mapped.filter((p: any) => !p.isArchived));
                                  setHistoricPlans(mapped.filter((p: any) => p.isArchived));
                                  savedSuccessfully = true;
                                }
                              }
                            }
                          } catch (err) {
                            console.error('Error saving Copiloto plan:', err);
                          }

                          if (!savedSuccessfully) {
                            if (serverAttempted) {
                              triggerToast('Plan Copiloto guardado localmente', 'No se pudo cargar el plan desde el servidor. Revisa la conexión o el backend.');
                            }
                            console.warn('No se pudo guardar el plan de Copiloto en backend, guardando localmente para visualización.');
                            simulateCopilotoPlanSave(formData);
                          } else {
                            triggerToast('Plan Copiloto guardado', 'La planificación se guardó correctamente en el servidor.');
                          }

                          logPlannerActivity('Planificación del Copiloto IA', 'Planificación generada por Copiloto Curricular');
                          setActivePlannerView('selector');
                          handleTabChange('Biblioteca');
                        }}
                        onCancel={() => setActivePlannerView('selector')}
                      />
                    )}

                    {activePlannerView === 'unit' && (
                      <UnitPlanner
                        initialUnit={selectedEditingUnit}
                        onSave={(savedUnit) => {
                          logPlannerActivity(savedUnit.title, 'Unidad de Aprendizaje Guardada');
                          setActivePlannerView('selector');
                        }}
                        onBack={() => setActivePlannerView('selector')}
                      />
                    )}

                    {activePlannerView === 'lesson' && (
                      <LessonPlanner
                        initialLesson={selectedEditingLesson}
                        onSave={(savedLesson) => {
                          logPlannerActivity(savedLesson.title, 'Sesión Diaria Guardada');
                          setActivePlannerView('selector');
                        }}
                        onBack={() => setActivePlannerView('selector')}
                      />
                    )}

                    {activePlannerView === 'new_plan' && (
                      <NewPlanView
                        onAddPlan={async (addedPlan) => {
                          let updatedFromServer = false;
                          try {
                            const token = localStorage.getItem('planea_token');
                            const response = await fetch('api/planificaciones.php', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                              },
                              body: JSON.stringify({
                                title: addedPlan.titulo,
                                subject: addedPlan.departamento,
                                level: 'Nivel General',
                                cycle: new Date().getFullYear().toString(),
                                date: new Date().toISOString().split('T')[0],
                                duration: '4 semanas',
                                description: `Planificación de ${addedPlan.departamento || 'General'} registrada por ${addedPlan.docente || 'Docente'}.`
                              })
                            });
                            
                            if (response.ok) {
                              const loadRes = await fetch('api/planificaciones.php', {
                                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                              });
                              if (loadRes.ok) {
                                const result = await loadRes.json();
                                if (result.success && Array.isArray(result.data)) {
                                  const mapped = result.data.map((plan: any) => ({
                                    id: plan.id,
                                    title: plan.titulo,
                                    subject: plan.asignatura,
                                    level: plan.grado,
                                    grade: plan.grado,
                                    cycle: plan.ciclo,
                                    status: plan.estado,
                                    progress: plan.progreso || 0,
                                    authorName: plan.autor_nombre,
                                isGuestAuthor: plan.autor_es_invitado === 1 || plan.autor_email === 'invitado@planea.local',
                                    lastModifiedText: 'Actualizado: ' + new Date(plan.updated_at).toLocaleDateString(),
                                    lastModifiedDate: plan.updated_at,
                                    isArchived: plan.estado === 'Archivado',
                                    description: plan.objetivo_general || 'Sin descripción.',
                                    objectives: Array.isArray(plan.objetivos) ? plan.objetivos.map((o: any) => o.descripcion) : [],
                                    contents: {
                                      conceptual: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'conceptual').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      procedimental: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'procedimental').map((c: any) => c.descripcion_tematica).join(', ') : '',
                                      actitudinal: Array.isArray(plan.contenidos) ? plan.contenidos.filter((c: any) => c.tipo_contenido === 'actitudinal').map((c: any) => c.descripcion_tematica).join(', ') : ''
                                    },
                                    activities: Array.isArray(plan.actividades) ? plan.actividades.map((a: any) => ({
                                      id: a.id,
                                      title: a.titulo,
                                      duration: a.duracion_minutos + ' min',
                                      description: a.descripcion,
                                      type: a.fase.toLowerCase()
                                    })) : [],
                                    criteria: Array.isArray(plan.evaluacion) ? plan.evaluacion.map((e: any) => ({
                                      id: e.id,
                                      indicator: e.indicators_desempeno || e.indicadores_desempeno || '',
                                      weight: e.peso_porcentual || 100,
                                      technique: e.tecnica_evaluacion || ''
                                    })) : []
                                  }));
                                  setActivePlans(mapped.filter((p: any) => !p.isArchived));
                                  setHistoricPlans(mapped.filter((p: any) => p.isArchived));
                                  updatedFromServer = true;
                                }
                              }
                            }
                          } catch (err) {
                            console.error('Error adding auditoría plan to server:', err);
                          }
                          
                          if (!updatedFromServer) {
                            const fullPlan = {
                              ...addedPlan,
                              id: `plan-${Date.now()}`,
                              lastModifiedText: 'Recién registrado',
                              lastModifiedDate: new Date().toISOString().split('T')[0],
                              isArchived: false,
                              title: addedPlan.titulo || 'Sin título',
                              subject: addedPlan.departamento || 'General',
                              level: 'Nivel General',
                              description: `Planificación de ${addedPlan.departamento || 'General'} registrada por ${addedPlan.docente || 'Docente'}.`,
                              status: 'Borrador',
                              cycle: new Date().getFullYear().toString(),
                            };
                            setActivePlans(prev => [fullPlan, ...prev]);
                          }
                          logPlannerActivity(addedPlan.titulo || '', 'Nueva Planificación Registrada en Auditoría');
                          setActivePlannerView('selector');
                          handleTabChange('Biblioteca');
                        }}
                        onGoBack={() => setActivePlannerView('selector')}
                      />
                    )}
                  </div>
                )
              )}

              {activeTab === 'Biblioteca' && (
                <LibraryView
                  activePlans={activePlans}
                  setActivePlans={setActivePlans}
                  historicPlans={historicPlans}
                  setHistoricPlans={setHistoricPlans}
                  onEditPlan={(plan) => {
                    setSelectedEditingPlan(plan);
                    setActivePlannerView('creator');
                    handleTabChange('Diseñar');
                  }}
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
