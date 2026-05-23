import React, { useState } from 'react';
import { 
  Database, 
  Search, 
  RefreshCw, 
  Eye, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsDown,
  AlertOctagon,
  TrendingDown,
  Clock,
  ShieldCheck,
  Sliders
} from 'lucide-react';
import { AuditEntry } from '../types';

interface AuditLogViewProps {
  auditEntries: AuditEntry[];
}

export default function AuditLogView({ auditEntries }: AuditLogViewProps) {
  // Trace parameters
  const [sourceDept, setSourceDept] = useState('ALL_SOURCES');
  const [priorityLevel, setPriorityLevel] = useState('ANY_PRIORITY');
  const [stateStatus, setStateStatus] = useState('ANY_STATE');
  const [chunkIndex, setChunkIndex] = useState(1);
  const [scanning, setScanning] = useState(false);
  const [shownEntries, setShownEntries] = useState<AuditEntry[]>(auditEntries);

  // Filter local logs based on active dropdowns
  const getFilteredEntries = () => {
    return shownEntries.filter(entry => {
      // Source dept check
      if (sourceDept !== 'ALL_SOURCES') {
        const parsedKey = sourceDept === 'MAT_ADV' ? 'MAT_ADVANCED' : sourceDept === 'LANG_COMM' ? 'LANG_COMM' : 'NAT_SCIENCES';
        if (entry.departmentId !== parsedKey) return false;
      }
      // Priority Level check
      if (priorityLevel !== 'ANY_PRIORITY') {
        if (priorityLevel === 'CRITICAL' && entry.riskLevel !== 'CRITICAL_ERR') return false;
        if (priorityLevel === 'HIGH' && entry.riskLevel !== 'HIGH_WARN') return false;
        if (priorityLevel === 'MEDIUM' && entry.riskLevel !== 'MED_NORM') return false;
      }
      // State status check
      if (stateStatus !== 'ANY_STATE') {
        if (stateStatus === 'PENDING' && entry.currentStatus !== 'HALTED') return false;
        if (stateStatus === 'PROCESSING' && entry.currentStatus !== 'ACTIVE') return false;
        if (stateStatus === 'RESOLVED' && entry.currentStatus !== 'COMMIT_OK') return false;
      }
      return true;
    });
  };

  const currentFiltered = getFilteredEntries();

  // Pagination bounds (8 per page)
  const itemsPerPage = 6;
  const totalItemsCount = currentFiltered.length;
  const chunkCount = Math.max(1, Math.ceil(totalItemsCount / itemsPerPage));
  const currentChunkIndex = Math.min(chunkIndex, chunkCount);
  const startIndex = (currentChunkIndex - 1) * itemsPerPage;
  const paginatedEntries = currentFiltered.slice(startIndex, startIndex + itemsPerPage);

  const startSpanIndex = totalItemsCount > 0 ? startIndex + 1 : 0;
  const endSpanIndex = Math.min(startIndex + itemsPerPage, totalItemsCount);

  // Easter egg: scanning effect randomizes timestamps or stats
  const handleReScan = () => {
    setScanning(true);
    setTimeout(() => {
      // Simulate timestamp shifts to show "live scan" action
      const updated = shownEntries.map(entry => {
        const hrs = String(Math.floor(Math.random() * 24)).padStart(2, '0');
        const mins = String(Math.floor(Math.random() * 60)).padStart(2, '0');
        const secs = String(Math.floor(Math.random() * 60)).padStart(2, '0');
        return {
          ...entry,
          timestampTime: `${hrs}:${mins}:${secs} UTC`
        };
      });
      setShownEntries(updated);
      setScanning(false);
    }, 1200);
  };

  const handleDumpReport = () => {
    const jsonString = `data:text/json;charset=utf-8,` + encodeURIComponent(JSON.stringify(currentFiltered, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", "PLANEA_audit_report.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-12">
      
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div className="relative">
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-secondary shadow-[0_0_8px_#00f3ff]"></div>
          <h1 className="text-4xl font-headline font-bold text-white tracking-tighter mb-2">
            HISTORIAL_ESCALAMIENTOS <span className="text-primary">.PLANEA</span>
          </h1>
          <p className="text-[#9494b8] font-mono text-xs max-w-2xl border-l border-slate-800 pl-4 py-1">
            SYSTEM_STATUS: OK // LOGGING_ACTIVE // TRACING ALL DEPARTMENTS
          </p>
        </div>
        
        <button 
          onClick={handleDumpReport}
          className="flex items-center gap-2 border border-secondary text-secondary text-xs font-bold px-6 py-2.5 rounded bg-secondary/5 hover:bg-secondary hover:text-background-dark transition-all duration-300 shadow-[0_0_10px_rgba(0,243,255,0.2)] uppercase tracking-widest font-label"
        >
          <Database className="w-4 h-4" /> Dump Report
        </button>
      </div>

      {/* Filter panel */}
      <div className="bg-[#121217] border border-outline-dark/40 rounded-lg p-6 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-5"><Sliders className="w-12 h-12" /></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end relative z-10 font-label">
          <div>
            <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">Source_Dept</label>
            <select 
              value={sourceDept}
              onChange={(e) => {
                setSourceDept(e.target.value);
                setChunkIndex(1);
              }}
              className="w-full bg-background-dark border-b border-primary/50 border-t-0 border-x-0 text-sm py-2 focus:ring-0 text-[#e2e2e9] focus:border-primary focus:outline-none"
            >
              <option value="ALL_SOURCES">ALL_SOURCES</option>
              <option value="MAT_ADV">MAT_ADVANCED (Math)</option>
              <option value="LANG_COMM">LANG_COMM (Language)</option>
              <option value="NAT_SCIENSES">NAT_SCIENCES (Sciences)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">Priority_Level</label>
            <select 
              value={priorityLevel}
              onChange={(e) => {
                setPriorityLevel(e.target.value);
                setChunkIndex(1);
              }}
              className="w-full bg-background-dark border-b border-primary/50 border-t-0 border-x-0 text-sm py-2 focus:ring-0 text-[#e2e2e9] focus:border-primary focus:outline-none"
            >
              <option value="ANY_PRIORITY">ANY_PRIORITY</option>
              <option value="CRITICAL">CRITICAL_ERR</option>
              <option value="HIGH">HIGH_WARN</option>
              <option value="MEDIUM">MED_NORM</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">State_Status</label>
            <select 
              value={stateStatus}
              onChange={(e) => {
                setStateStatus(e.target.value);
                setChunkIndex(1);
              }}
              className="w-full bg-background-dark border-b border-primary/50 border-t-0 border-x-0 text-sm py-2 focus:ring-0 text-[#e2e2e9] focus:border-primary focus:outline-none"
            >
              <option value="ANY_STATE">ANY_STATE</option>
              <option value="PENDING">HALTED (Pending)</option>
              <option value="PROCESSING">ACTIVE (Processing)</option>
              <option value="RESOLVED">COMMIT_OK (Resolved)</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleReScan}
              disabled={scanning}
              className="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:brightness-110 shadow-[0_0_10px_rgba(255,45,120,0.3)] duration-300 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
              {scanning ? 'SCANNING...' : 'RE-SCAN'}
            </button>
          </div>
        </div>
      </div>

      {/* Audit Log Entries Table container */}
      <div className="bg-[#121217] rounded-lg border border-outline-dark/40 overflow-hidden relative shadow-2xl">
        <div className="bg-[#1a1a24] px-6 py-4 border-b border-outline-dark/30 flex justify-between items-center text-xs font-label">
          <span className="font-mono text-secondary tracking-widest">
            TRACE_ENTRIES: {startSpanIndex}-{endSpanIndex} [TOTAL: {totalItemsCount}]
          </span>
          <div className="flex items-center gap-4 text-xs font-mono">
            <button 
              disabled={currentChunkIndex <= 1}
              onClick={() => setChunkIndex(prev => Math.max(1, prev - 1))}
              className="text-[#94a3b8] hover:text-primary transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[#e2e2e9]">CHUNK 0{currentChunkIndex}/0{chunkCount}</span>
            <button 
              disabled={currentChunkIndex >= chunkCount}
              onClick={() => setChunkIndex(prev => Math.min(chunkCount, prev + 1))}
              className="text-[#94a3b8] hover:text-primary transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-background-dark text-secondary border-b border-outline-dark font-label">
                <th className="px-6 py-4 uppercase font-bold text-left tracking-tighter">Timestamp</th>
                <th className="px-6 py-4 uppercase font-bold tracking-tighter">Department_Id</th>
                <th className="px-6 py-4 uppercase font-bold tracking-tighter">Delay_Metric</th>
                <th className="px-6 py-4 uppercase font-bold tracking-tighter">Risk_Level</th>
                <th className="px-6 py-4 uppercase font-bold tracking-tighter">Authorized_By</th>
                <th className="px-6 py-4 uppercase font-bold tracking-tighter">Current_Status</th>
                <th className="px-6 py-4 text-right uppercase tracking-tighter">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-dark/20 text-sm">
              {paginatedEntries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-[#9494b8] opacity-65">
                    No se encontraron registros de auditoría que coincidan con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                paginatedEntries.map((entry) => (
                  <tr 
                    key={entry.id} 
                    className="hover:bg-primary/5 transition-all group border-l-2 border-transparent hover:border-primary"
                  >
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-white font-bold">{entry.timestampDate}</span>
                        <span className="text-[#9494b8] text-[10px]">{entry.timestampTime}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-secondary font-bold font-sans text-xs">
                      {entry.departmentId}
                    </td>
                    <td className="px-6 py-5 text-[#e2e2e9]">{entry.delayMetric}</td>
                    <td className="px-6 py-5">
                      <span className={`px-2.5 py-0.5 rounded font-black text-[9px] ${
                        entry.riskLevel === 'CRITICAL_ERR' 
                          ? 'status-glow-red text-red-500' 
                          : entry.riskLevel === 'HIGH_WARN' 
                          ? 'status-glow-yellow text-amber-500' 
                          : 'bg-slate-800 text-[#a0a0b0] border border-slate-700'
                      }`}>
                        {entry.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded border border-primary/30 bg-primary/10 flex items-center justify-center text-[9px] text-primary font-bold">
                          {entry.authorizedBy.initials}
                        </div>
                        <span className="text-[#e2e2e9] text-xs font-sans">{entry.authorizedBy.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-2 py-0.5 text-[9px] font-bold border rounded ${
                        entry.currentStatus === 'HALTED'
                          ? 'border-primary/40 text-primary bg-primary/5'
                          : entry.currentStatus === 'ACTIVE'
                          ? 'border-secondary/40 text-secondary bg-secondary/5'
                          : 'status-glow-green text-green-500'
                      }`}>
                        {entry.currentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => alert(`Log hash de verificación: AES256-NODE-${entry.id.toUpperCase()}-${entry.timestampDate.replace(/\./g, '')}`)}
                          className="p-1.5 text-secondary hover:text-white transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => alert(`Iniciando descarga de reporte de auditoría completo para ${entry.departmentId}`)}
                          className="p-1.5 text-primary hover:text-white transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Load more indicators simulation */}
        <div className="p-4 bg-background-dark/30 border-t border-outline-dark/30 flex justify-center">
          <button 
            onClick={() => alert('Se han precargado tódas las trazas del buffer redundante del multiverso académico de PLANEA.')}
            className="text-secondary font-bold text-[10px] tracking-widest flex items-center gap-2 hover:neon-text-cyan transition-all uppercase font-label"
          >
            LOAD_NEXT_ENTRIES
            <ChevronsDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Metrics Cards Panel */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-primary/5 border border-primary/30 p-6 rounded-lg relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 transition-transform group-hover:scale-110">
            <AlertOctagon className="w-24 h-24 text-primary" />
          </div>
          <div className="flex items-center gap-4 mb-4 font-label">
            <AlertOctagon className="w-5 h-5 text-primary neon-text-pink" />
            <h3 className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-[0.2em]">Active_Faults</h3>
          </div>
          <p className="text-4xl font-headline font-black neon-text-pink leading-none">12_NODES</p>
        </div>

        <div className="bg-[#121217] border border-outline-dark/40 p-6 rounded-lg relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5">
            <Clock className="w-24 h-24 text-secondary" />
          </div>
          <div className="flex items-center gap-4 mb-4 font-label">
            <Clock className="w-5 h-5 text-secondary neon-text-cyan" />
            <h3 className="text-[10px] font-bold text-[#94 a3b8] uppercase tracking-[0.2em]">Latency_Avg</h3>
          </div>
          <p className="text-4xl font-headline font-bold text-white leading-none">1.8_DAYS</p>
        </div>

        <div className="bg-[#121217] border border-outline-dark/40 p-6 rounded-lg relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5">
            <ShieldCheck className="w-24 h-24 text-emerald-500" />
          </div>
          <div className="flex items-center gap-4 mb-4 font-label">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h3 className="text-[10px] font-bold text-[#94 a3b8] uppercase tracking-[0.2em]">Sync_Success</h3>
          </div>
          <p className="text-4xl font-headline font-bold text-white leading-none">92.00%</p>
        </div>

      </section>

    </div>
  );
}
