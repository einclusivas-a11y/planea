import { useState, useMemo } from 'react';
import { Escalamiento } from '../types';
import { Search, Filter, RefreshCw, Download, ChevronLeft, ChevronRight, Eye, CheckCircle2, AlertOctagon, HelpCircle, X, Check, Clock } from 'lucide-react';

interface HistoryViewProps {
  escalamientos: Escalamiento[];
  onUpdateEscalationStatus: (id: string, newStatus: 'PENDIENTE' | 'EN PROCESO' | 'RESUELTO') => void;
  onUpdateEscalationNotes: (id: string, notes: string) => void;
}

export default function HistoryView({ escalamientos, onUpdateEscalationStatus, onUpdateEscalationNotes }: HistoryViewProps) {
  // Filters
  const [selectedDept, setSelectedDept] = useState('Todos los departamentos');
  const [selectedPriority, setSelectedPriority] = useState('Cualquier prioridad');
  const [selectedStatus, setSelectedStatus] = useState('Cualquier estado');
  const [searchText, setSearchText] = useState('');

  // Pagination & limits
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const [visibleLimit, setVisibleLimit] = useState(4); // "Cargar más registros" increases of visibility limit

  // Detailed view drawer slide-over
  const [detailedEscalation, setDetailedEscalation] = useState<Escalamiento | null>(null);
  const [editedNotes, setEditedNotes] = useState('');

  // Extract unique departments for filter dropdown
  const uniqueDepts = useMemo(() => {
    const depts = new Set<string>();
    escalamientos.forEach(e => depts.add(e.departamento));
    return Array.from(depts);
  }, [escalamientos]);

  // Filter logic
  const filteredEscalamientos = useMemo(() => {
    return escalamientos.filter(e => {
      const matchDept = selectedDept === 'Todos los departamentos' || e.departamento === selectedDept;
      
      let matchPriority = true;
      if (selectedPriority !== 'Cualquier prioridad') {
        matchPriority = e.prioridad === selectedPriority;
      }

      let matchStatus = true;
      if (selectedStatus !== 'Cualquier estado') {
        matchStatus = e.estado === selectedStatus;
      }

      const query = searchText.toLowerCase().trim();
      const matchSearch = query === '' || 
        e.departamento.toLowerCase().includes(query) ||
        e.supervisor.toLowerCase().includes(query) ||
        (e.temaPlan && e.temaPlan.toLowerCase().includes(query));

      return matchDept && matchPriority && matchStatus && matchSearch;
    });
  }, [escalamientos, selectedDept, selectedPriority, selectedStatus, searchText]);

  // Paginated records list
  const paginatedEscalamientos = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredEscalamientos.slice(startIdx, startIdx + visibleLimit);
  }, [filteredEscalamientos, currentPage, visibleLimit]);

  const totalPages = Math.ceil(filteredEscalamientos.length / itemsPerPage);

  const resetFilters = () => {
    setSelectedDept('Todos los departamentos');
    setSelectedPriority('Cualquier prioridad');
    setSelectedStatus('Cualquier estado');
    setSearchText('');
    setCurrentPage(1);
    setVisibleLimit(4);
  };

  const handleOpenDetail = (esc: Escalamiento) => {
    setDetailedEscalation(esc);
    setEditedNotes(esc.observaciones || '');
  };

  const handleSaveNotes = () => {
    if (!detailedEscalation) return;
    onUpdateEscalationNotes(detailedEscalation.id, editedNotes);
    setDetailedEscalation({
      ...detailedEscalation,
      observaciones: editedNotes
    });
    alert("Observación guardada con éxito en el expediente del escalamiento.");
  };

  const handleExportGlobal = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["ID,Fecha,Departamento,Retraso,Prioridad,Supervisor,Estado,Observaciones"].join(",") + "\n"
      + escalamientos.map(e => `"${e.id}","${e.fecha} ${e.hora}","${e.departamento}","${e.retraso}","${e.prioridad}","${e.supervisor}","${e.estado}","${e.observaciones || ''}"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Reporte_Escalamientos_Academico_PLANEA.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="absolute-fade-in space-y-8 pb-12">
      
      {/* Search and Action Bar header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
        <div className="relative w-full lg:max-w-md">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Buscar por departamento, supervisor o tema..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            id="history-search-input"
            className="w-full bg-[#f0f3ff]/60 border border-transparent rounded-full py-2 pl-10 pr-4 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00346f] transition-all text-[#111c2d]"
          />
        </div>

        <button
          type="button"
          onClick={handleExportGlobal}
          className="bg-white hover:bg-[#e7eeff] text-[#00346f] border-2 border-[#00346f] px-5 py-2 rounded-lg text-xs font-bold hover:opacity-95 active:scale-95 transition-all flex items-center gap-2 cursor-pointer self-stretch lg:self-auto justify-center"
        >
          <Download className="w-3.5 h-3.5" />
          Exportar Reporte Global
        </button>
      </div>

      {/* Filter Selector Panel */}
      <section className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-[#c2b6d3]/30 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <label htmlFor="dept-select" className="block text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-wide">
              Departamento
            </label>
            <select
              id="dept-select"
              value={selectedDept}
              onChange={(e) => { setSelectedDept(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#f0f3ff] border-b-2 border-[#00346f] border-t-0 border-x-0 text-xs font-medium py-2 px-1 focus:ring-0 focus:bg-white transition-all text-gray-700 outline-none rounded-t"
            >
              <option value="Todos los departamentos">Todos los departamentos</option>
              {uniqueDepts.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="priority-select" className="block text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-wide">
              Prioridad
            </label>
            <select
              id="priority-select"
              value={selectedPriority}
              onChange={(e) => { setSelectedPriority(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#f0f3ff] border-b-2 border-[#00346f] border-t-0 border-x-0 text-xs font-medium py-2 px-1 focus:ring-0 focus:bg-white transition-all text-gray-700 outline-none rounded-t"
            >
              <option value="Cualquier prioridad">Cualquier prioridad</option>
              <option value="CRÍTICA">CRÍTICA 🔴</option>
              <option value="ALTA">ALTA 🟡</option>
              <option value="MEDIA">MEDIA 🔵</option>
            </select>
          </div>

          <div>
            <label htmlFor="status-select" className="block text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-wide">
              Estado de Resolución
            </label>
            <select
              id="status-select"
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#f0f3ff] border-b-2 border-[#00346f] border-t-0 border-x-0 text-xs font-medium py-2 px-1 focus:ring-0 focus:bg-white transition-all text-gray-700 outline-none rounded-t"
            >
              <option value="Cualquier estado">Cualquier estado</option>
              <option value="PENDIENTE">PENDIENTE ⏳</option>
              <option value="EN PROCESO">EN PROCESO ⚙️</option>
              <option value="RESUELTO">RESUELTO ✅</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={resetFilters}
              className="flex-1 bg-[#00346f] text-white py-2 px-4 rounded text-xs font-bold hover:bg-[#00224d] transition-all cursor-pointer text-center"
            >
              Aplicar Filtros
            </button>
            <button
              type="button"
              onClick={resetFilters}
              title="Restaurar valores de búsqueda"
              className="p-2 border border-gray-200 text-gray-400 hover:text-[#004a99] hover:border-blue-300 rounded transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Primary Escalations Table */}
      <div className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
        
        {/* Pagination Controls header */}
        <div className="bg-gray-50/75 px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest font-sans">
            Mostrando {paginatedEscalamientos.length} de {filteredEscalamientos.length} registros filtrados
          </span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`p-1 rounded hover:bg-white transition-colors cursor-pointer ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'text-[#00346f]'}`}
              title="Página anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-gray-600">Página {currentPage} de {totalPages || 1}</span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage >= totalPages}
              className={`p-1 rounded hover:bg-white transition-colors cursor-pointer ${currentPage >= totalPages ? 'opacity-30 cursor-not-allowed' : 'text-[#00346f]'}`}
              title="Siguiente página"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Table body */}
        <div className="overflow-x-auto">
          {filteredEscalamientos.length === 0 ? (
            <div className="p-12 text-center text-gray-400 font-medium">
              No se encontraron alertas o escalamientos para el criterio especificado.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 font-bold text-[11px] uppercase tracking-wider border-b border-gray-100">
                  <th className="px-6 py-4 font-extrabold">Fecha del Suceso</th>
                  <th className="px-6 py-4 font-extrabold">Departamento Académico</th>
                  <th className="px-6 py-4 font-extrabold">Fuga / Retraso</th>
                  <th className="px-6 py-4 font-extrabold">Clasificación Prioritaria</th>
                  <th className="px-6 py-4 font-extrabold">Supervisor Asignado</th>
                  <th className="px-6 py-4 font-extrabold">Aprobación / Estado</th>
                  <th className="px-6 py-4 font-extrabold text-right">Ficha técnica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {paginatedEscalamientos.map((esc) => {
                  let priorityBadgeClass = 'bg-gray-100 text-gray-600';
                  if (esc.prioridad === 'CRÍTICA') priorityBadgeClass = 'bg-[#ffdad6] text-[#93000a] font-extrabold border border-red-200';
                  if (esc.prioridad === 'ALTA') priorityBadgeClass = 'bg-amber-100 text-amber-800 font-extrabold border border-amber-200';
                  if (esc.prioridad === 'MEDIA') priorityBadgeClass = 'bg-blue-100 text-[#004a99] font-extrabold';

                  let statusBadgeClass = 'bg-gray-100 text-gray-600';
                  if (esc.estado === 'PENDIENTE') statusBadgeClass = 'bg-blue-50 text-[#00346f] border border-blue-200';
                  if (esc.estado === 'EN PROCESO') statusBadgeClass = 'bg-slate-100 text-slate-700 border border-slate-300';
                  if (esc.estado === 'RESUELTO') statusBadgeClass = 'bg-emerald-50 text-emerald-800 border border-emerald-300';

                  return (
                    <tr 
                      key={esc.id} 
                      className="hover:bg-blue-50/20 transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-gray-800">{esc.fecha}</span>
                          <span className="text-[10px] text-gray-400 font-medium">{esc.hora}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 font-bold text-[#00346f] text-xs">
                        {esc.departamento}
                        {esc.temaPlan && (
                          <span className="block text-[10px] text-gray-400 font-medium mt-0.5">{esc.temaPlan}</span>
                        )}
                      </td>
                      <td className="px-6 py-5 text-xs text-gray-600 font-black">{esc.retraso}</td>
                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase font-sans tracking-wide ${priorityBadgeClass}`}>
                          {esc.prioridad === 'CRÍTICA' && (
                            <AlertOctagon className="w-3.5 h-3.5 mr-1" />
                          )}
                          {esc.prioridad}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 bg-[#d8e3fb] text-[#00346f] rounded-full flex items-center justify-center font-bold text-[11px] shadow-xs">
                            {esc.supervisorIniciales}
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{esc.supervisor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide inline-block ${statusBadgeClass}`}>
                          {esc.estado}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-1.5 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(esc)}
                            title="Ver expediente detallado"
                            className="p-1.5 text-[#00346f] hover:bg-[#e7eeff] hover:text-[#00224d] rounded transition-all cursor-pointer"
                          >
                            <Eye className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Load More Button */}
        {visibleLimit < filteredEscalamientos.length && (
          <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
            <button
              type="button"
              onClick={() => setVisibleLimit(prev => prev + 4)}
              className="text-xs font-bold text-[#004a99] hover:underline cursor-pointer flex items-center justify-center gap-1.5 mx-auto"
            >
              Cargar más registros de la bitácora
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            </button>
          </div>
        )}
      </div>

      {/* Contextual Insights Section at Bottom */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#00346f] text-white p-6 rounded-xl shadow-md flex items-center gap-5">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <AlertOctagon className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-blue-100 text-xs font-bold uppercase tracking-wider">Escalamientos Activos</p>
            <p className="font-display text-xl font-extrabold">12 Casos de Alerta</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100 flex items-center gap-5">
          <div className="w-12 h-12 bg-[#dee8ff] text-[#00346f] rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Tiempo Promedio</p>
            <p className="font-display text-xl font-extrabold text-[#111c2d]">1.8 Días hábiles</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100 flex items-center gap-5">
          <div className="w-12 h-12 bg-[#dee8ff] text-[#00346f] rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Resolución Semanal</p>
            <p className="font-display text-xl font-extrabold text-[#111c2d]">92% Efectividad</p>
          </div>
        </div>
      </section>

      {/* Slide-over custom detailed Drawer / Modal for Expedition Details */}
      {detailedEscalation && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/40 backdrop-blur-xs transition-opacity animate-fade-in">
          <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl justify-between">
            <div>
              {/* Drawer Header */}
              <div className="p-6 bg-[#f0f3ff] border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h3 className="font-display font-extrabold text-sm text-[#00346f] uppercase tracking-wider">Expediente {detailedEscalation.id}</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase leading-none mt-1">PLANEA Académico</p>
                </div>
                <button 
                  type="button" 
                  onClick={() => setDetailedEscalation(null)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body content */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Departamento</span>
                  <p className="text-sm font-bold text-[#00346f] mt-0.5">{detailedEscalation.departamento}</p>
                  {detailedEscalation.temaPlan && (
                    <p className="text-xs text-gray-600 font-semibold italic mt-1 bg-gray-50 p-2.5 rounded border-l-2 border-primary">
                      Tema en conflicto: "{detailedEscalation.temaPlan}"
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Días Acumulados</span>
                    <p className="text-xs font-black text-[#ba1a1a] mt-0.5">{detailedEscalation.retraso}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Clasificación</span>
                    <span className="inline-block px-2 py-0.5 mt-0.5 bg-red-100 text-red-800 text-[10px] font-black uppercase rounded">
                      {detailedEscalation.prioridad}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div>
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Supervisor Responsable</span>
                  <div className="flex items-center gap-3 mt-1 px-3 py-2 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-[#00346f] font-extrabold text-xs flex items-center justify-center">
                      {detailedEscalation.supervisorIniciales}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">{detailedEscalation.supervisor}</p>
                      <p className="text-[10px] text-gray-400 font-semibold uppercase">Delegado Técnico</p>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Canalizar / Cambiar Estado</span>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onUpdateEscalationStatus(detailedEscalation.id, 'PENDIENTE')}
                      className={`py-2 rounded text-[10px] font-bold text-center border transition-all cursor-pointer ${
                        detailedEscalation.estado === 'PENDIENTE' 
                          ? 'bg-blue-100 border-[#00346f] text-[#00346f]' 
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      Pendiente
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateEscalationStatus(detailedEscalation.id, 'EN PROCESO')}
                      className={`py-2 rounded text-[10px] font-bold text-center border transition-all cursor-pointer ${
                        detailedEscalation.estado === 'EN PROCESO' 
                          ? 'bg-slate-200 border-slate-600 text-slate-800' 
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      En Proceso
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateEscalationStatus(detailedEscalation.id, 'RESUELTO')}
                      className={`py-2 rounded text-[10px] font-bold text-center border transition-all cursor-pointer ${
                        detailedEscalation.estado === 'RESUELTO' 
                          ? 'bg-emerald-100 border-emerald-600 text-emerald-800' 
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      Resuelto
                    </button>
                  </div>
                </div>

                {/* Edit observations block */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">
                    Bitácora de Observaciones Técnicas
                  </span>
                  <textarea
                    id="edit-obs-textarea"
                    rows={4}
                    value={editedNotes}
                    onChange={(e) => setEditedNotes(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded p-3 text-xs focus:ring-[#00346f] focus:ring-2 focus:outline-none"
                    placeholder="Ingrese comentarios sobre llamadas, negociaciones con el docente o re-estructuración de metodologías..."
                  />
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="bg-[#00346f] text-white py-1 px-3 text-[10px] font-bold rounded cursor-pointer hover:bg-blue-900 transition-colors"
                  >
                    Guardar Observación
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom panel footer of detailed view */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-2">
              <button
                type="button"
                onClick={() => setDetailedEscalation(null)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 rounded text-xs font-bold transition-transform cursor-pointer text-center"
              >
                Cerrar Expediente
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
