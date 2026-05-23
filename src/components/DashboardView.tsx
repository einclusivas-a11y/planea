import React, { useState } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  ChevronRight, 
  Filter, 
  Play, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { ActivityLog, Planification } from '../types';

interface DashboardViewProps {
  activityLogs: ActivityLog[];
  activePlans: Planification[];
  onNavigateToView: (viewName: string) => void;
  onOpenReportModal: () => void;
}

export default function DashboardView({ 
  activityLogs, 
  activePlans,
  onNavigateToView,
  onOpenReportModal
}: DashboardViewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // SVG parameters for the beautiful Donut chart
  const syncPercentage = activePlans.length > 0 ? Math.round((activePlans.filter(p => p.status !== 'Borrador' && p.status !== 'PENDIENTE').length / activePlans.length) * 100) : 0;
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (syncPercentage / 100) * circumference;

  return (
    <div className="space-y-12">
      {/* Summary KPI Cards Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Total Plans */}
        <div 
          className="neon-card p-6 rounded-xl relative overflow-hidden transition-all duration-300 transform bg-surface-dark/70 backdrop-blur-md border border-primary/20 hover:border-primary"
          style={{
            transform: hoveredCard === 1 ? 'translateY(-4px)' : 'translateY(0)',
            boxShadow: hoveredCard === 1 ? '0 0 20px rgba(255, 45, 120, 0.25)' : 'none'
          }}
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary/20 rounded-lg text-primary">
              <FileText className="w-6 h-6 neon-text-pink" />
            </div>
            <span className="text-[10px] font-bold text-secondary font-label tracking-widest flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-secondary animate-pulse" />
              +12% VELOCITY
            </span>
          </div>
          <h3 className="text-xs uppercase tracking-widest text-[#9494b8] font-label">Planificaciones Totales</h3>
          <p className="text-4xl font-headline font-black text-white neon-text-pink mt-2">{activePlans.length}</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary w-3/4 duration-1000 transition-all"></div>
          </div>
        </div>

        {/* Card 2: Integrity */}
        <div 
          className="neon-card p-6 rounded-xl relative overflow-hidden transition-all duration-300 transform bg-surface-dark/70 backdrop-blur-md border border-secondary/20 hover:border-secondary"
          style={{
            transform: hoveredCard === 2 ? 'translateY(-4px)' : 'translateY(0)',
            boxShadow: hoveredCard === 2 ? '0 0 20px rgba(0, 243, 255, 0.25)' : 'none'
          }}
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-secondary/20 rounded-lg text-secondary">
              <ShieldCheck className="w-6 h-6 neon-text-cyan" />
            </div>
            <span className="px-2 py-0.5 border border-secondary/50 rounded text-[9px] font-bold text-secondary font-label">
              SYSTEM SECURE
            </span>
          </div>
          <h3 className="text-xs uppercase tracking-widest text-[#9494b8] font-label">Tasa de Integridad</h3>
          <p className="text-4xl font-headline font-black text-white neon-text-cyan mt-2 font-headline">
            {activePlans.length > 0 ? ((activePlans.filter(p => p.status !== 'Borrador' && p.status !== 'PENDIENTE').length / activePlans.length) * 100).toFixed(1) : 0}%
          </p>
          <p className="text-[11px] text-[#9494b8] mt-3 opacity-60">{activePlans.filter(p => p.status !== 'Borrador' && p.status !== 'PENDIENTE').length} de {activePlans.length} hashes validados</p>
        </div>

        {/* Card 3: Pending Reviews */}
        <div 
          className="neon-card p-6 rounded-xl relative overflow-hidden transition-all duration-300 transform bg-surface-dark/70 backdrop-blur-md border border-red-500/20 hover:border-red-500"
          style={{
            transform: hoveredCard === 3 ? 'translateY(-4px)' : 'translateY(0)',
            boxShadow: hoveredCard === 3 ? '0 0 25px rgba(239, 68, 68, 0.2)' : 'none'
          }}
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-500/20 rounded-lg text-red-500">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
          </div>
          <h3 className="text-xs uppercase tracking-widest text-[#9494b8] font-label">Anomalías Pendientes</h3>
          <p className="text-4xl font-headline font-black text-red-500 mt-2">45</p>
          <p className="text-[11px] text-[#9494b8] mt-3">Latencia media: 2.4 ciclos/día</p>
        </div>

      </section>

      {/* Main Analysis and Status section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Compliance / Performance chart container */}
        <div className="lg:col-span-8 bg-[#161621] p-8 rounded-xl border border-outline-dark/40 shadow-xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-headline font-bold text-white neon-text-cyan">
              Rendimiento por Red de Datos
            </h2>
            <button 
              onClick={() => onNavigateToView('Métricas')}
              className="text-primary text-[10px] font-bold font-label uppercase tracking-widest flex items-center gap-1 hover:underline"
            >
              Ver Nodos <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-[#e0e0e6] uppercase tracking-wider font-label">Ciencias Exactas</span>
                <span className="text-xs font-bold text-secondary">98%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-secondary shadow-[0_0_10px_rgba(0,243,255,0.8)] duration-1000 transition-all w-[98%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-[#e0e0e6] uppercase tracking-wider font-label">Humanidades</span>
                <span className="text-xs font-bold text-primary">85%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary shadow-[0_0_10px_rgba(255,45,120,0.8)] duration-1000 transition-all w-[85%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-[#e0e0e6] uppercase tracking-wider font-label">Artes y Cultura</span>
                <span className="text-xs font-bold text-[#e0e0e6]">72%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-white/20 duration-1000 transition-all w-[72%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-[#e0e0e6] uppercase tracking-wider font-label">Educación Física</span>
                <span className="text-xs font-bold text-red-500">64%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 duration-1000 transition-all w-[64%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sync Status ring / donut container */}
        <div className="lg:col-span-4 bg-[#161621] p-8 rounded-xl border border-outline-dark/40 shadow-xl flex flex-col justify-between">
          <h2 className="text-lg font-headline font-bold text-white neon-text-pink">Sincronización</h2>
          
          <div className="relative my-6 flex items-center justify-center">
            {/* SVG circle generator */}
            <svg className="w-48 h-48 transform -rotate-90">
              <circle 
                className="text-white/5" 
                cx="96" cy="96" 
                fill="transparent" 
                r={radius} 
                stroke="currentColor" 
                strokeWidth="12"
              />
              <circle 
                className="text-secondary transition-all duration-1000" 
                cx="96" cy="96" 
                fill="transparent" 
                r={radius} 
                stroke="currentColor" 
                strokeDasharray={circumference} 
                strokeDashoffset={strokeDashoffset} 
                strokeWidth="12"
                style={{ filter: 'drop-shadow(0 0 5px rgba(0, 243, 255, 0.8))' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white neon-text-cyan">{syncPercentage}%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9494b8] font-label">Sync Complete</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_5px_rgba(0,243,255,0.8)]"></div>
              <span className="text-[10px] uppercase font-bold text-[#9494b8] font-label">Validated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-white/15"></div>
              <span className="text-[10px] uppercase font-bold text-[#9494b8] font-label">Pending</span>
            </div>
          </div>

        </div>

      </section>

      {/* Bottom Area: Activity Logs & Critical Alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Stream de Actividad */}
        <div className="lg:col-span-8 bg-[#161621]/60 backdrop-blur-md rounded-xl border border-outline-dark/30 overflow-hidden shadow-xl">
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
            <h2 className="text-lg font-headline font-bold text-white">Stream de Actividad</h2>
            <button className="text-secondary hover:text-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-[#9494b8] border-b border-white/5 font-label">
                  <th className="px-6 py-4">Usuario</th>
                  <th className="px-6 py-4">Célula</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {activityLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs border ${
                          log.user.avatarColor === 'primary' 
                            ? 'bg-primary/20 text-primary border-primary/30'
                            : log.user.avatarColor === 'secondary'
                            ? 'bg-secondary/20 text-secondary border-secondary/30'
                            : 'bg-white/10 text-[#e0e0e6] border-white/20'
                        }`}>
                          {log.user.avatarInitials}
                        </div>
                        <span className="font-bold text-[#e0e0e6]">{log.user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#9494b8]">{log.celula}</td>
                    <td className="px-6 py-4 text-[11px] text-[#9494b8] opacity-60">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {log.timestamp}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter border ${
                        log.status === 'Synced'
                          ? 'bg-primary/20 text-primary border-primary/40'
                          : log.status === 'Processing'
                          ? 'bg-white/15 text-white border-white/20'
                          : 'bg-secondary/20 text-secondary border-secondary/45'
                      }`}>
                        {log.status === 'Synced' ? 'Synced' : log.status === 'Processing' ? 'Processing' : 'Observed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts & Insights side section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Critical alert banner */}
          <div className="p-6 rounded-xl border border-red-500/30 bg-red-500/5 shadow-[inset_0_0_10px_rgba(239,68,68,0.1)]">
            <div className="flex items-center gap-3 text-red-500 mb-4 animate-pulse">
              <AlertCircle className="w-5 h-5" />
              <h2 className="text-xs font-bold uppercase tracking-widest font-label">
                Alerta de Red Crítica
              </h2>
            </div>
            
            <p className="text-xs text-[#9494b8] mb-6 leading-relaxed">
              Nodos con latencia crítica detectada en el flujo de validación:
            </p>

            <div className="space-y-4">
              <div className="bg-background-dark/50 p-4 rounded border border-red-500/20 hover:border-red-500/50 transition-all">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-white uppercase font-headline">Arte y Cultura</span>
                  <span className="text-red-500 text-[10px] font-bold font-label">+12D LAG</span>
                </div>
                <div className="flex items-center gap-2 text-[#9494b8] text-[10px] font-label">
                  <Users className="w-3.5 h-3.5 text-[#9494b8]" />
                  <span>8 buffers pendientes</span>
                </div>
              </div>

              <div className="bg-background-dark/50 p-4 rounded border border-red-500/20 hover:border-red-500/50 transition-all">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-white uppercase font-headline">Idiomas</span>
                  <span className="text-red-500 text-[10px] font-bold font-label">+8D LAG</span>
                </div>
                <div className="flex items-center gap-2 text-[#9494b8] text-[10px] font-label">
                  <Users className="w-3.5 h-3.5 text-[#9494b8]" />
                  <span>5 firmas en cola</span>
                </div>
              </div>
            </div>

            <button 
              onClick={onOpenReportModal}
              className="w-full mt-6 py-2.5 border border-red-500 text-red-500 text-[10px] font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all font-label duration-300"
            >
              Emitir Notificación Global
            </button>
          </div>

          {/* Quick AI Insight card */}
          <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-xl text-white shadow-lg relative overflow-hidden group">
            <div className="absolute right-2 bottom-2 text-white/10 opacity-30 group-hover:scale-110 duration-500 transition-transform">
              <Sparkles className="w-24 h-24" />
            </div>
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] mb-3 opacity-80 font-label">AI Insight</h4>
            <p className="text-xs font-bold leading-relaxed italic relative z-10">
              "Eficiencia operacional +8% tras integración de protocolos de firma descentralizada."
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}
