import React, { useState } from 'react';
import { 
  BarChart3, BookOpen, ShieldCheck, RefreshCw, Settings, Menu, X, 
  Search, Bell, User, ChevronDown, CheckCircle, ShieldAlert, BookCheck, ClipboardList, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { logout } from '../utils/auth';
import { SystemUser } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onNavigate: (tab: string) => void;
  user: SystemUser;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onNavigate, user }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Portal Académico', icon: <BarChart3 className="h-4.5 w-4.5" /> },
    { id: 'library', label: 'Biblioteca de Plan', icon: <BookOpen className="h-4.5 w-4.5" /> },
    { id: 'signature', label: 'Firma Digital', icon: <ShieldCheck className="h-4.5 w-4.5" /> },
    { id: 'migration', label: 'Asistente de Ciclo', icon: <RefreshCw className="h-4.5 w-4.5" /> },
    { id: 'settings', label: 'Ajustes de Sistema', icon: <Settings className="h-4.5 w-4.5" /> },
  ];

  const notifications = [
    { id: 'n1', title: "Firma Pendiente", desc: "Biología Molecular I requiere tu visado curricular.", time: "Hace 23 min", read: false },
    { id: 'n2', title: "Planificación Copiada", desc: "Se ha duplicado con éxito 'Análisis Literario'.", time: "Hace 1 hora", read: true },
    { id: 'n3', title: "Ciclo de Migración", desc: "Sincronización lectiva 2026-I finalizada con éxito.", time: "Ayer", read: true }
  ];

  const unresolvedNotifs = notifications.filter(n => !n.read).length;

  const getBreadcrumb = () => {
    switch (activeTab) {
      case 'dashboard': return { category: 'Administración', title: 'Portal Académico' };
      case 'library': return { category: 'Curriculum', title: 'Biblioteca de Planificaciones' };
      case 'signature': return { category: 'Auditoría', title: 'Gestión de Firma Digital' };
      case 'migration': return { category: 'Automatización', title: 'Asistente de Migración' };
      case 'settings': return { category: 'Configuración', title: 'Ajustes del Sistema' };
      default: return { category: 'PLANEA', title: 'Panel Central' };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <div className="min-h-screen bg-slate-50/70 flex font-sans antialiased" id="planea-layout-shell">
      
      {/* 1. DESKTOP SIDEBAR - PERSISTENT LEFT PANEL */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 shrink-0 select-none" id="desktop-sidebar">
        {/* Sidebar Brand header and Icon */}
        <div className="p-6 border-b border-slate-50 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-xl shadow-md shadow-blue-500/20">
            <BookCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="font-bold text-slate-900 tracking-tight text-base font-sans">PLANEA</span>
            <p className="text-[9px] text-indigo-600 font-bold uppercase tracking-widest mt-0.5">SISTEMA ACADÉMICO</p>
          </div>
        </div>

        {/* Navigation items List */}
        <nav className="flex-1 p-4 py-6 space-y-1.5" id="sidebar-nav">
          {menuItems.map((item) => {
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-xs font-semibold select-none transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
                id={`sidebar-link-${item.id}`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Sidebar footer: active user card representing Image 1 & 2 */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="h-9 w-9 rounded-xl object-cover ring-2 ring-white shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div className="truncate flex-1">
              <h4 className="font-bold text-slate-800 text-xs truncate leading-tight">{user.name}</h4>
              <p className="text-[10px] text-slate-400 font-medium truncate">{user.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MAIN CORE APPLICATION ZONE */}
      <div className="flex-1 flex flex-col min-w-0" id="main-application-frame">
        {/* Top Navbar Header Bar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 relative z-10" id="top-header">
          
          {/* Left panel breadcrumbs */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-50 border border-slate-150 cursor-pointer"
              id="btn-open-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Breadcrumb pathing */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium" id="breadcrumbs">
              <span className="text-slate-400">{breadcrumb.category}</span>
              <span className="text-slate-300">/</span>
              <span className="font-bold text-slate-800">{breadcrumb.title}</span>
            </div>
          </div>

          {/* Right panel controls (notifications, profile trigger, search bar) */}
          <div className="flex items-center gap-3" id="top-header-right">
            {/* Mock Global Header Search */}
            <div className="hidden md:block relative w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input 
                type="text"
                placeholder="Buscar globalmente..."
                className="w-full bg-slate-50 border border-slate-150 text-[11px] rounded-xl pl-9 pr-3 py-1.5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>

            {/* Notification triggers bell with Popover Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsNotifDropdownOpen(!isNotifDropdownOpen);
                  setIsProfileDropdownOpen(false);
                }}
                className="p-2 text-slate-500 bg-slate-50 border border-slate-150 rounded-xl hover:text-slate-800 hover:bg-slate-100 transition-all cursor-pointer relative"
                id="btn-bell-notifications"
              >
                <Bell className="h-4 w-4" />
                {unresolvedNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[9px] text-white font-bold flex items-center justify-center animate-bounce">
                    {unresolvedNotifs}
                  </span>
                )}
              </button>

              {/* Notification Popover Dropdown Box */}
              <AnimatePresence>
                {isNotifDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-72 bg-white border border-slate-150 rounded-2xl shadow-xl p-3 space-y-3 shrink-0"
                    id="notif-dropdown-popover"
                  >
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                      <span className="font-bold text-slate-800 text-xs">Alertas del Sistema</span>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded-md">PLANEA</span>
                    </div>

                    <div className="space-y-2 text-xs" id="notif-list">
                      {notifications.map((n) => (
                        <div 
                          key={n.id} 
                          className={`p-2.5 rounded-xl border flex gap-2 transition-all hover:bg-slate-50 select-none cursor-pointer ${
                            !n.read ? 'bg-indigo-50/15 border-indigo-100/65' : 'bg-white border-slate-50'
                          }`}
                        >
                          <div className={`p-1.5 h-7 w-7 rounded-lg shrink-0 flex items-center justify-center ${
                            !n.read ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {n.title === 'Firma Pendiente' ? <ShieldAlert className="h-4 w-4" /> : <ClipboardList className="h-4 w-4" />}
                          </div>
                          <div className="flex-1 font-sans">
                            <div className="flex justify-between leading-none items-start">
                              <h5 className="font-bold text-slate-800 leading-tight text-[11px]">{n.title}</h5>
                              <span className="text-[9px] text-slate-400">{n.time}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 leading-normal">{n.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User credentials Profile popover */}
            <div className="flex items-center gap-1.5">
              <button 
                onClick={async () => {
                  await logout();
                }}
                className="px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 border border-red-200 rounded-lg transition-colors flex items-center gap-1.5"
                title="Cerrar sesión"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>

              <div className="relative">
                <button 
                  onClick={() => {
                    setIsProfileDropdownOpen(!isProfileDropdownOpen);
                    setIsNotifDropdownOpen(false);
                  }}
                  className="flex items-center gap-1.5 p-1 px-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl transition-all cursor-pointer"
                  id="btn-profile-trigger"
                >
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="h-6.5 w-6.5 rounded-lg object-cover ring-2 ring-white" 
                    referrerPolicy="no-referrer"
                  />
                  <ChevronDown className="h-3 w-3 text-slate-500" />
                </button>

              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-52 bg-white border border-slate-150 rounded-2xl shadow-xl p-2 space-y-1.5 text-xs text-slate-600 shrink-0"
                    id="profile-dropdown-popover"
                  >
                    <div className="p-2 border-b border-slate-50">
                      <p className="font-bold text-slate-900 leading-none truncate">{user.name}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 truncate">{user.role}</p>
                    </div>

                    <button 
                      onClick={() => { onNavigate('settings'); setIsProfileDropdownOpen(false); }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 hover:bg-slate-50 rounded-lg text-left"
                    >
                      <User className="h-4 w-4 text-slate-400" />
                      Editar Perfil
                    </button>

                    <button 
                      onClick={async () => {
                        setIsProfileDropdownOpen(false);
                        await logout();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 text-red-650 hover:bg-red-50 hover:text-red-800 rounded-lg text-left border-t border-slate-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Cerrar Sesión
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* 3. SCROLLABLE CHILD CONTENT PAGE CONTAINER */}
        <main className="flex-1 overflow-y-auto p-6 max-w-7xl w-full mx-auto" id="main-content-scroll">
          {children}
        </main>
      </div>

      {/* 4. MOBILE SIDEBAR NAVIGATION DRAWER OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/45 backdrop-blur-xs" id="mobile-sidebar-overlay">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white w-64 h-full border-r border-slate-100 flex flex-col p-5 space-y-6 relative shrink-0"
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2.5 border-b border-slate-50 pb-5">
                <div className="p-2 bg-indigo-600 text-white rounded-xl">
                  <BookCheck className="h-5 w-5" />
                </div>
                <span className="font-bold text-slate-900 text-base">PLANEA</span>
              </div>

              {/* Navigation list */}
              <nav className="space-y-1.5 flex-1" id="mobile-sidebar-nav">
                {menuItems.map((item) => {
                  const isSelected = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-xs font-semibold ${
                        isSelected 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* User badge */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5 text-xs text-slate-600">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="h-8.5 w-8.5 rounded-lg object-cover ring-2 ring-slate-100 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <span className="font-bold text-slate-800 truncate">{user.name}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
