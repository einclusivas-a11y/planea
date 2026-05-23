import React, { useState } from 'react';
import { NotificationItem } from '../types';
import { 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  MessageSquare,
  CheckCheck,
  BellOff,
  BookOpen,
  Download,
  AlertCircle
} from 'lucide-react';

interface NotificationCenterProps {
  notifications: NotificationItem[];
  setNotifications: (notifs: NotificationItem[]) => void;
  setActiveScreen: (screen: 'document' | 'notifications') => void;
  setFocusedCategory: (category: 'objetivos' | 'contenidos' | 'actividades' | 'general' | null) => void;
  setPlanStatus: (status: 'pendiente' | 'aprobado' | 'correccion_solicitada') => void;
  searchQuery: string;
  onOpenHelp: () => void;
  onSimulateDownload: (planName: string) => void;
}

type FilterType = 'todas' | 'no-leidas' | 'aprobados' | 'observaciones';

export default function NotificationCenter({
  notifications,
  setNotifications,
  setActiveScreen,
  setFocusedCategory,
  setPlanStatus,
  searchQuery,
  onOpenHelp,
  onSimulateDownload
}: NotificationCenterProps) {
  
  const [activeFilter, setActiveFilter] = useState<FilterType>('todas');

  // Count unread
  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Mark all as read
  const handleMarkAllRead = () => {
    setNotifications(
      notifications.map(n => ({ ...n, isRead: true }))
    );
  };

  // Mark specific as read/unread
  const handleToggleRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(
      notifications.map(n => {
        if (n.id === id) {
          return { ...n, isRead: !n.isRead };
        }
        return n;
      })
    );
  };

  // Switch to Document with a focused section
  const handleNavToDocument = (category?: 'objetivos' | 'contenidos' | 'actividades' | 'general', type?: string) => {
    if (category) {
      setFocusedCategory(category);
    }
    if (type === 'correction') {
      setPlanStatus('correccion_solicitada');
    }
    setActiveScreen('document');
  };

  // Filter and Search logic
  const filteredNotifications = notifications.filter(n => {
    // 1. Text Search query
    const query = searchQuery.toLowerCase().trim();
    if (query) {
      const matchTitle = n.title.toLowerCase().includes(query);
      const matchMessage = n.message.toLowerCase().includes(query);
      const matchPlan = n.planName?.toLowerCase().includes(query) || false;
      if (!matchTitle && !matchMessage && !matchPlan) {
        return false;
      }
    }

    // 2. Tab Category Filter
    if (activeFilter === 'no-leidas') {
      return !n.isRead;
    }
    if (activeFilter === 'aprobados') {
      return n.type === 'approval';
    }
    if (activeFilter === 'observaciones') {
      return n.type === 'observation' || n.type === 'correction';
    }
    return true; // "todas"
  });

  return (
    <div className="px-12 py-12 max-w-7xl mx-auto flex-1 select-none font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-[#111c2d] tracking-tight">
            Centro de Notificaciones
          </h2>
          <p className="text-[#424751] text-sm md:text-base mt-2 max-w-xl">
            Mantente al día con el progreso de tus planificaciones y observaciones académicas de PLANEA.
          </p>
        </div>
        
        {unreadCount > 0 && (
          <button 
            onClick={handleMarkAllRead}
            className="flex items-center gap-2 px-4 py-2 border border-[#00346f] text-[#00346f] hover:bg-[#f0f3ff] rounded-xl transition-all text-xs font-semibold self-start md:self-auto cursor-pointer"
            id="mark-all-read-btn"
          >
            <CheckCheck className="w-4 h-4 text-[#00346f]" />
            <span>Marcar todo como leído</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        
        {/* Left main content panel: Filters + List */}
        <div className="xl:col-span-3 space-y-6">
          
          {/* Filter Pills */}
          <div className="flex gap-3 overflow-x-auto pb-2 border-b border-[#c2c6d3]/40">
            <button
              onClick={() => setActiveFilter('todas')}
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'todas'
                  ? 'bg-[#00346f] text-white shadow-sm'
                  : 'bg-white border border-[#c2c6d3] text-[#424751] hover:border-[#00346f] hover:text-[#00346f]'
              }`}
            >
              Todas ({notifications.length})
            </button>
            <button
              onClick={() => setActiveFilter('no-leidas')}
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'no-leidas'
                  ? 'bg-[#00346f] text-white shadow-sm'
                  : 'bg-white border border-[#c2c6d3] text-[#424751] hover:border-[#00346f] hover:text-[#00346f]'
              }`}
            >
              No leídas ({unreadCount})
            </button>
            <button
              onClick={() => setActiveFilter('aprobados')}
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'aprobados'
                  ? 'bg-[#00346f] text-white shadow-sm'
                  : 'bg-white border border-[#c2c6d3] text-[#424751] hover:border-[#00346f] hover:text-[#00346f]'
              }`}
            >
              Aprobados
            </button>
            <button
              onClick={() => setActiveFilter('observaciones')}
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'observaciones'
                  ? 'bg-[#00346f] text-white shadow-sm'
                  : 'bg-white border border-[#c2c6d3] text-[#424751] hover:border-[#00346f] hover:text-[#00346f]'
              }`}
            >
              Observaciones
            </button>
          </div>

          {/* List of Notification cards */}
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-16 bg-[#f0f3ff]/40 border border-dashed border-[#c2c6d3] rounded-2xl space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <BellOff className="w-8 h-8 text-[#737783]" />
                </div>
                <h4 className="font-display font-semibold text-lg text-[#111c2d]">Todo al día</h4>
                <p className="text-sm text-[#424751] max-w-xs mx-auto">
                  No se encontraron notificaciones que coincidan con tu selección actual. ¡Buen trabajo!
                </p>
              </div>
            ) : (
              filteredNotifications.map((n) => {
                const isUnread = !n.isRead;
                
                return (
                  <div
                    key={n.id}
                    onClick={(e) => handleToggleRead(n.id, e)}
                    className={`p-6 rounded-2xl border transition-all duration-300 flex gap-6 relative group cursor-pointer ${
                      isUnread
                        ? 'bg-white border-[#dee8ff] shadow-md hover:shadow-lg'
                        : 'bg-[#f0f3ff]/50 border-[#c2c6d3]/40 opacity-80 hover:opacity-100 shadow-sm'
                    }`}
                  >
                    {/* Blue Highlight Sidebar indicator for unreads */}
                    {isUnread && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00346f] rounded-l-2xl"></div>
                    )}

                    {/* Icon section */}
                    <div className="shrink-0">
                      {n.type === 'observation' && (
                        <div className="w-12 h-12 rounded-full bg-[#d0e1fb] flex items-center justify-center text-[#00346f]">
                          <Eye className="w-6 h-6" />
                        </div>
                      )}
                      {n.type === 'correction' && (
                        <div className="w-12 h-12 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#ba1a1a]">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                      )}
                      {n.type === 'approval' && (
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    {/* Text block */}
                    <div className="flex-1 min-w-0" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-bold text-[#111c2d] flex items-center gap-2">
                          <span>{n.title}</span>
                          {n.planName && (
                            <span className="hidden md:inline px-2 py-0.5 bg-gray-100 text-[#424751] text-[10px] uppercase font-bold rounded">
                              {n.planName}
                            </span>
                          )}
                        </h3>
                        <span className="text-xs font-semibold text-[#00346f] shrink-0">
                          {n.timestamp}
                        </span>
                      </div>
                      
                      <p className="text-sm text-[#424751] mt-1.5 leading-relaxed font-sans">
                        {n.message}
                      </p>

                      {/* Action buttons inside card */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {n.type === 'observation' && (
                          <>
                            <button
                              onClick={() => handleNavToDocument(n.section || 'general')}
                              className="px-4 py-1.5 bg-[#00346f] text-white text-xs font-bold rounded-lg shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                            >
                              Ver Planificación
                            </button>
                            <button
                              onClick={(e) => handleToggleRead(n.id, e)}
                              className="px-4 py-1.5 text-[#00346f] border border-[#00346f] hover:bg-[#f0f3ff] text-xs font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              {isUnread ? 'Marcar leído' : 'Marcar no leído'}
                            </button>
                          </>
                        )}

                        {n.type === 'correction' && (
                          <button
                            onClick={() => handleNavToDocument('objetivos', 'correction')}
                            className="px-4 py-1.5 bg-[#ba1a1a] text-white text-xs font-bold rounded-lg shadow-sm hover:bg-[#ba1a1a]/90 transition-all cursor-pointer"
                          >
                            Editar Plan
                          </button>
                        )}

                        {n.type === 'approval' && (
                          <button
                            onClick={() => onSimulateDownload(n.planName || 'Plan Biologia')}
                            className="px-4 py-1.5 text-[#424751] border border-[#c2c6d3] hover:border-[#00346f] hover:text-[#00346f] text-xs font-bold rounded-lg transition-colors flex items-center gap-1 bg-white cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Descargar PDF</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Blue unread dot helper */}
                    {isUnread && (
                      <div className="flex flex-col justify-center shrink-0">
                        <div className="w-2.5 h-2.5 bg-[#00346f] rounded-full animate-pulse" title="No leído"></div>
                      </div>
                    )}

                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right side stats tracker and library guide card */}
        <div className="space-y-6">
          
          {/* Weekly Status Summary Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#dee8ff] shadow-md">
            <h5 className="text-xs font-display font-black text-[#111c2d] uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Resumen Semanal</span>
              <BookOpen className="w-3.5 h-3.5 text-[#00346f]" />
            </h5>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-[#424751] font-sans">Planes de Estudio Aprobados</span>
                  <span className="font-bold text-[#00346f]">12</span>
                </div>
                <div className="w-full bg-[#f0f3ff] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#00346f] w-[75%] h-full rounded-full transition-all duration-500"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-[#424751] font-sans">Observaciones Pendientes</span>
                  <span className="font-bold text-[#ba1a1a]">3</span>
                </div>
                <div className="w-full bg-[#f0f3ff] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#ba1a1a] w-[25%] h-full rounded-full transition-all duration-500"></div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 text-[11px] text-[#737783] font-sans text-center">
                Métricas actualizadas automáticamente hace 5 minutos
              </div>
            </div>
          </div>

          {/* User Guide Card with beautiful overlay background */}
          <div 
            onClick={onOpenHelp}
            className="relative overflow-hidden rounded-2xl h-40 bg-[#00346f] group cursor-pointer shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 duration-200"
          >
            <img 
              alt="Libreria academica" 
              className="absolute inset-0 w-full h-full object-cover opacity-25 transition-transform duration-500 group-hover:scale-110" 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJeg6CQW5GLevw4Tf57s5BDHfhidQOILvJedpIkatyzGnh2jRs0pSwjVKUmesYj1gEb0lOdDXYMdmnTV_zBW1HFJlZCzca03Jt89z7ox0tmafwhEyTAqqBEKMQY7KPHQndxJmJcG9jWLNKO99J55F7hzOhabbRu0vXLrTknO77CM2dW4cxJ-6XtFf9_zlqVdOYT_O4jLL-tsIxwGjFO0crZVn3c3riUafG9VPPGH1vZc1Meb7FJXNaKcEXLsl2LloOXpcKvlnmrEQ"
            />
            <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-[#00346f] via-[#00346f]/70 to-transparent">
              <p className="text-white font-display font-bold text-sm">¿Necesitas ayuda con PLANEA?</p>
              <p className="text-white/80 font-sans text-xs mt-1">Consulta la guía de usuario completa del sistema de planes escolares.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
