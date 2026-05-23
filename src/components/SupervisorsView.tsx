import React, { useState, useMemo } from 'react';
import { SupervisorPerf } from '../types';
import { Download, Calendar, ArrowDown, ArrowUp, Award, ListFilter, Search, UserCheck, ShieldCheck, Shuffle, X, Grid, Info } from 'lucide-react';

interface SupervisorsViewProps {
  supervisores: SupervisorPerf[];
  onReassignWorkload: (fromId: string, toId: string, amount: number) => void;
}

export default function SupervisorsView({ supervisores, onReassignWorkload }: SupervisorsViewProps) {
  // Filters & State
  const [dateRange, setDateRange] = useState('Oct 01 - Oct 31, 2023');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [searchSupervisor, setSearchSupervisor] = useState('');
  
  // Sorting state: 'efficiency_desc' | 'efficiency_asc' | 'pending_desc' | 'assigned_desc'
  const [sortOption, setSortOption] = useState<'efficiency_desc' | 'efficiency_asc' | 'pending_desc'>('efficiency_desc');

  // Workload re-assign Modal state
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [reassignFrom, setReassignFrom] = useState<SupervisorPerf | null>(null);
  const [reassignToId, setReassignToId] = useState('');
  const [reassignAmount, setReassignAmount] = useState(1);
  const [reassignSuccess, setReassignSuccess] = useState('');

  // Filtering + Sorting lists
  const processedSupervisors = useMemo(() => {
    let list = [...supervisores];

    // search filter
    if (searchSupervisor.trim() !== '') {
      const q = searchSupervisor.toLowerCase().trim();
      list = list.filter(s => s.nombre.toLowerCase().includes(q));
    }

    // sorting
    list.sort((a, b) => {
      if (sortOption === 'efficiency_desc') return b.eficiencia - a.eficiencia;
      if (sortOption === 'efficiency_asc') return a.eficiencia - b.eficiencia;
      if (sortOption === 'pending_desc') return b.pendientes - a.pendientes;
      return 0;
    });

    return list;
  }, [supervisores, searchSupervisor, sortOption]);

  const topPerformanceLeader = useMemo(() => {
    if (supervisores.length === 0) return null;
    return [...supervisores].sort((a, b) => b.eficiencia - a.eficiencia)[0];
  }, [supervisores]);

  const handleOpenReassignModal = (supervisor: SupervisorPerf) => {
    if (supervisor.pendientes === 0) {
      alert(`El supervisor ${supervisor.nombre} no tiene alertas o planificaciones pendientes.`);
      return;
    }
    setReassignFrom(supervisor);
    setReassignToId('');
    setReassignAmount(1);
    setReassignSuccess('');
    setShowReassignModal(true);
  };

  const handleExecuteReassignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reassignFrom || !reassignToId) return;

    if (reassignAmount < 1 || reassignAmount > reassignFrom.pendientes) {
      alert(`Cantidad inválida. Ingrese un valor entre 1 y ${reassignFrom.pendientes}.`);
      return;
    }

    onReassignWorkload(reassignFrom.id, reassignToId, reassignAmount);
    setReassignSuccess(`¡Listo! Se reasignaron ${reassignAmount} planificaciones de forma exitosa.`);
    
    setTimeout(() => {
      setShowReassignModal(false);
      setReassignFrom(null);
      setReassignToId('');
    }, 2000);
  };

  return (
    <div className="absolute-fade-in space-y-8 pb-12">
      
      {/* Filters Area */}
      <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-xs">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
            {/* Date range picker simulation */}
            <div className="flex-1 sm:flex-initial">
              <label htmlFor="date-range-input" className="block text-[10px] font-bold text-gray-400 mb-1.5 uppercase tracking-wide">
                Rango de Fechas
              </label>
              <div className="flex items-center gap-2 bg-[#f0f3ff] border border-transparent hover:bg-white hover:border-blue-300 px-3 py-1.5 rounded-lg transition-all">
                <Calendar className="w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  id="date-range-input"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="bg-transparent border-none text-xs font-semibold text-gray-600 focus:outline-none p-0 w-36 outline-none"
                />
              </div>
            </div>

            {/* Department selector */}
            <div className="flex-1 sm:flex-initial">
              <label htmlFor="dept-filter-select" className="block text-[10px] font-bold text-gray-400 mb-1.5 uppercase tracking-wide">
                Departamento Académico
              </label>
              <select
                id="dept-filter-select"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="bg-[#f0f3ff] hover:bg-white border hover:border-blue-300 text-xs font-semibold text-gray-600 px-3 py-2 rounded-lg outline-none focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value="All Departments">All Departments</option>
                <option value="Academic Affairs">Academic Affairs</option>
                <option value="Operational Support">Operational Support</option>
                <option value="Human Resources">Human Resources</option>
              </select>
            </div>

            {/* Live Supervisor Search Input inside Filter Block */}
            <div className="flex-1 sm:flex-initial">
              <label htmlFor="supervisor-search-field" className="block text-[10px] font-bold text-[#737783] mb-1.5 uppercase tracking-wide">
                Filtrar Supervisor
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="supervisor-search-field"
                  placeholder="Buscar supervisor..."
                  value={searchSupervisor}
                  onChange={(e) => setSearchSupervisor(e.target.value)}
                  className="bg-[#f0f3ff] hover:bg-white border border-transparent hover:border-blue-300 py-1.5 pl-3 pr-8 rounded-lg text-xs font-semibold focus:bg-white focus:outline-none text-gray-700 outline-none w-full"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => alert("Reporte de Desempeño consolidado guardado en cola de descargas.")}
            className="w-full xl:w-auto bg-[#00346f] hover:bg-[#00224d] text-white text-xs font-bold px-5 py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            Descargar Reporte de Desempeño Detallado
          </button>
        </div>
      </section>

      {/* KPI Performance Metrics row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Average Resolution Time</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-2xl font-extrabold text-[#111c2d]">4.2 hrs</h3>
            <span className="text-emerald-600 font-bold text-xs flex items-center shrink-0">
              <ArrowDown className="w-3.5 h-3.5" />
              12% vs mes anterior
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Overall Resolution Rate</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-2xl font-extrabold text-[#111c2d]">94.8%</h3>
            <span className="text-emerald-600 font-bold text-xs flex items-center shrink-0">
              <ArrowUp className="w-3.5 h-3.5" />
              2.4%
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Total Alerts Processed</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-2xl font-extrabold text-[#111c2d]">1,284</h3>
            <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest pl-1">Este mes</span>
          </div>
        </div>

        <div className="bg-[#e7eeff] p-6 rounded-xl border border-[#00346f]/10 shadow-sm">
          <p className="text-[11px] font-bold text-[#00346f] uppercase tracking-wider mb-2">Pending Alerts</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-2xl font-extrabold text-[#00346f]">62 Casos</h3>
            <span className="text-[#004a99] font-extrabold text-[10px] uppercase tracking-wider">Flujo crítico</span>
          </div>
        </div>
      </section>

      {/* Main Content Area Bento structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Charts Column (Left) */}
        <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          
          {/* Chart donut mock card */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <h3 className="font-display font-extrabold text-sm text-[#111c2d] mb-6">Alert Resolution Distribution</h3>
            <div className="relative h-48 flex items-center justify-center p-2">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="56"
                  fill="transparent"
                  className="stroke-gray-100"
                  strokeWidth="12"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="56"
                  fill="transparent"
                  className="stroke-[#00346f]"
                  strokeWidth="12"
                  strokeDasharray="351.8" // 2 * PI * 56
                  strokeDashoffset={351.8 - (351.8 * 94) / 100}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-extrabold text-gray-800">94%</span>
                <span className="text-[9px] text-gray-400 font-black uppercase">Resuelto</span>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center gap-6 text-xs font-semibold border-t border-gray-50 pt-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00346f]" />
                <span className="text-gray-500">Resuelto (1,222)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-100" />
                <span className="text-gray-500">Pendiente (62)</span>
              </div>
            </div>
          </div>

          {/* Top Performer Card */}
          {topPerformanceLeader && (
            <div className="bg-gradient-to-br from-[#00346f] to-[#00224d] p-6 rounded-xl shadow-md text-white flex flex-col justify-between h-48 relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider w-max">
                  <Award className="w-3 h-3 text-yellow-300" />
                  Supervisor Destacado
                </div>
                <p className="font-display text-xl font-extrabold mt-3">{topPerformanceLeader.nombre}</p>
                <p className="text-xs text-blue-100 leading-snug mt-1 opacity-90">
                  {topPerformanceLeader.eficiencia}% Tasa de efectividad acumulada sobre {topPerformanceLeader.asignadas} alertas delegadas.
                </p>
              </div>
              <span className="absolute -right-6 -bottom-6 text-white/5 font-display text-9xl font-black select-none pointer-events-none">
                ★
              </span>
            </div>
          )}
        </section>

        {/* Supervisor Metrics Table (Right) */}
        <section className="col-span-12 lg:col-span-7 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-6 py-5 bg-gray-50/75 border-b border-gray-100 flex justify-between items-center flex-wrap gap-3">
              <h3 className="font-display font-extrabold text-sm text-[#111c2d]">Desempeño de Supervisores</h3>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSortOption(sortOption === 'efficiency_desc' ? 'efficiency_asc' : 'efficiency_desc')}
                  className="text-[#004a99] font-bold flex items-center gap-1 cursor-pointer bg-white border border-gray-100 py-1 px-3 rounded shadow-xs"
                >
                  <ListFilter className="w-3.5 h-3.5" />
                  Sort Eficiencia: {sortOption === 'efficiency_desc' ? 'Descendente' : 'Ascendente'}
                </button>
                <button
                  type="button"
                  onClick={() => setSortOption('pending_desc')}
                  className="text-gray-500 font-semibold hover:text-black hover:border-black bg-white border border-gray-100 py-1 px-3 rounded shadow-xs cursor-pointer"
                >
                  Pendientes altos
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 text-[#737783] text-[10px] font-bold uppercase tracking-wider border-b border-gray-100">
                    <th className="px-6 py-3">Supervisor</th>
                    <th className="px-4 py-3 text-center">Asignadas</th>
                    <th className="px-4 py-3 text-center">Resueltas</th>
                    <th className="px-4 py-3 text-center">Pendientes</th>
                    <th className="px-6 py-3 text-right">Eficiencia Curricular</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {processedSupervisors.map((sup) => (
                    <tr 
                      key={sup.id} 
                      className="hover:bg-[#dee8ff]/10 transition-colors group"
                      title="Click para balancear carga de trabajo"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#e7eeff] text-primary flex items-center justify-center font-bold text-[10px] shadow-xs shrink-0">
                            {sup.iniciales}
                          </div>
                          <div>
                            <span className="font-semibold text-gray-800 block">{sup.nombre}</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase">Delegado Técnico</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center font-bold text-gray-600">{sup.asignadas}</td>
                      <td className="px-4 py-4 text-center font-bold text-emerald-600">{sup.resueltas}</td>
                      <td className="px-4 py-4 text-center">
                        {sup.pendientes > 0 ? (
                          <button
                            type="button"
                            onClick={() => handleOpenReassignModal(sup)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 px-2 py-0.5 rounded font-black cursor-pointer border border-red-200"
                            title="Reasignar estas planificaciones retrasadas"
                          >
                            {sup.pendientes} ⇅
                          </button>
                        ) : (
                          <span className="text-gray-300 font-semibold">0</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-20 bg-gray-100 h-2 rounded-full overflow-hidden hidden sm:block">
                            <div 
                              className="bg-[#00346f] h-full transition-all duration-750" 
                              style={{ width: `${sup.eficiencia}%` }}
                            />
                          </div>
                          <span className="font-extrabold text-[#00346f]">{sup.eficiencia}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="p-4 border-t border-gray-100 text-center bg-gray-50/50">
            <span className="text-[10px] text-gray-400 font-medium">
              *Los supervisores con planificaciones pendientes se pueden balancear haciendo click en su botón de pendientes.
            </span>
          </div>
        </section>
      </div>

      {/* Reassignment overlay modal */}
      {showReassignModal && reassignFrom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200 animate-fade-in">
            <div className="p-5 bg-[#f0f3ff] border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-display font-extrabold text-sm text-[#00346f] flex items-center gap-1.5">
                <Shuffle className="w-4.5 h-4.5 text-[#004a99]" />
                Balancear Carga Académica
              </h3>
              <button 
                type="button" 
                onClick={() => setShowReassignModal(false)}
                className="text-gray-400 hover:text-red-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExecuteReassignment}>
              <div className="p-6 space-y-4">
                {reassignSuccess ? (
                  <div className="bg-emerald-50 text-emerald-800 p-4 rounded-lg text-xs font-semibold text-center mt-2 border border-emerald-100 flex flex-col items-center gap-2">
                    <ShieldCheck className="w-8 h-8 text-emerald-600" />
                    {reassignSuccess}
                  </div>
                ) : (
                  <>
                    <div className="bg-[#f0f3ff]/40 p-4 rounded-lg border border-gray-100 text-xs text-gray-600 leading-relaxed mb-4">
                      Reasigne alertas pendientes del supervisor <strong className="text-[#00346f] block">{reassignFrom.nombre}</strong>hacia otro supervisor con menor carga de trabajo para reducir los cuellos de botella del distrito.
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] text-gray-400 font-black uppercase tracking-wider block mb-1">Carga Actual</label>
                        <p className="text-xs font-bold text-gray-700">{reassignFrom.pendientes} planificaciones pendientes</p>
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-400 font-black uppercase tracking-wider block mb-1">Eficiencia del Supervisor</label>
                        <p className="text-xs font-bold text-gray-700">{reassignFrom.eficiencia}%</p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="reassign-amt-input" className="block text-[10px] text-gray-400 font-black uppercase">
                        Cantidad a transferir
                      </label>
                      <input
                        type="number"
                        id="reassign-amt-input"
                        min={1}
                        max={reassignFrom.pendientes}
                        value={reassignAmount}
                        onChange={(e) => setReassignAmount(parseInt(e.target.value) || 1)}
                        className="w-full bg-white border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#00346f] outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="reassign-target-select" className="block text-[10px] text-gray-400 font-black uppercase">
                        Seleccione Supervisor Destino
                      </label>
                      <select
                        id="reassign-target-select"
                        value={reassignToId}
                        onChange={(e) => setReassignToId(e.target.value)}
                        className="w-full bg-[#f0f3ff] border border-gray-200 rounded p-2 text-xs outline-none focus:bg-white text-gray-700 font-bold"
                        required
                      >
                        <option value="">-- Seleccionar --</option>
                        {supervisores
                          .filter(s => s.id !== reassignFrom.id)
                          .map(s => (
                            <option key={s.id} value={s.id}>
                              {s.nombre} ({s.pendientes} pendientes, {s.eficiencia}% ef.)
                            </option>
                          ))}
                      </select>
                    </div>
                  </>
                )}
              </div>

              {!reassignSuccess && (
                <div className="p-4 bg-gray-50 flex justify-end gap-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowReassignModal(false)}
                    className="px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-100 rounded transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#00346f] hover:bg-primary-hover text-white text-xs font-bold rounded transition-all shadow-sm active:scale-95"
                  >
                    Confirmar Transmisión (Carga)
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
