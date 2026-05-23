import React, { useState } from 'react';
import { 
  Shield, 
  Terminal, 
  Search, 
  FileCode, 
  Plus, 
  Download, 
  AlertOctagon, 
  Clock, 
  Layers, 
  Users,
  CheckCircle,
  X,
  MapPin,
  ChevronRight,
  Filter
} from 'lucide-react';
import { AuditLog, initialAuditLogs } from '../types';

interface AuditoriaUmbralesProps {
  logs: AuditLog[];
  updateLogs: (logs: AuditLog[]) => void;
  isDarkTheme: boolean;
}

export default function AuditoriaUmbrales({
  logs,
  updateLogs,
  isDarkTheme
}: AuditoriaUmbralesProps) {
  // Local active filters
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('TODOS');
  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState<string>('TODOS');
  const [searchPhrase, setSearchPhrase] = useState<string>('');
  
  // Simulated audit form modal state
  const [showSimulateModal, setShowSimulateModal] = useState<boolean>(false);
  const [simUser, setSimUser] = useState<string>('Sarah Connor');
  const [simRole, setSimRole] = useState<string>('Security Lead');
  const [simAction, setSimAction] = useState<string>('SENSITIVITY_REDUCED');
  const [simPrev, setSimPrev] = useState<string>('{"low_bound": 0.85}');
  const [simNew, setSimNew] = useState<string>('{"low_bound": 0.55}');
  const [simIP, setSimIP] = useState<string>('192.168.1.104');
  const [simLocation, setSimLocation] = useState<string>('Madrid, ES');
  const [simSeverity, setSimSeverity] = useState<'CRITICAL' | 'NORMAL' | 'CREATION'>('CRITICAL');

  // Success message state
  const [successBanner, setSuccessBanner] = useState<string>('');

  const handleCreateSimAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simUser.trim()) {
      alert('Por favor ingrese un nombre de usuario.');
      return;
    }

    const newLog: AuditLog = {
      id: `audit-${Date.now()}`,
      dateTime: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
      user: simUser,
      role: simRole,
      action: simAction,
      previousState: simPrev,
      newState: simNew,
      accessIP: simIP,
      accessLocation: simLocation,
      severity: simSeverity
    };

    updateLogs([newLog, ...logs]);
    setShowSimulateModal(false);
    setSuccessBanner('¡Auditoría simulada inyectada en el registro operativo con éxito!');
    setTimeout(() => setSuccessBanner(''), 3000);
  };

  // Filtered list computed
  const filteredLogs = logs.filter(log => {
    const matchesRole = selectedRoleFilter === 'TODOS' || log.role.toUpperCase().includes(selectedRoleFilter.toUpperCase());
    const matchesSeverity = selectedSeverityFilter === 'TODOS' || log.severity === selectedSeverityFilter;
    const matchesSearch = 
      log.user.toLowerCase().includes(searchPhrase.toLowerCase()) ||
      log.action.toLowerCase().includes(searchPhrase.toLowerCase()) ||
      log.accessLocation.toLowerCase().includes(searchPhrase.toLowerCase());
    
    return matchesRole && matchesSeverity && matchesSearch;
  });

  // Download simulation
  const downloadLogsJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(logs, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'planea_auditoria_umbrales.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setSuccessBanner('Archivo JSON de Auditoría exportado con éxito.');
    setTimeout(() => setSuccessBanner(''), 2500);
  };

  return (
    <div className={`space-y-8 animate-fade-in ${isDarkTheme ? 'text-gray-100' : 'text-gray-800'}`}>
      
      {/* Toast alert banner */}
      {successBanner && (
        <div className="fixed top-4 right-4 z-50 bg-[#ff2d78] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce font-sans">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span className="font-bold text-xs">{successBanner}</span>
        </div>
      )}

      {/* Header section with actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-gray-800/80">
        <div>
          <div className="flex items-center gap-2 text-[#ff2d78] font-bold text-[10px] tracking-wider uppercase mb-1">
            <Shield className="w-3.5 h-3.5 text-[#ff2d78]" />
            <span>Consola de Ciberseguridad Institucional</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-sora">
            Registro de Auditoría de Umbrales
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-xs leading-relaxed font-sans">
            Auditoría criptográfica y bitácora de modificaciones de la sensibilidad de alertas tempranas sobre planificaciones.
          </p>
        </div>

        {/* Console Action Bar */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto font-sans text-xs font-semibold">
          <button 
            onClick={downloadLogsJson}
            className="border border-[#00ffcc]/30 hover:border-[#00ffcc] text-[#00ffcc] px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4" /> Exportar Registro (.JSON)
          </button>

          <button 
            onClick={() => setShowSimulateModal(true)}
            className="bg-[#ff2d78] hover:bg-opacity-95 text-white px-5 py-2.5 rounded-xl shadow-[0_0_15px_rgba(255,45,120,0.3)] flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" /> Simular Auditoría
          </button>
        </div>
      </div>

      {/* Three Cybersecurity KPI indicator cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1: Total Modificaciones */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center gap-4.5 group hover:border-[#00ffcc]/60 transition-all">
          <div className="bg-cyan-950 text-[#00ffcc] p-3.5 rounded-xl">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 uppercase block font-bold font-sora">Total Modificaciones</span>
            <span className="text-2xl font-black text-white font-space leading-tight mt-1 inline-block">1,284</span>
            <p className="text-[10px] text-gray-400 mt-0.5">Logs de cambios históricos registrados</p>
          </div>
        </div>

        {/* Metric 2: Degradación de sensibilidad */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center gap-4.5 group hover:border-[#ff2d78]/60 transition-all">
          <div className="bg-red-950/40 text-[#ff2d78] p-3.5 rounded-xl animate-pulse">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 uppercase block font-bold font-sora">Alertas de Criticidad</span>
            <span className="text-2xl font-black text-white font-space leading-tight mt-1 inline-block">15</span>
            <p className="text-[10px] text-gray-400 mt-0.5">Eventos de reducción de sensibilidad</p>
          </div>
        </div>

        {/* Metric 3: Auditores Activos */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center gap-4.5 group hover:border-indigo-400/60 transition-all">
          <div className="bg-indigo-950 text-indigo-400 p-3.5 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 uppercase block font-bold font-sora">Auditores Vigentes</span>
            <span className="text-2xl font-black text-white font-space leading-tight mt-1 inline-block">8</span>
            <p className="text-[10px] text-gray-400 mt-0.5">Coordinadores de QA con clave criptográfica</p>
          </div>
        </div>
      </div>

      {/* Main filter toolbar and logger console */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Filters Top rail */}
        <div className="p-4.5 bg-gray-950 border-b border-gray-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-wrap items-center gap-3.5 text-xs font-semibold">
            
            {/* Filter by Role */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Rol de Auditor:</span>
              <select 
                value={selectedRoleFilter}
                onChange={(e) => setSelectedRoleFilter(e.target.value)}
                className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-lg border border-gray-800 text-[11px] outline-none font-bold"
              >
                <option value="TODOS">TODOS</option>
                <option value="SECURITY">Security Lead</option>
                <option value="DEVOPS">DevOps Staff</option>
                <option value="QUALITY">Quality Assur.</option>
              </select>
            </div>

            {/* Filter by severity */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Severidad:</span>
              <select 
                value={selectedSeverityFilter}
                onChange={(e) => setSelectedSeverityFilter(e.target.value)}
                className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-lg border border-gray-800 text-[11px] outline-none font-bold"
              >
                <option value="TODOS">TODOS</option>
                <option value="CRITICAL">CRITICAL</option>
                <option value="NORMAL">NORMAL</option>
                <option value="CREATION">CREATION</option>
              </select>
            </div>
          </div>

          {/* Quick search input */}
          <div className="relative w-full sm:w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input 
              type="text" 
              placeholder="Buscar por usuario o acción..."
              value={searchPhrase}
              onChange={(e) => setSearchPhrase(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:border-cyan-400 text-gray-200"
            />
          </div>
        </div>

        {/* Audit List Logs Cards */}
        <div className="divide-y divide-gray-800">
          {filteredLogs.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-xs font-sans">
              No se encontraron registros de auditoría que coincidan con los filtros seleccionados.
            </div>
          ) : (
            filteredLogs.map((log) => {
              const remainsSensi = log.action.includes('SENSITIVITY');

              return (
                <div key={log.id} className="p-6 hover:bg-gray-950/30 transition-all flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
                  
                  {/* Left Column info */}
                  <div className="space-y-2 lg:max-w-md w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] text-gray-500 font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {log.dateTime}
                      </span>
                      
                      <span className={`text-[9px] font-black tracking-wider px-2 py-0.5 rounded ${
                        log.severity === 'CRITICAL' 
                          ? 'bg-red-950 text-[#ff2d78]' 
                          : log.severity === 'CREATION' 
                            ? 'bg-green-950 text-green-400' 
                            : 'bg-indigo-950 text-indigo-400'
                      }`}>
                        {log.severity}
                      </span>
                    </div>

                    <div className="flex gap-2.5 items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center font-bold text-[10px] text-gray-300">
                        {log.user.charAt(0)}
                      </div>
                      <div>
                        <p className="text-gray-200 text-xs font-bold font-sora">
                          {log.user} <span className="text-[10px] font-medium text-gray-500">({log.role})</span>
                        </p>
                        <p className="text-[#00ffcc] text-[10px] font-bold uppercase tracking-wider mt-0.5">
                          {log.action}
                        </p>
                      </div>
                    </div>

                    {/* Meta geo stats */}
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-gray-600" />
                      <span>Plataforma IP: <b>{log.accessIP}</b> ({log.accessLocation})</span>
                    </div>
                  </div>

                  {/* Right Column: Code JSON differences visualizer */}
                  <div className="flex-1 lg:max-w-md w-full">
                    <div className="bg-gray-950 border border-gray-850 p-4 rounded-xl text-[10px] font-mono leading-relaxed space-y-2 relative overflow-hidden">
                      <span className="absolute top-2 right-2 text-gray-600 tracking-wider text-[9px] font-bold">STATE_DIFF</span>
                      
                      <div className="flex items-start gap-4">
                        <span className="text-red-500 w-8 inline-block select-none font-bold">PREV:</span>
                        <span className="text-gray-400">{log.previousState}</span>
                      </div>
                      
                      <div className="flex items-start gap-4 border-t border-gray-900 pt-2">
                        <span className="text-green-400 w-8 inline-block select-none font-bold">POST:</span>
                        <span className="text-white bg-green-950/20 px-1 rounded">{log.newState}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info console */}
        <div className="bg-gray-950 p-4 border-t border-gray-800 text-gray-500 text-[10px] flex justify-between items-center font-sans tracking-wide">
          <span>Consola conectada de forma segura vía TLS 1.3 al Hub de PLANEA.</span>
          <span className="text-[#00ffcc]">ESTADOS DE CONTROL: OK</span>
        </div>
      </div>

      {/* SIMULATE CREATIVE LOG MODAL */}
      {showSimulateModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in font-sans text-gray-300">
          <form 
            onSubmit={handleCreateSimAudit}
            className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative space-y-4"
          >
            <button 
              type="button"
              onClick={() => setShowSimulateModal(false)}
              className="absolute top-4 right-4 text-gray-550 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 pb-3 border-b border-gray-850">
              <Plus className="w-5 h-5 text-[#ff2d78]" />
              <h3 className="text-base font-bold font-sora text-white">Simular Entrada Auditoría</h3>
            </div>

            <div className="space-y-4 text-xs font-bold leading-none">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 uppercase">Auditor Operador</label>
                <input 
                  type="text" 
                  value={simUser}
                  onChange={(e) => setSimUser(e.target.value)}
                  className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white" 
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Rol Ejecutivo</label>
                  <select 
                    value={simRole}
                    onChange={(e) => setSimRole(e.target.value)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white"
                  >
                    <option>Security Lead</option>
                    <option>DevOps Staff</option>
                    <option>Quality Assur.</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Severidad</label>
                  <select 
                    value={simSeverity}
                    onChange={(e) => setSimSeverity(e.target.value as any)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="NORMAL">NORMAL</option>
                    <option value="CREATION">CREATION</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 uppercase">Acción de Sistema</label>
                <input 
                  type="text" 
                  value={simAction}
                  onChange={(e) => setSimAction(e.target.value)}
                  className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white" 
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Estado Previo (JSON)</label>
                  <input 
                    type="text" 
                    value={simPrev}
                    onChange={(e) => setSimPrev(e.target.value)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white font-mono" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Estado Posterior (JSON)</label>
                  <input 
                    type="text" 
                    value={simNew}
                    onChange={(e) => setSimNew(e.target.value)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white font-mono" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">IP de Acceso</label>
                  <input 
                    type="text" 
                    value={simIP}
                    onChange={(e) => setSimIP(e.target.value)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Ubicación</label>
                  <input 
                    type="text" 
                    value={simLocation}
                    onChange={(e) => setSimLocation(e.target.value)}
                    className="bg-gray-950 border border-gray-800 p-2.5 rounded-xl outline-none focus:border-cyan-400 text-white" 
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 font-semibold text-xs pt-4 border-t border-gray-800">
              <button 
                type="button"
                onClick={() => setShowSimulateModal(false)}
                className="px-4 py-2 border border-gray-800 rounded-xl text-gray-400"
              >
                Cerrar
              </button>
              <button 
                type="submit"
                className="px-5 py-2 bg-[#ff2d78] text-white rounded-xl hover:bg-opacity-95"
              >
                Inyectar Log
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
