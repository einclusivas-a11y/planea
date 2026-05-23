import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { Terminal as TermIcon, Cpu, Play, Sliders, RefreshCcw, Activity, ShieldAlert, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface StressTestViewProps {
  currentUser: User;
}

export default function StressTestView({ currentUser }: StressTestViewProps) {
  // Sim parameters
  const [teachersActive, setTeachersActive] = useState(450);
  const [plannedLessons, setPlannedLessons] = useState(5400);
  const [totalPayload, setTotalPayload] = useState(12); // in GB
  
  // Live stress percentages calculated based on inputs plus minor noise
  const [noise, setNoise] = useState(0);
  const [latencyNoise, setLatencyNoise] = useState(34);
  const [activeSessions, setActiveSessions] = useState(312);

  // Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '>> PLANEA_STRESS_MONITOR V4.8 INITIALIZED',
    '>> SYSTEM SECURE COUPLED: AUTHENTICATION CERTIFIED',
    '>> [SYS_METER] CORE CHASSIS TEMPERATURE: 42°C',
    '>> [LOAD] GATHERING DATA STREAMS FOR REGIONAL BLOCKS...',
    '>> [CLUSTER-04] SENSORS READY & ARMED FOR PEAK CYCLES',
    '>> SYSTEM STATUS: OPTIMAL'
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Fluctuations loops
  useEffect(() => {
    const interval = setInterval(() => {
      setNoise(Math.random() * 4 - 2); // -2% to +2% fluctuation
      setLatencyNoise(Math.floor(30 + Math.random() * 12)); // 30ms to 42ms
      setActiveSessions(Math.floor(teachersActive * 0.7 + Math.random() * 10));
    }, 1500);
    return () => clearInterval(interval);
  }, [teachersActive]);

  // Scroll to bottom of terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  // Calculate stress percentage
  const loadPercentage = Math.min(
    99,
    Math.round(
      ((teachersActive / 1000) * 40 + (plannedLessons / 10000) * 40 + (totalPayload / 30) * 20) + noise
    )
  );

  const getHealthStatus = () => {
    if (loadPercentage > 90) return 'OVERBURDEN CRITICAL';
    if (loadPercentage > 75) return 'LOAD PEAK STRESSED';
    return 'SYSTEM HEALTH OPTIMAL';
  };

  const getHealthColor = () => {
    if (loadPercentage > 90) return 'text-red-500 bg-red-500/10 border-red-500/20';
    if (loadPercentage > 75) return 'text-[#ff007f] bg-[#ff007f]/10 border-[#ff007f]/20';
    return 'text-[#39ff14] bg-[#39ff14]/10 border-[#39ff14]/20';
  };

  // Execute manual terminal commands
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.toLowerCase().trim();
    const newLogs = [...terminalLogs, `$ ${terminalInput}`];

    if (cmd === 'clear') {
      setTerminalLogs(['>> TERMINAL SCRUBBED. SECURE MONITOR REDY_']);
      setTerminalInput('');
      return;
    }
    
    if (cmd === 'help') {
      newLogs.push('>> AVAILABLE TACTICAL COMMANDS:');
      newLogs.push('>>   help     - Show list of core variables & debug tools');
      newLogs.push('>>   stress   - Peak testing simulation overload');
      newLogs.push('>>   optimize - Dispatches heap cleaner script');
      newLogs.push('>>   reboot   - Soft reinitializes server gateway');
      newLogs.push('>>   clear    - Clears log monitor buffer');
    } else if (cmd === 'stress') {
      newLogs.push('>> [STRESS_OVERLOAD] dished. Spawning 12,000 subthreads...');
      setTeachersActive(950);
      setPlannedLessons(9200);
      setTotalPayload(28);
      newLogs.push('>> WARNING: CPU Temp spike 82°C. Dynamic frequency restricted.');
    } else if (cmd === 'optimize') {
      newLogs.push('>> Dispatched garbage garbage collector [V8_ENGINE]...');
      newLogs.push('>> Squeezed 1,421 unused node connections. Leak index: 0.02%');
      setTeachersActive(420);
      setPlannedLessons(4500);
      setTotalPayload(9);
      newLogs.push('>> STATUS: System loads cleared securely.');
    } else if (cmd === 'reboot') {
      newLogs.push('>> WARNING: SOFT CONTAINER RESET REQUEST_');
      newLogs.push('>> Connection severed. Recoupling in 0.5s...');
      setTimeout(() => {
        setTerminalLogs([
          '>> REBOOT SUCCESSFUL. ALL SYSTEMS ARE NOMINAL.',
          '>> CURRENT PORT IN USE: 3000 (SECURE PROXIED GATEWAY)',
          '>> ALL CLUSTERS REPORT POSITIVE HEALTH STATUS_Y'
        ]);
      }, 500);
      setTerminalInput('');
      return;
    } else {
      newLogs.push(`>> Unknown command "${terminalInput}". Try typing "help" for a list of directives.`);
    }

    setTerminalLogs(newLogs);
    setTerminalInput('');
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      <div className="absolute top-[30%] left-[20%] w-72 h-72 bg-red-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Main title bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0e0e1a] border border-red-500/25 p-5 rounded relative">
        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
        <div>
          <h1 className="text-xl font-display font-black text-white tracking-tight uppercase flex items-center gap-2">
            <Cpu className="w-5 h-5 text-red-500 animate-pulse" />
            Prueba de Estrés del Sistema - Simulación Ciclo 2024
          </h1>
          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
            Consolo de Telemetría Interna • Monitoreo de Carga de Canales PLANEA
          </p>
        </div>
        
        {/* Reset params button */}
        <button
          onClick={() => {
            setTeachersActive(450);
            setPlannedLessons(5400);
            setTotalPayload(12);
            setTerminalLogs([...terminalLogs, '>> Parameters restored to default. Nominal configuration loaded.']);
          }}
          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 font-mono text-xs font-bold uppercase rounded border border-white/5 hover:border-red-500/30 transition-all cursor-pointer cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCcw className="w-4.5 h-4.5" />
          <span>Restablecer</span>
        </button>
      </div>

      {/* Main Simulation Panel Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN PANEL: Simulation Scope Adjuster Controls */}
        <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-5 relative space-y-6">
          <div className="absolute top-0 right-0 w-16 h-16 bg-red-400/3 rounded-full filter blur-xl" />
          
          <div>
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider">Scope de la Simulación</h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase">Ajuste de variables de carga activa</p>
          </div>

          <div className="space-y-5">
            {/* Range 1: Docentes */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Docentes Activos:</span>
                <span className="text-cyan-glow font-bold">{teachersActive} Profesores</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="1000" 
                step="25"
                value={teachersActive}
                onChange={(e) => setTeachersActive(Number(e.target.value))}
                className="w-full accent-cyan-glow bg-white/5 h-1.5 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-mono text-gray-500">
                <span>100 MIN</span>
                <span>1000 MAX</span>
              </div>
            </div>

            {/* Range 2: Planificaciones creadas */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Planificaciones Creadas:</span>
                <span className="text-pink-glow font-bold">{plannedLessons} Planes</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="10000" 
                step="100"
                value={plannedLessons}
                onChange={(e) => setPlannedLessons(Number(e.target.value))}
                className="w-full accent-pink-glow bg-white/5 h-1.5 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-mono text-gray-500">
                <span>1000 MIN</span>
                <span>10000 MAX</span>
              </div>
            </div>

            {/* Range 3: Payload scale */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Peso Total Tráfico:</span>
                <span className="text-yellow-400 font-bold">{totalPayload} GB Payload</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="30" 
                step="1"
                value={totalPayload}
                onChange={(e) => setTotalPayload(Number(e.target.value))}
                className="w-full accent-yellow-400 bg-white/5 h-1.5 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-mono text-gray-500">
                <span>2 GB</span>
                <span>30 GB</span>
              </div>
            </div>
          </div>
        </div>

        {/* CORE RADIAL DIAL PROGRESS DISPLAY (Center) */}
        <div className="bg-[#0e0e1a]/85 border border-red-500/15 rounded p-5 relative text-center space-y-4">
          <div>
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider text-left">Live Stress Status</h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase text-left">Porcentaje consolidado de estrés del clúster</p>
          </div>

          {/* Sizable progress circle circle */}
          <div className="relative w-36 h-36 mx-auto flex items-center justify-center my-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="6" fill="transparent" />
              <circle 
                cx="50" cy="50" r="40" 
                stroke={loadPercentage > 85 ? '#ef4444' : loadPercentage > 70 ? '#ff007f' : '#00f3ff'} 
                strokeWidth="6" fill="transparent" 
                strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * loadPercentage) / 100}
                className="transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,0,0,0.5)]" 
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-display font-black text-white leading-none tabular-nums">{loadPercentage}%</span>
              <span className="text-[9px] font-mono text-red-400 tracking-widest mt-1.5 font-bold uppercase uppercase">
                LOAD RATIO
              </span>
            </div>
          </div>

          {/* Quick Metrics mini counters */}
          <div className="grid grid-cols-2 gap-3 text-left text-xs font-mono pt-2 border-t border-white/5">
            <div>
              <span className="text-gray-500 uppercase">Sesiones Activas:</span>
              <p className="text-white font-bold text-sm mt-0.5 tabular-nums">{activeSessions}</p>
            </div>
            <div>
              <span className="text-gray-500 uppercase">Prom. Queries:</span>
              <p className="text-[#00f3ff] font-bold text-sm mt-0.5 tabular-nums">
                {Math.round(plannedLessons * 0.12 + teachersActive * 0.8)} q/min
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN PANEL: Typing Interactive Console Terminal */}
        <div className="bg-[#05050f]/95 border border-[#39ff14]/25 rounded-md p-4 flex flex-col justify-between h-[312px] font-mono relative">
          <div className="absolute top-2 right-2 flex items-center gap-1.5 text-[#39ff14]/75 text-[9px] uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" />
            <span className="animate-pulse">Live Feed</span>
          </div>

          {/* Output log */}
          <div className="flex-1 overflow-y-auto space-y-1.5 text-[10px] text-[#39ff14] leading-normal pr-1 max-h-[220px]">
            {terminalLogs.map((log, lIdx) => (
              <div key={lIdx} className="break-all whitespace-pre-wrap">
                {log}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Interactive input bar */}
          <form onSubmit={handleTerminalSubmit} className="mt-3 pt-3 border-t border-[#39ff14]/15 flex items-center gap-2">
            <span className="text-[#39ff14] text-xs font-bold">{`>`}</span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              className="flex-1 bg-transparent border-none text-[#39ff14] focus:outline-hidden text-[11px] font-mono"
              placeholder='Type "help" or "stress" or "optimize"...'
            />
            <button type="submit" className="text-[#39ff14] hover:bg-[#39ff14]/15 px-2 py-0.5 rounded text-[10px] font-bold border border-[#39ff14]/30 cursor-pointer">
              SEND
            </button>
          </form>
        </div>

      </div>

      {/* METRIC BOTTOM FOOTER INDICATORS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-center text-xs">
        
        {/* State meter */}
        <div className={`p-4 rounded border font-semibold tracking-wider ${getHealthColor()}`}>
          {getHealthStatus()}
        </div>

        {/* Peak indicator */}
        <div className="p-4 rounded border border-white/5 bg-[#0e0e1a] text-center text-gray-300">
          LOAD LIMIT CHECK: <span className="text-yellow-400 font-bold uppercase">{loadPercentage > 85 ? 'CRITICAL HIGH' : 'SAFE PARAMETERS'}</span>
        </div>

        {/* Latency with mini fluctuation */}
        <div className="p-4 rounded border border-white/5 bg-[#0e0e1a] text-center text-gray-300">
          PROXIED LATENCY: <span className="text-cyan-glow font-bold tabular-nums">{latencyNoise}ms</span>
        </div>

      </div>
    </div>
  );
}
export { StressTestView };
