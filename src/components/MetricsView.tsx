import React, { useState } from 'react';
import { 
  Download, 
  Search, 
  Rocket, 
  AlertTriangle, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight, 
  Info,
  Sliders,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import { DepartmentStats } from '../types';

interface MetricsViewProps {
  initialDeptStats: DepartmentStats[];
  onOpenReportModal: () => void;
}

export default function MetricsView({ initialDeptStats, onOpenReportModal }: MetricsViewProps) {
  const [ciclo, setCiclo] = useState('2024 - 1er Semestre');
  const [nivel, setNivel] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [metricTab, setMetricTab] = useState<'eficiencia' | 'volumen'>('eficiencia');
  const [selectedDeptInfo, setSelectedDeptInfo] = useState<DepartmentStats | null>(null);

  // Filter department stats based on search
  const filteredStats = initialDeptStats.filter(stat => 
    stat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Trigger brief alert simulations
  const handleDetailView = (dept: DepartmentStats) => {
    setSelectedDeptInfo(dept);
  };

  const handleIntervene = (deptName: string) => {
    alert(`[INTERVENCION] Protocolo de contingencia emitido para el departamento de ${deptName.toUpperCase()}. Alertas críticas escaladas a nivel Superintendente.`);
  };

  const triggerJsonDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(initialDeptStats, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "PLANEA_avance_operativo.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-12">
      {/* Header and Filtering Controls Row */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6 mb-10">
        <div>
          <h2 className="text-4xl font-headline font-extrabold text-white mb-2 tracking-tight uppercase">
            Métricas <span className="text-primary neon-text-pink">Comparativas</span>
          </h2>
          <p className="text-[#9494b8] font-sans max-w-xl">
            Análisis transversal de rendimiento académico y gestión administrativa por departamento en tiempo real.
          </p>
        </div>
        
        {/* Dynamic Filters */}
        <div className="flex flex-wrap gap-4 w-full xl:w-auto">
          <div className="flex flex-col gap-1.5 min-w-[200px] flex-1 xl:flex-none">
            <label className="text-[10px] font-bold text-secondary uppercase tracking-widest font-label">Ciclo Lectivo</label>
            <select 
              value={ciclo}
              onChange={(e) => setCiclo(e.target.value)}
              className="bg-surface-dark border border-outline-dark rounded-xl px-4 py-2.5 text-sm text-white focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none appearance-none"
            >
              <option value="2024 - 1er Semestre">2024 - 1er Semestre</option>
              <option value="2023 - Anual">2023 - Anual</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 min-w-[150px] flex-1 xl:flex-none">
            <label className="text-[10px] font-bold text-secondary uppercase tracking-widest font-label">Nivel</label>
            <select 
              value={nivel}
              onChange={(e) => setNivel(e.target.value)}
              className="bg-surface-dark border border-outline-dark rounded-xl px-4 py-2.5 text-sm text-white focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none appearance-none"
            >
              <option value="Todos">Todos</option>
              <option value="Primario">Primario</option>
              <option value="Secundario">Secundario</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Global Compliance Card */}
        <div className="bg-[#161625]/60 backdrop-blur-md p-6 rounded-xl border border-outline-dark/40 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-2xl transition-all group-hover:bg-secondary/10"></div>
          <span className="text-[10px] font-bold text-[#a0a0b8] uppercase tracking-[0.2em] font-label">Cumplimiento Global</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-headline font-black text-white">84.2%</span>
            <span className="text-emerald-400 text-xs font-bold flex items-center bg-emerald-500/10 px-2.5 py-0.5 rounded font-label">
              <TrendingUp className="w-3.5 h-3.5 mr-1 text-emerald-400" /> +3.1%
            </span>
          </div>
          <div className="w-full bg-outline-dark/30 h-1.5 rounded-full mt-4">
            <div className="bg-secondary h-full rounded-full transition-all duration-1000 w-[84.2%]" style={{boxShadow: '0 0 10px #00f3ff'}}></div>
          </div>
          <p className="text-[10px] text-[#a0a0b8] mt-4 font-mono uppercase opacity-70">DATA_SYNC: OK // STABLE</p>
        </div>

        {/* Highest Performance Highlight Card */}
        <div className="bg-surface-dark border border-primary/40 p-6 rounded-xl shadow-[0_0_20px_rgba(255,45,120,0.1)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] neon-text-pink font-label">Máximo Desempeño</span>
          <div className="flex items-center gap-4 mt-3">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
              <Rocket className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <p className="text-xl font-headline font-bold text-white leading-none">Ciencias Exactas</p>
              <p className="text-xs text-[#a0a0b8] mt-1.5">98% Eficiencia Operativa</p>
            </div>
          </div>
          <div className="mt-6 flex justify-between items-center text-[10px] border-t border-outline-dark/30 pt-3 font-label">
            <span className="text-[#a0a0b8]">DIR: RICARDO SOSA</span>
            <span className="text-primary font-bold tracking-widest">ELITE_TIER</span>
          </div>
        </div>

        {/* Red Alert / Action Required Card */}
        <div className="bg-surface-dark border border-red-500/40 p-6 rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.05)] relative overflow-hidden group">
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] font-label">Acción Requerida</span>
          <div className="flex items-center gap-4 mt-3">
            <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center text-red-500 border border-red-500/30 animate-pulse">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xl font-headline font-bold text-white leading-none">Artes y Cultura</p>
              <p className="text-xs text-[#9494b8] mt-1.5 font-semibold">14 alertas críticas pendientes</p>
            </div>
          </div>
          <button 
            onClick={() => onOpenReportModal()}
            className="mt-6 w-full py-2 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black rounded uppercase tracking-[0.2em] transition-all duration-300 font-label"
          >
            Emitir Intervención
          </button>
        </div>

      </section>

      {/* Main Charts area */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Progress List */}
        <div className="lg:col-span-7 bg-[#161625]/80 backdrop-blur-md p-8 rounded-xl border border-outline-dark/30 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-headline font-bold text-white uppercase tracking-tight">Avance Operativo</h3>
                <p className="text-xs text-[#a0a0b8] font-sans">Estado de planificaciones por núcleo académico.</p>
              </div>
              <button 
                onClick={triggerJsonDownload}
                className="text-secondary hover:text-white border border-secondary/30 hover:border-secondary px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest font-label transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Descargar JSON
              </button>
            </div>

            <div className="space-y-6">
              <div className="group">
                <div className="flex justify-between text-xs mb-2 font-bold tracking-wider font-label">
                  <span className="text-[#e0e0ed]">CIENCIAS EXACTAS</span>
                  <span className="text-secondary">98%</span>
                </div>
                <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full w-[98%] shadow-[0_0_10px_rgba(0,243,255,0.7)]"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between text-xs mb-2 font-bold tracking-wider font-label">
                  <span className="text-[#e0e0ed]">HUMANIDADES</span>
                  <span className="text-primary">82%</span>
                </div>
                <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full w-[82%] shadow-[0_0_10px_rgba(255,45,120,0.7)]"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between text-xs mb-2 font-bold tracking-wider font-label">
                  <span className="text-[#e0e0ed]">IDIOMAS</span>
                  <span className="text-primary/80">75%</span>
                </div>
                <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden">
                  <div className="bg-primary/80 h-full rounded-full w-[75%]"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between text-xs mb-2 font-bold tracking-wider font-label">
                  <span className="text-[#e0e0ed]">EDUCACIÓN FÍSICA</span>
                  <span className="text-primary/60">68%</span>
                </div>
                <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden">
                  <div className="bg-primary/60 h-full rounded-full w-[68%]"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between text-xs mb-2 font-bold tracking-wider text-red-500 font-label">
                  <span>ARTES Y CULTURA</span>
                  <span className="neon-text-pink">52%</span>
                </div>
                <div className="w-full bg-red-500/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full w-[52%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Radar Spider Chart simulation */}
        <div className="lg:col-span-5 bg-[#161625]/80 backdrop-blur-md p-8 rounded-xl border border-outline-dark/30 relative overflow-hidden flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-headline font-bold text-white uppercase tracking-tight">Vectores de Gestión</h3>
            <div className="flex gap-4 mt-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_5px_#00f3ff]"></span>
                <span className="text-[10px] font-bold text-[#a0a0b8] uppercase font-label">Exactas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_5px_#ff2d78]"></span>
                <span className="text-[10px] font-bold text-[#a0a0b8] uppercase font-label">Artes</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-square max-w-[240px] mx-auto my-6 flex items-center justify-center">
            {/* Background geometric grid */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
              <polygon fill="none" points="50,5 95,50 50,95 5,50" stroke="#00f3ff" strokeWidth="0.5"></polygon>
              <polygon fill="none" points="50,20 80,50 50,80 20,50" stroke="#00f3ff" strokeWidth="0.5"></polygon>
              <polygon fill="none" points="50,35 65,50 50,65 35,50" stroke="#00f3ff" strokeWidth="0.5"></polygon>
              <line stroke="#00f3ff" strokeWidth="0.5" x1="50" x2="50" y1="5" y2="95"></line>
              <line stroke="#00f3ff" strokeWidth="0.5" x1="5" x2="95" y1="50" y2="50"></line>
            </svg>
            
            {/* Vector for Ciencias Exactas */}
            <svg className="absolute inset-0 w-full h-full text-secondary" viewBox="0 0 100 100">
              <polygon 
                fill="currentColor" 
                fillOpacity="0.1" 
                points="50,11 88,50 50,84 16,50" 
                stroke="currentColor" 
                strokeWidth="1.5"
                style={{ filter: 'drop-shadow(0 0 2px rgba(0, 243, 255, 0.4))' }}
              />
            </svg>

            {/* Vector for Artes */}
            <svg className="absolute inset-0 w-full h-full text-primary" viewBox="0 0 100 100">
              <polygon 
                fill="currentColor" 
                fillOpacity="0.25" 
                points="50,42 64,50 50,66 33,50" 
                stroke="currentColor" 
                strokeWidth="1.5"
                style={{ filter: 'drop-shadow(0 0 3px rgba(255, 45, 120, 0.5))' }}
                className="radar-line animate-pulse"
              />
            </svg>

            <div className="absolute -top-3 text-[9px] font-bold text-[#a0a0b8] uppercase tracking-widest font-label">Puntualidad</div>
            <div className="absolute -right-3 text-[9px] font-bold text-[#a0a0b8] uppercase tracking-widest rotate-90 font-label">Contenido</div>
            <div className="absolute -bottom-3 text-[9px] font-bold text-[#a0a0b8] uppercase tracking-widest font-label">Digitalización</div>
            <div className="absolute -left-3 text-[9px] font-bold text-[#a0a0b8] uppercase tracking-widest -rotate-90 font-label">Recursos</div>
          </div>

          <div className="bg-surface-dark/50 p-4 rounded border border-outline-dark/30">
            <p className="text-[11px] leading-relaxed text-[#a0a0b8] font-mono">
              <span className="text-secondary font-bold">INFO_CORE:</span> Desviación crítica detectada en <span className="text-primary font-bold">Artes</span>. La firma digital presenta un retraso de 4.2 unidades sobre el umbral institucional.
            </p>
          </div>

        </div>

      </section>

      {/* Rankings Interactive Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-xl font-headline font-bold text-white uppercase tracking-tight">
            Ranking de Desempeño Operativo
          </h3>
          
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
            <span className="text-[10px] text-[#a0a0b8] font-bold uppercase tracking-widest font-label">Métrica:</span>
            <div className="flex p-0.5 bg-surface-dark border border-outline-dark rounded-lg">
              <button 
                onClick={() => setMetricTab('eficiencia')}
                className={`text-[9px] font-black uppercase px-3 py-1 rounded transition-all ${
                  metricTab === 'eficiencia' 
                    ? 'bg-secondary text-background-dark shadow-[0_0_5px_rgba(0,243,255,0.7)]' 
                    : 'text-[#a0a0b8] hover:text-white'
                }`}
              >
                Eficiencia
              </button>
              <button 
                onClick={() => setMetricTab('volumen')}
                className={`text-[9px] font-black uppercase px-3 py-1 rounded transition-all ${
                  metricTab === 'volumen' 
                    ? 'bg-secondary text-background-dark shadow-[0_0_5px_rgba(0,243,255,0.7)]' 
                    : 'text-[#a0a0b8] hover:text-white'
                }`}
              >
                Volumen
              </button>
            </div>
          </div>
        </div>

        {/* Live Search and interactive table */}
        <div className="bg-surface-dark/50 border border-outline-dark rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-outline-dark bg-[#121217] flex items-center justify-between">
            <div className="relative w-full max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-[#a0a0b8]" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar departamento..."
                className="w-full bg-background-dark/80 border border-outline-dark rounded-xl py-1.5 pl-9 pr-4 text-xs text-[#e0e0ed] placeholder:text-[#a0a0b8]/40 focus:ring-1 focus:ring-secondary focus:border-secondary focus:outline-none"
              />
            </div>
            
            <span className="text-[10px] font-mono text-secondary tracking-widest">
              RECORD COUNT: {filteredStats.length} DEPARTMENTS
            </span>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-[#161625] text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em] font-label border-b border-outline-dark">
              <tr>
                <th className="px-6 py-4">Departamento</th>
                <th className="px-6 py-4">Planes</th>
                <th className="px-6 py-4">Avance</th>
                <th className="px-6 py-4 text-center">Alertas</th>
                <th className="px-6 py-4">Latencia</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-dark/30 text-sm">
              {filteredStats.map((stat, idx) => (
                <tr 
                  key={stat.name} 
                  className={`hover:bg-[#ff2d78]/5 transition-all group ${
                    stat.alertas === 'Critical' ? 'bg-red-500/5 hover:bg-red-500/10' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded border flex items-center justify-center font-bold text-xs ${
                        stat.alertas === 'Critical' 
                          ? 'bg-red-500/20 text-red-500 border-red-500/30'
                          : idx === 0
                          ? 'bg-secondary/15 text-secondary border-secondary/30 group-hover:neon-text-cyan'
                          : 'bg-primary/10 text-primary border-primary/30'
                      }`}>
                        {idx + 1}
                      </div>
                      <span className="font-bold text-[#e0e0ed] tracking-wide uppercase text-xs font-headline">
                        {stat.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-[#a0a0b8]">{stat.planes}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold ${idx === 0 ? 'text-secondary' : stat.avance < 60 ? 'text-red-500' : 'text-primary'}`}>
                        {stat.avance}%
                      </span>
                      <div className="flex-1 max-w-[120px] bg-slate-800 h-1 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${idx === 0 ? 'bg-secondary' : stat.avance < 60 ? 'bg-red-500' : 'bg-primary'}`} 
                          style={{ width: `${stat.avance}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] border font-black uppercase ${
                      stat.alertas === 'Cleared'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : stat.alertas === 'Critical'
                        ? 'bg-red-500/20 text-white border-red-500/40 animate-pulse shadow-[0_0_10px_rgba(255,0,85,0.4)]'
                        : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    }`}>
                      {stat.alertas === 'Cleared' ? 'Cleared' : stat.alertas === 'Critical' ? `${stat.alertCount} CRITICAL` : `${stat.alertCount} PENDING`}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#a0a0b8] font-mono text-xs">{stat.latencia}</td>
                  <td className="px-6 py-4">
                    {stat.alertas === 'Critical' ? (
                      <button 
                        onClick={() => handleIntervene(stat.name)}
                        className="text-primary hover:neon-text-pink font-black text-[10px] uppercase tracking-widest font-label duration-300"
                      >
                        INTERVENE_NOW
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleDetailView(stat)}
                        className="text-secondary hover:text-white font-black text-[10px] uppercase tracking-widest font-label duration-300"
                      >
                        Detail_View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bg-[#121217] px-6 py-4 flex justify-between items-center text-xs text-[#a0a0b8] font-label">
            <p>System_Nodes: 5/12 Operational</p>
            <div className="flex gap-2">
              <button className="p-1 px-2 border border-outline-dark rounded hover:bg-surface-dark transition-colors text-white">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1 px-2 border border-outline-dark rounded hover:bg-surface-dark transition-colors text-secondary">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Detail Modal Simulation */}
      {selectedDeptInfo && (
        <div className="fixed inset-0 bg-background-dark/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface-dark border border-secondary p-8 rounded-xl max-w-md w-full relative neon-border-glow-cyan">
            <h3 className="text-2xl font-headline font-black text-white mb-2 uppercase tracking-tighter">
              Departamento: {selectedDeptInfo.name.toUpperCase()}
            </h3>
            <p className="text-xs text-secondary tracking-widest font-mono uppercase mb-6">
              Status ID: OK_STABLE_INTEGRAL
            </p>

            <div className="space-y-4">
              <div className="flex justify-between border-b border-outline-dark/30 py-2">
                <span className="text-xs text-[#a0a0b8]">Planes Compilados:</span>
                <span className="font-bold text-white">{selectedDeptInfo.planes}</span>
              </div>
              <div className="flex justify-between border-b border-outline-dark/30 py-2">
                <span className="text-xs text-[#a0a0b8]">Avance Académico:</span>
                <span className="font-bold text-secondary">{selectedDeptInfo.avance}%</span>
              </div>
              <div className="flex justify-between border-b border-outline-dark/30 py-2">
                <span className="text-xs text-[#a0a0b8]">Alerta State:</span>
                <span className="font-bold text-[#e0e0ed]">{selectedDeptInfo.alertas}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-xs text-[#a0a0b8]">Latencia Observada:</span>
                <span className="font-bold text-primary font-mono">{selectedDeptInfo.latencia}</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedDeptInfo(null)}
              className="mt-8 w-full py-3 bg-secondary text-background-dark font-black rounded-lg hover:shadow-[0_0_15px_#00f3ff] transition-all uppercase tracking-widest font-label"
            >
              Cerrar Detalle
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
