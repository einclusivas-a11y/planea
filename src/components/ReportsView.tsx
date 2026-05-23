import React, { useState } from 'react';
import { User } from '../types';
import { 
  TrendingUp, 
  Search, 
  ArrowUpDown, 
  Sliders, 
  HelpCircle,
  FileCheck,
  Award,
  Users,
  Grid,
  Sparkles,
  Download,
  Percent
} from 'lucide-react';
import { motion } from 'motion/react';

interface ReportsViewProps {
  currentUser: User;
}

interface InstitutionalRecord {
  id: string;
  name: string;
  teachers: number;
  published: number;
  signed: number;
  compliance: number; // percentage
}

export default function ReportsView({ currentUser }: ReportsViewProps) {
  // Mock institutional breakdown data breakdown
  const [institutions, setInstitutions] = useState<InstitutionalRecord[]>([
    { id: 'inst1', name: 'Academia Virtual Metropolitana', teachers: 42, published: 1324, signed: 1242, compliance: 94 },
    { id: 'inst2', name: 'Complejo Tecnológico San Miguel', teachers: 35, published: 1102, signed: 994, compliance: 90 },
    { id: 'inst3', name: 'Liceo Bicentenario de Valparaíso', teachers: 58, published: 1820, signed: 1729, compliance: 95 },
    { id: 'inst4', name: 'Colegio Industrial Coquimbo', teachers: 26, published: 820, signed: 697, compliance: 85 },
    { id: 'inst5', name: 'Escuela de Ciencia Avanzada Antofagasta', teachers: 48, published: 1540, signed: 1478, compliance: 96 },
    { id: 'inst6', name: 'Instituto de Innovación Cyber Stream', teachers: 31, published: 910, signed: 800, compliance: 88 }
  ]);

  const [sortKey, setSortKey] = useState<keyof InstitutionalRecord>('compliance');
  const [sortAsc, setSortAsc] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');

  // Sorter dispatcher
  const toggleSort = (key: keyof InstitutionalRecord) => {
    const isAsc = sortKey === key ? !sortAsc : false;
    setSortKey(key);
    setSortAsc(isAsc);

    const sorted = [...institutions].sort((a, b) => {
      let valA = a[key];
      let valB = b[key];
      if (typeof valA === 'string') {
        valA = (valA as string).toLowerCase();
        valB = (valB as string).toLowerCase();
      }
      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
    setInstitutions(sorted);
  };

  // Filtered breakdown breakdown list
  const filteredBreakdown = institutions.filter((inst) =>
    inst.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  // SVG Chart parameters & series (Screen 2: lines, actual vs target compliance trends)
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const actualTrend = [84, 85, 87, 89, 92, 91, 93, 92, 94, 93, 95, 96];
  const targetTrend = [90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90]; // dashed pink line at 90%

  // Coordinates generators for the actual value line line (glowing cyan)
  // Chart box: width=700, height=220. Edge margins: X=40, Y=30
  const generateSvgCoordinates = (series: number[]) => {
    const width = 640;
    const height = 160;
    const paddingX = 40;
    const paddingY = 20;
    const pointsCount = series.length;
    
    return series.map((val, idx) => {
      const x = paddingX + (idx / (pointsCount - 1)) * (width - 15);
      // Value mapped to percent height (e.g. 80% is high, 100% is top)
      const percentMin = 75; // chart minimum is 75% compliance for scaling detail
      const percentMax = 100;
      const factor = (val - percentMin) / (percentMax - percentMin);
      const y = paddingY + (height - paddingY) * (1 - factor);
      return { x, y, val };
    });
  };

  const actualPoints = generateSvgCoordinates(actualTrend);
  const targetPoints = generateSvgCoordinates(targetTrend);

  // Create path command strings strings
  const getPathD = (points: {x: number, y: number}[]) => {
    return points.reduce((str, pt, i) => {
      return i === 0 ? `M ${pt.x} ${pt.y}` : `${str} L ${pt.x} ${pt.y}`;
    }, '');
  };

  const getAreaD = (points: {x: number, y: number}[]) => {
    if (points.length === 0) return '';
    const first = points[0];
    const last = points[points.length - 1];
    
    // Bottom level level bounds
    const baselineY = 160;
    let path = `M ${first.x} ${baselineY}`;
    points.forEach(pt => {
      path += ` L ${pt.x} ${pt.y}`;
    });
    path += ` L ${last.x} ${baselineY} Z`;
    return path;
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      <div className="absolute top-[10%] left-[50%] w-80 h-80 bg-cyan-glow/5 rounded-full filter blur-[140px] pointer-events-none" />

      {/* Main title panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/2 p-5 border border-white/5 rounded relative">
        <div className="absolute top-0 right-0 w-8 h-[2px] bg-cyan-glow" />
        <div className="absolute bottom-0 left-0 w-[2px] h-8 bg-[#ff007f]" />
        <div>
          <h1 className="text-xl font-display font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-glow" /> 
            Auditoría de Métricas & Cumplimiento
          </h1>
          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
            Consolo Regional de Cobertura Curricular • PLANEA ANNUAL COMPLIANCE REPORTER
          </p>
        </div>

        <button 
          onClick={() => { alert("Compilando reporte de cumplimiento curricular regional en formato XLSX... EXCEL_EXPORT_COMPLETED"); }}
          className="px-4 py-2 bg-cyan-glow/10 hover:bg-cyan-glow text-cyan-glow hover:text-black font-mono text-xs font-bold uppercase tracking-widest rounded border border-cyan-glow/20 transition-all filter hover:shadow-[0_0_12px_rgba(0,243,255,0.4)] cursor-pointer cursor-pointer"
        >
          Exportar XLSX
        </button>
      </div>

      {/* Core KPI metrics row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* KPI 1: Global Compliance */}
        <div className="bg-[#0e0e1a]/85 border border-[#00f3ff]/15 rounded p-5 relative overflow-hidden flex items-center gap-5">
          <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-glow/5 rounded-full filter blur-xl" />
          
          {/* Radial progress mini SVG */}
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,0.04)" strokeWidth="4" fill="transparent" />
              <circle 
                cx="32" cy="32" r="26" 
                stroke="#00f3ff" strokeWidth="4" fill="transparent" 
                strokeDasharray="163.3" strokeDashoffset={163.3 - (163.3 * 92) / 100}
                className="drop-shadow-[0_0_4px_rgba(0,243,255,0.5)]" 
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-white">
              92%
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-cyan-glow font-bold uppercase tracking-widest leading-none">Global Compliance</span>
            <h2 className="text-2xl font-display font-black text-white mt-1 leading-none">92.4%</h2>
            <p className="text-[9px] font-mono text-gray-500 uppercase mt-1 leading-none">Min. Meta: 90%</p>
          </div>
        </div>

        {/* KPI 2: Published Plans */}
        <div className="bg-[#0e0e1a]/85 border border-pink-glow/15 rounded p-5 relative overflow-hidden flex items-center gap-5">
          <div className="absolute top-0 right-0 w-16 h-16 bg-pink-glow/5 rounded-full filter blur-xl" />
          
          <div className="p-3.5 rounded bg-pink-glow/5 border border-pink-glow/20 text-pink-glow">
            <Users className="w-6 h-6" />
          </div>

          <div>
            <span className="text-[10px] font-mono text-pink-glow font-bold uppercase tracking-widest leading-none">Planes Publicados</span>
            <h2 className="text-2xl font-display font-black text-white mt-1 leading-none">12,482</h2>
            <p className="text-[9px] font-mono text-gray-500 uppercase mt-1 leading-none">Ciclo Lectivo Activo</p>
          </div>
        </div>

        {/* KPI 3: Signed Plans */}
        <div className="bg-[#0e0e1a]/85 border border-[#ffee00]/15 rounded p-5 relative overflow-hidden flex items-center gap-5">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#ffee00]/5 rounded-full filter blur-xl" />
          
          <div className="p-3.5 rounded bg-[#ffee00]/5 border border-[#ffee00]/20 text-yellow-400">
            <FileCheck className="w-6 h-6" />
          </div>

          <div>
            <span className="text-[10px] font-mono text-yellow-500 font-bold uppercase tracking-widest leading-none">Planes Firmados Digitales</span>
            <h2 className="text-2xl font-display font-black text-white mt-1 leading-none">10,854</h2>
            <p className="text-[9px] font-mono text-[#39ff14] font-bold uppercase mt-1 leading-none">87% FIRMA REGIONAL</p>
          </div>
        </div>

      </div>

      {/* Large SVG Trend Graph Graph */}
      <div className="bg-[#0e0e1a]/85 border border-cyan-glow/15 p-5 rounded relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-glow/3 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-display font-black text-white uppercase tracking-wider">Histórico de Coherencia Curricular</h3>
            <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase">Alineamiento de planificación en el año lectivo</p>
          </div>

          {/* Legend indicator */}
          <div className="flex gap-4 font-mono text-[9px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-cyan-glow inline-block" />
              <span className="text-gray-300">Cumplimiento Real (Promedio)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-[2px] border-b border-dashed border-[#ff007f] inline-block" />
              <span className="text-gray-300">Línea de Meta (90%)</span>
            </div>
          </div>
        </div>

        {/* The SVG Container */}
        <div className="w-full h-56 mt-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 680 200" preserveAspectRatio="none">
            {/* Background grid horizontal lines */}
            {Array.from({ length: 6 }).map((_, i) => {
              const y = 20 + i * 28;
              const percentVal = Math.round(100 - i * 5); // 100 down to 75
              return (
                <g key={i}>
                  <line 
                    x1="40" 
                    y1={y} 
                    x2="665" 
                    y2={y} 
                    stroke="rgba(255,255,255,0.03)" 
                    strokeDasharray="2" 
                  />
                  <text 
                    x="30" 
                    y={y + 4} 
                    fill="rgba(255,255,255,0.3)" 
                    fontSize="9" 
                    fontFamily="monospace" 
                    textAnchor="end"
                  >
                    {percentVal}%
                  </text>
                </g>
              );
            })}

            {/* Cyan area under curve */}
            <path 
              d={getAreaD(actualPoints)} 
              fill="url(#cyanGlowGrad)" 
              opacity="0.12" 
            />

            {/* Target Line dashed pink */}
            <path 
              d={getPathD(targetPoints)} 
              fill="none" 
              stroke="#ff007f" 
              strokeWidth="2" 
              strokeDasharray="6,4" 
              opacity="0.8"
            />

            {/* Actual line solid cyan */}
            <path 
              d={getPathD(actualPoints)} 
              fill="none" 
              stroke="#00f3ff" 
              strokeWidth="3.5" 
              className="drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]"
            />

            {/* X-axis labels (Months) */}
            {actualPoints.map((pt, i) => (
              <text 
                key={i} 
                x={pt.x} 
                y="185" 
                fill="rgba(255,255,255,0.4)" 
                fontSize="9" 
                fontFamily="monospace" 
                textAnchor="middle"
              >
                {months[i]}
              </text>
            ))}

            {/* Interactive Dot pointers */}
            {actualPoints.map((pt, i) => (
              <g key={i} className="group/dot cursor-pointer">
                {/* Ping shadow */}
                <circle cx={pt.x} cy={pt.y} r="8" fill="#00f3ff" opacity="0" className="group-hover/dot:opacity-20 transition-opacity" />
                <circle cx={pt.x} cy={pt.y} r="4" fill="#00f3ff" stroke="#090910" strokeWidth="1.5" className="drop-shadow-[0_0_4px_rgba(0,243,255,0.8)]" />
                
                {/* Mini Tooltip that pops on hover */}
                <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <rect x={pt.x - 24} y={pt.y - 28} width="48" height="18" fill="#0e0e1a" stroke="#00f3ff" strokeWidth="1" rx="2" />
                  <text x={pt.x} y={pt.y - 16} fill="#00f3ff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    {pt.val}%
                  </text>
                </g>
              </g>
            ))}

            {/* Gradients declaration links */}
            <defs>
              <linearGradient id="cyanGlowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* INSTITUTIONAL BREAKDOWN DATA ROSTER */}
      <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-5 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <h3 className="text-sm font-display font-black text-white uppercase tracking-wider">Alineamiento de Colegios Regionales</h3>
            <p className="text-[10px] font-mono text-gray-500 uppercase">Análisis y ratio de cobertura de establecimientos participantes</p>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            {/* Search Input Filter */}
            <div className="relative flex-1 md:w-64">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Filtrar colegios..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full bg-[#131122] border border-slate-800 focus:border-cyan-glow text-xs pl-8 pr-2 py-1.5 rounded text-white outline-hidden font-mono"
              />
            </div>
          </div>
        </div>

        {/* Table representation */}
        <div className="overflow-x-auto text-xs font-mono">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-[10px] uppercase tracking-wider select-none">
                <th className="py-2.5 pr-4 cursor-pointer hover:text-white" onClick={() => toggleSort('name')}>
                  Establecimiento Escolar <ArrowUpDown className="w-3 h-3 inline pb-0.5" />
                </th>
                <th className="py-2.5 pr-4 w-28 text-center cursor-pointer hover:text-white" onClick={() => toggleSort('teachers')}>
                  Docentes <ArrowUpDown className="w-3 h-3 inline pb-0.5" />
                </th>
                <th className="py-2.5 pr-4 w-32 text-center cursor-pointer hover:text-white" onClick={() => toggleSort('published')}>
                  Planes Publ. <ArrowUpDown className="w-3 h-3 inline pb-0.5" />
                </th>
                <th className="py-2.5 pr-4 w-32 text-center cursor-pointer hover:text-white" onClick={() => toggleSort('signed')}>
                  Firmados <ArrowUpDown className="w-3 h-3 inline pb-0.5" />
                </th>
                <th className="py-2.5 pr-4 w-40 cursor-pointer hover:text-white" onClick={() => toggleSort('compliance')}>
                  Grado Cobertura <ArrowUpDown className="w-3 h-3 inline pb-0.5" />
                </th>
                <th className="py-2.5 w-20 text-center uppercase text-cyan-glow">Auditoría</th>
              </tr>
            </thead>
            <tbody>
              {filteredBreakdown.length > 0 ? (
                filteredBreakdown.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/1 transition-all">
                    <td className="py-3 pr-4 font-bold text-white text-[12px]">{item.name}</td>
                    <td className="py-3 pr-4 text-center text-gray-300">{item.teachers}</td>
                    <td className="py-3 pr-4 text-center text-gray-300">{item.published}</td>
                    <td className="py-3 pr-4 text-center text-gray-300">{item.signed}</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="w-8 shrink-0 text-right text-gray-200 text-xs font-bold">{item.compliance}%</span>
                        <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              item.compliance >= 94 
                                ? 'bg-[#39ff14]' 
                                : item.compliance >= 90
                                ? 'bg-cyan-glow'
                                : 'bg-yellow-400'
                            }`}
                            style={{ width: `${item.compliance}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <button 
                        onClick={() => alert(`Inscripción de ${item.name}: ${item.teachers} Docentes, ${item.published} de planificación creadas, y compliance excelente.`)}
                        className="p-1 px-2.5 rounded bg-cyan-glow/5 border border-cyan-glow/20 text-cyan-glow hover:bg-cyan-glow/20 hover:text-white transition-all cursor-pointer leading-none text-[10px]"
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-gray-500 italic">
                    Sin resultados coincidentes.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
