import React, { useState } from 'react';
import { 
  Building, 
  CheckSquare, 
  Cpu, 
  Activity, 
  BarChart2, 
  ChevronRight, 
  Award,
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  Search,
  Calendar,
  AlertTriangle,
  User,
  BadgeAlert
} from 'lucide-react';
import { LevelCompliance, Certificate, levelsCompliance, initialCertificates } from '../types';

interface CumplimientoAnualProps {
  onNavigateToCertificates: () => void;
  isDarkTheme: boolean;
}

export default function CumplimientoAnual({
  onNavigateToCertificates,
  isDarkTheme
}: CumplimientoAnualProps) {
  // Sizing parameters for custom bar chart
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [filterPeriod, setFilterPeriod] = useState<string>('Mensual');
  const [toastMessage, setToastMessage] = useState<string>('');

  const monthlyReportData = [
    { month: 'Jun', plans: 45, approved: 42 },
    { month: 'Jul', plans: 58, approved: 55 },
    { month: 'Ago', plans: 65, approved: 60 },
    { month: 'Sep', plans: 80, approved: 72 },
    { month: 'Oct', plans: 92, approved: 82 },
    { month: 'Nov', plans: 50, approved: 27 }, // Drop or delay
  ];

  const recentEvents = [
    { id: e => 1, time: 'Hace 5 min', action: 'Firma Registrada', dept: 'Ciencias Exactas', detail: 'Prof. Sosa firmó Planeación 4° Año B' },
    { id: e => 2, time: 'Hace 45 min', action: 'Plan Subido', dept: 'Idiomas', detail: 'Prof. Jean Durant subió planes de Francés' },
    { id: e => 3, time: 'Hace 3 horas', action: 'Umbral Crítico', dept: 'Artes y Cultura', detail: 'Alcanzado límite de 12 días sin firma' },
    { id: e => 4, time: 'Ayer', action: 'Certificado Generado', dept: 'Ciencias Exactas', detail: 'Código único PLC-2526-X9F2 emitido' },
  ];

  const getMaxHeight = () => Math.max(...monthlyReportData.map(d => d.plans));

  return (
    <div className={`space-y-8 animate-fade-in ${isDarkTheme ? 'text-gray-100' : 'text-gray-800'}`}>
      
      {/* Toast alert simulation */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-[#ff2d78] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-5 h-5" />
          <span className="font-bold text-xs">{toastMessage}</span>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-gray-800/80">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-[10px] tracking-wider uppercase mb-1">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>Reportes e Inteligencia de Negocio</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-white font-sora">
            Métricas de Cumplimiento Anual
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-xs leading-relaxed font-sans">
            Métricas consolidadas del avance curricular y auditoría de carga del ciclo lectivo corriente de PLANEA.
          </p>
        </div>

        {/* Dynamic selector and Certificates access */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto font-sans text-xs font-semibold">
          <select 
            value={filterPeriod} 
            onChange={(e) => {
              setFilterPeriod(e.target.value);
              setToastMessage(`Filtrando Reporte por Periodicidad: ${e.target.value}`);
              setTimeout(() => setToastMessage(''), 2000);
            }}
            className="bg-gray-900 border border-gray-800 text-gray-200 px-4 py-2.5 rounded-xl font-bold outline-none cursor-pointer focus:border-cyan-400 transition-colors"
          >
            <option>Mensual</option>
            <option>Bimestral</option>
            <option>Semestral</option>
          </select>

          <button 
            onClick={onNavigateToCertificates}
            className="bg-[#ff2d78] hover:bg-opacity-90 text-white px-5 py-2.5 rounded-xl shadow-[0_0_15px_rgba(255,45,120,0.4)] flex items-center gap-2 transition-all group scale-100 active:scale-98"
          >
            <Award className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Ir a Certificaciones</span>
          </button>
        </div>
      </div>

      {/* Four Metric KPI Grid cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI 1: TOTAL DE PLANES */}
        <div className="bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group hover:border-[#ff2d78] transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#ff2d78]/10 to-transparent rounded-full blur-xl"></div>
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest font-sora">Total de Planes</span>
            <span className="p-1 px-2 rounded-md bg-[#ff2d78]/10 text-[#ff2d78] text-[9px] font-bold">META 98%</span>
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white font-space">390</span>
            <span className="text-xs text-gray-400">cargados</span>
          </div>
          <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
            Consolidado general de asignaturas en los niveles de control.
          </p>
        </div>

        {/* KPI 2: PLANES APROBADOS */}
        <div className="bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group hover:border-cyan-400 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-full blur-xl"></div>
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest font-sora">Planes Aprobados</span>
            <span className="p-1 px-2 rounded-md bg-cyan-950 text-cyan-400 text-[9px] font-bold">52 PENDIENTES</span>
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white font-space">338</span>
            <span className="text-xs text-gray-400">validados</span>
          </div>
          <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
            Aprobación final efectuada por los coordinadores académicos.
          </p>
        </div>

        {/* KPI 3: COBERTURA FIRMAS */}
        <div className="bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group hover:border-yellow-500 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-full blur-xl"></div>
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest font-sora">Firmas Criptográficas</span>
            <span className="p-1 px-2 rounded-md bg-yellow-950 text-yellow-400 text-[9px] font-bold">REQUISITO</span>
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white font-space">86.7%</span>
            <span className="text-xs text-green-400 font-bold flex items-center gap-0.5"><TrendingUp className="w-3 h-3" /> +2%</span>
          </div>
          <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
            Certificados cargados con firma digital docente oficial.
          </p>
        </div>

        {/* KPI 4: AVANCE DE GESTIÓN */}
        <div className="bg-gray-950 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[#322340]/25 pointer-events-none"></div>
          <div className="flex justify-between items-start z-10">
            <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest font-sora">Avance Global</span>
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="my-3 flex items-baseline gap-2 z-10">
            <span className="text-4xl font-black text-white font-space">84.2%</span>
            <span className="text-[10px] text-cyan-400 font-bold">Meta: 95%</span>
          </div>
          <div className="w-full bg-gray-800 h-2.5 rounded-full overflow-hidden mt-1 z-10">
            <div className="bg-gradient-to-r from-cyan-400 to-[#ff2d78] h-full rounded-full" style={{ width: '84.2%' }}></div>
          </div>
        </div>
      </div>

      {/* Main Bar Chart Panel Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Custom Bar chart: Plannings vs Approved */}
        <div className="lg:col-span-8 bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-white font-sora">
                Histórico de Planificaciones vs Aprobados
              </h3>
              <p className="text-xs text-gray-400 mt-1 font-sans">
                Evolutivo de carga mensual de material curricular y aprobación bajo firma.
              </p>
            </div>

            {/* Legend for bars */}
            <div className="flex gap-4 font-sans text-[11px] font-bold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-gray-750 border border-gray-600 block rounded-sm"></span>
                <span className="text-gray-400">Total Planes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-gradient-to-t from-cyan-400 to-[#ff2d78] block rounded-sm"></span>
                <span className="text-gray-200">Aprobados Vía Firma</span>
              </div>
            </div>
          </div>

          {/* Svg custom chart element */}
          <div className="relative w-full h-64 mt-4 font-space">
            {/* Horizontal Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
              <div className="w-full h-px bg-white border-dashed"></div>
              <div className="w-full h-px bg-white border-dashed"></div>
              <div className="w-full h-px bg-white border-dashed"></div>
              <div className="w-full h-px bg-white border-dashed"></div>
              <div className="w-full h-px bg-white border-dashed"></div>
            </div>

            {/* Bars container */}
            <div className="absolute inset-x-4 inset-y-0 flex justify-between items-end pt-6 font-semibold select-none">
              {monthlyReportData.map((data, index) => {
                const maxVal = getMaxHeight();
                const plansHeightPercent = (data.plans / maxVal) * 85; // leave some space
                const approvedHeightPercent = (data.approved / maxVal) * 85;
                const isHovered = hoveredMonth === index;

                return (
                  <div 
                    key={index}
                    className="flex-1 flex flex-col items-center group relative h-full justify-end cursor-pointer"
                    onMouseEnter={() => setHoveredMonth(index)}
                    onMouseLeave={() => setHoveredMonth(null)}
                  >
                    {/* Tooltip on Hover */}
                    {isHovered && (
                      <div className="absolute -top-4 bg-gray-950 border border-gray-800 text-white p-2.5 rounded-xl z-20 text-[10px] leading-relaxed shadow-2xl font-sans min-w-[110px] text-center">
                        <p className="font-bold text-[#ff2d78] mb-0.5">{data.month} 2026</p>
                        <ul className="text-gray-300">
                          <li>Planes: <span className="font-bold text-white">{data.plans}</span></li>
                          <li>Aprobados: <span className="font-bold text-white">{data.approved}</span></li>
                        </ul>
                      </div>
                    )}

                    {/* Bars stacked double layout */}
                    <div className="flex gap-2 items-end w-full max-w-[60px] h-full justify-center">
                      {/* plans bar (background/gray slate) */}
                      <div 
                        className="w-4 bg-gray-800 border border-gray-700/65 rounded-t-sm transition-all duration-500 scale-100 group-hover:bg-gray-700"
                        style={{ height: `${plansHeightPercent}%` }}
                      ></div>
                      {/* approved bar (foreground/neon) */}
                      <div 
                        className={`w-4 bg-gradient-to-t from-[#ff2d78] to-[#00ffcc] rounded-t-sm transition-all duration-500 shadow-sm ${
                          isHovered ? 'brightness-110 shadow-[0_0_12px_rgba(255,45,120,0.5)]' : ''
                        }`}
                        style={{ height: `${approvedHeightPercent}%` }}
                      ></div>
                    </div>

                    {/* Monthly Label */}
                    <span className="text-[10px] text-gray-400 mt-2 font-bold font-sora block">{data.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Level Performance layout */}
        <div className="lg:col-span-4 bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-sora">
              Rendimiento por Nivel
            </h3>
            <p className="text-xs text-gray-400 mt-1 font-sans">
              Seguimiento porcentual de las planificaciones vigentes por ciclo educativo.
            </p>
          </div>

          <div className="space-y-4 my-4 font-sans text-xs font-semibold">
            {levelsCompliance.map((level, i) => {
              const isCrit = level.percentage < 80;
              return (
                <div key={i} className="p-3 bg-gray-950 rounded-xl border border-gray-800/60 flex flex-col gap-1.5 hover:border-cyan-400 transition-colors">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-200">{level.name}</span>
                    <span className={`font-space font-black ${isCrit ? 'text-[#ff2d78]' : 'text-cyan-400'}`}>
                      {level.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-850 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${isCrit ? 'bg-[#ff2d78]' : 'bg-cyan-400'}`} 
                      style={{ width: `${level.percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[10px] text-gray-500 leading-relaxed font-sans mt-0.5">
            <b>Nota:</b> Nivel Secundario Técnico muestra el menor índice de cumplimiento y mantiene 4 alertas activas de retraso.
          </p>
        </div>
      </div>

      {/* Grid Cuadro de Honor & Actividad Reciente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Cuadro de Honor */}
        <div className="bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-1.5 mb-4 border-b border-gray-800 pb-3">
            <Award className="w-5 h-5 text-yellow-500 animate-pulse" />
            <h3 className="text-lg font-bold text-white font-sora">
              Salón de la Fama - 100% Cumplimiento
            </h3>
          </div>

          <div className="space-y-4.5 divide-y divide-gray-800/60 flex-1 font-sans text-xs">
            {/* Honor 1 */}
            <div className="flex items-center justify-between pt-3 first:pt-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-[#ff2d78] p-[1.5px] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-gray-950 flex items-center justify-center font-bold text-white text-[11px]">
                    RS
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-200">Ciencias Exactas</h4>
                  <p className="text-[11px] text-gray-400">Dir: Prof. Ricardo Sosa</p>
                </div>
              </div>

              <span className="bg-cyan-950 text-cyan-400 text-[10px] font-black px-3 py-1 rounded-xl shadow-sm border border-cyan-800/60">
                100% REGULADO
              </span>
            </div>

            {/* Honor 2 */}
            <div className="flex items-center justify-between pt-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff2d78] to-purple-600 p-[1.5px] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-gray-950 flex items-center justify-center font-bold text-white text-[11px]">
                    EM
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-200">Humanidades e Historia</h4>
                  <p className="text-[11px] text-gray-400">Dir: Prof. Elisa Martínez</p>
                </div>
              </div>

              <span className="bg-yellow-950/40 text-yellow-500 text-[10px] font-black px-3 py-1 rounded-xl border border-yellow-850/60">
                98% COMPLETO
              </span>
            </div>

            {/* Honor 3 */}
            <div className="flex items-center justify-between pt-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-200">Idiomas Extranjeros</h4>
                  <p className="text-[11px] text-gray-400">Dir: Prof. Jean Durant</p>
                </div>
              </div>

              <span className="bg-gray-800 text-gray-300 text-[10px] font-black px-3 py-1 rounded-xl">
                92% COMPLETO
              </span>
            </div>
          </div>
        </div>

        {/* Actividad Reciente */}
        <div className="bg-gray-900 border border-gray-800/80 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-1.5 mb-4 border-b border-gray-800 pb-3">
            <Activity className="w-5 h-5 text-[#ff2d78]" />
            <h3 className="text-lg font-bold text-white font-sora">
              Registro de Actividad en Tiempo Real
            </h3>
          </div>

          <div className="space-y-4 flex-1 text-xs font-semibold leading-relaxed">
            {recentEvents.map((evt, idx) => {
              const isUmbral = evt.action.includes('Umbral');
              return (
                <div key={idx} className="flex gap-3 justify-between items-start font-sans">
                  <div className="flex gap-2.5 items-start">
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${isUmbral ? 'bg-[#ff2d78]' : 'bg-cyan-400'}`}></span>
                    <div>
                      <p className="text-gray-200 font-bold">
                        <span className={`text-[10px] font-black uppercase tracking-wider rounded px-1.5 py-0.5 leading-none shrink-0 inline-block mr-1.5 ${
                          isUmbral ? 'bg-[#ff2d78]/10 text-[#ff2d78]' : 'bg-cyan-950 text-cyan-400'
                        }`}>
                          {evt.action}
                        </span>
                        {evt.dept}
                      </p>
                      <p className="text-gray-400 text-[11px] font-sans mt-0.5">{evt.detail}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold shrink-0">{evt.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
