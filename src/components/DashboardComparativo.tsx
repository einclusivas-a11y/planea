import React, { useState } from 'react';
import { 
  TrendingUp, 
  Award, 
  AlertTriangle, 
  Download, 
  Search, 
  SlidersHorizontal,
  ChevronRight,
  Eye,
  Mail,
  CheckCircle2,
  FileText,
  Users,
  LineChart,
  Target,
  Maximize2,
  X,
  Send,
  Zap,
  Check
} from 'lucide-react';
import { Department, initialDepartments } from '../types';

interface DashboardComparativoProps {
  departments: Department[];
  updateDepartments: (deps: Department[]) => void;
  onNavigateToConfig: () => void;
  isDarkTheme: boolean;
}

export default function DashboardComparativo({
  departments,
  updateDepartments,
  onNavigateToConfig,
  isDarkTheme
}: DashboardComparativoProps) {
  // States
  const [selectedDeptId, setSelectedDeptId] = useState<string>('exactas');
  const [filterCiclo, setFilterCiclo] = useState<string>('Ciclo 2024 - 1er Semestre');
  const [filterNivel, setFilterNivel] = useState<string>('Todos los Niveles');
  const [tableFilter, setTableFilter] = useState<'eficiencia' | 'volumen'>('eficiencia');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals state
  const [notificarModal, setNotificarModal] = useState<boolean>(false);
  const [intervenirDept, setIntervenirDept] = useState<Department | null>(null);
  const [detalleDept, setDetalleDept] = useState<Department | null>(null);
  const [notifSuccessText, setNotifSuccessText] = useState<string>('');
  
  // Notification draft state
  const [emailSubject, setEmailSubject] = useState<string>('REQUERIDO: Regularización de Planificaciones y Firmas Pendientes');
  const [emailBody, setEmailBody] = useState<string>('');

  // Find currently highlighted department
  const highlightedDept = departments.find(d => d.id === selectedDeptId) || departments[0];

  // Exclude Artes y Cultura
  const artsDept = departments.find(d => d.id === 'artes') || departments[departments.length - 1];

  // Computed compliance average
  const totalPlanned = departments.reduce((acc, current) => acc + current.totalPlans, 0);
  const totalApproved = departments.reduce((acc, current) => acc + current.approvedPlans, 0);
  const globalCompliance = ((totalApproved / totalPlanned) * 100).toFixed(1);

  // Filtered departments for table
  const filteredDepartments = departments
    .filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (tableFilter === 'eficiencia') {
        return b.advancePercentage - a.advancePercentage;
      } else {
        return b.totalPlans - a.totalPlans;
      }
    });

  // Handle trigger notification draft to Artes y Cultura
  const openNotificationDraft = (dept: Department) => {
    setEmailBody(
      `Estimado(a) Director de ${dept.name},\n\n` +
      `Le escribimos desde la Dirección Académica de PLANEA para manifestar nuestra preocupación respecto al avance de sus planificaciones anuales. Actualmente registra un total de % de avance del ${dept.advancePercentage}%, con ${dept.alertsCount} alertas de firmas digitales pendientes.\n\n` +
      `Es sumamente crítico regularizar esta situación en las próximas 48 horas para evitar el escalamiento automático en el registro operativo.\n\n` +
      `Quedamos a su disposición para coordinar soporte inmediato si es requerido.\n\n` +
      `Atentamente,\n` +
      `Admin_Sistemas - Coordinación General`
    );
    setNotificarModal(true);
  };

  const handleSendNotification = () => {
    setNotifSuccessText('¡Notificación enviada con éxito al correo oficial del departamento!');
    setTimeout(() => {
      setNotifSuccessText('');
      setNotificarModal(false);
    }, 2500);
  };

  const handleApplyIntervention = (deptId: string, customText: string) => {
    // Modify department in list to show compliance increase or reduce alert count as physical feedback of intervention
    const updated = departments.map(d => {
      if (d.id === deptId) {
        return {
          ...d,
          alertsCount: Math.max(0, d.alertsCount - 4),
          advancePercentage: Math.min(100, d.advancePercentage + 10)
        };
      }
      return d;
    });
    updateDepartments(updated);
    setNotifSuccessText(`Intervención registrada y firmada en el sistema. Se incrementó el soporte un 10%.`);
    setTimeout(() => {
      setNotifSuccessText('');
      setIntervenirDept(null);
    }, 2500);
  };

  // Radar chart sizing and point placement
  const renderRadarChart = () => {
    // 4 dimensions: Puntualidad (Top), Contenido (Right), Firma Digital (Bottom), Recursos (Left)
    // Angles: 0(Top), 90(Right), 180(Bottom), 270(Left)
    // Map scores (0-100) to coordinates in box of size 200x200 (center 100,100)
    // Radii of circles
    const calculatePoint = (score: number, index: number) => {
      const radius = (score / 100) * 80; // max radius is 80 px
      const angleRad = (Math.PI / 2) * index - Math.PI / 2; // rotates to start at top
      const x = 100 + radius * Math.cos(angleRad);
      const y = 100 + radius * Math.sin(angleRad);
      return { x, y };
    };

    const exactasScores = [
      departments.find(d => d.id === 'exactas')?.puntualidad || 95,
      departments.find(d => d.id === 'exactas')?.contenido || 90,
      departments.find(d => d.id === 'exactas')?.firmaDigital || 85,
      departments.find(d => d.id === 'exactas')?.recursos || 92,
    ];

    const currentScores = [
      highlightedDept.puntualidad,
      highlightedDept.contenido,
      highlightedDept.firmaDigital,
      highlightedDept.recursos,
    ];

    const exactasPoints = exactasScores.map((score, idx) => calculatePoint(score, idx));
    const currentPoints = currentScores.map((score, idx) => calculatePoint(score, idx));

    const pathExactas = exactasPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
    const pathCurrent = currentPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

    const getRefPoint = (v: number, idx: number) => calculatePoint(v, idx);
    const grid100 = [100, 100, 100, 100].map((_, idx) => getRefPoint(100, idx));
    const grid75 = [75, 75, 75, 75].map((_, idx) => getRefPoint(75, idx));
    const grid50 = [50, 50, 50, 50].map((_, idx) => getRefPoint(50, idx));
    const grid25 = [25, 25, 25, 25].map((_, idx) => getRefPoint(25, idx));

    const polyStr = (pts: any[]) => pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

    return (
      <svg className="w-full h-60 max-w-[260px] mx-auto overflow-visible" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00ffcc" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#00346f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Polygons Grid */}
        <path d={polyStr(grid100)} fill="none" stroke={isDarkTheme ? '#302840' : '#c2c6d3'} strokeWidth="1" />
        <path d={polyStr(grid75)} fill="none" stroke={isDarkTheme ? '#302840' : '#e7eeff'} strokeWidth="1" strokeDasharray="3 3" />
        <path d={polyStr(grid50)} fill="none" stroke={isDarkTheme ? '#302840' : '#e7eeff'} strokeWidth="1" />
        <path d={polyStr(grid25)} fill="none" stroke={isDarkTheme ? '#302840' : '#e7eeff'} strokeWidth="1" strokeDasharray="3 3" />
        
        {/* Axis Lines */}
        <line x1="100" y1="20" x2="100" y2="180" stroke={isDarkTheme ? '#302840' : '#c2c6d3'} strokeWidth="0.75" />
        <line x1="20" y1="100" x2="180" y2="100" stroke={isDarkTheme ? '#302840' : '#c2c6d3'} strokeWidth="0.75" />

        {/* Sciences (Standard reference, dark blue or slate) */}
        {selectedDeptId !== 'exactas' && (
          <path 
            d={pathExactas} 
            fill="rgba(0, 74, 153, 0.05)" 
            stroke="rgb(0, 74, 153)" 
            strokeWidth="1.5" 
            strokeOpacity="0.4"
            className="transition-all duration-500"
          />
        )}

        {/* Highlighted dept */}
        <path 
          d={pathCurrent} 
          fill={isDarkTheme ? 'rgba(255, 45, 120, 0.15)' : 'rgba(0, 52, 111, 0.08)'} 
          stroke={isDarkTheme ? '#ff2d78' : '#00346f'} 
          strokeWidth="2" 
          className="transition-all duration-500"
          style={{ filter: isDarkTheme ? 'drop-shadow(0 0 4px rgba(255, 45, 120, 0.5))' : '' }}
        />

        {/* Score nodes */}
        {currentPoints.map((p, idx) => (
          <circle 
            key={idx} 
            cx={p.x} 
            cy={p.y} 
            r="4.5" 
            fill={isDarkTheme ? '#00ffcc' : '#00346f'} 
            stroke={isDarkTheme ? '#ff2d78' : '#ffffff'} 
            strokeWidth="1.5" 
            className="transition-all duration-500 cursor-pointer hover:r-6"
          />
        ))}

        {/* Label placement ticks */}
        <text x="100" y="12" textAnchor="middle" className="text-[9px] font-bold fill-current opacity-70">PUNTUALIDAD</text>
        <text x="188" y="103" textAnchor="start" className="text-[9px] font-bold fill-current opacity-70">CONTENIDO</text>
        <text x="100" y="196" textAnchor="middle" className="text-[9px] font-bold fill-current opacity-70">FIRMA DIGITAL</text>
        <text x="12" y="103" textAnchor="end" className="text-[9px] font-bold fill-current opacity-70">RECURSOS</text>
      </svg>
    );
  };

  // Mock excel or pdf downloading
  const triggerPdfMockDownload = () => {
    setNotifSuccessText('Generando reporte en PDF de Dashboard Comparativo...');
    setTimeout(() => {
      setNotifSuccessText('¡PDF del reporte descargado con éxito!');
      const link = document.createElement('a');
      link.href = '#';
      setTimeout(() => setNotifSuccessText(''), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Alert Success */}
      {notifSuccessText && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <span className="font-semibold text-sm">{notifSuccessText}</span>
        </div>
      )}

      {/* Header & Global Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-gray-100 dark:border-gray-800">
        <div>
          <div className="flex items-center gap-2 text-primary dark:text-primary-fixed-dim font-semibold text-xs tracking-wider uppercase mb-1">
            <Target className="w-4 h-4 text-primary" />
            <span>Métricas & Auditoría</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white font-headline">
            Dashboard Comparativo
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl text-sm leading-relaxed">
            Analice el desempeño transversal entre departamentos académicos para identificar brechas de gestión y mejores prácticas institucionales.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-end gap-3 w-full lg:w-auto">
          <div className="flex flex-col gap-1.5 flex-1 lg:flex-initial">
            <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest pl-1">Ciclo Lectivo</label>
            <select 
              value={filterCiclo}
              onChange={(e) => setFilterCiclo(e.target.value)}
              className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all font-semibold"
            >
              <option>Ciclo 2024 - 1er Semestre</option>
              <option>Ciclo 2023 - Anual</option>
              <option>Ciclo 2022 - Anual</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 flex-1 lg:flex-initial">
            <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest pl-1">Nivel Académico</label>
            <select 
              value={filterNivel}
              onChange={(e) => setFilterNivel(e.target.value)}
              className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all font-semibold"
            >
              <option>Todos los Niveles</option>
              <option>Nivel Primario</option>
              <option>Nivel Secundario</option>
              <option>Nivel Terciario</option>
            </select>
          </div>

          <button 
            onClick={triggerPdfMockDownload}
            className="bg-primary hover:bg-opacity-90 dark:bg-primary-container text-white dark:text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 grow lg:grow-0"
          >
            <Download className="w-4 h-4" />
            <span>Exportar a PDF</span>
          </button>
        </div>
      </div>

      {/* KPIs Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI 1: Cumplimiento Institucional */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-3">
          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block font-sans">
            Cumplimiento Institucional
          </span>
          <div className="flex items-baseline gap-2.5">
            <span className="text-4xl font-extrabold text-blue-900 dark:text-blue-400 leading-none">{globalCompliance}%</span>
            <span className="text-green-600 dark:text-green-400 text-xs font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +3.1%
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full mt-1.5 overflow-hidden">
            <div 
              className="bg-blue-900 h-full rounded-full progress-bar-fill" 
              style={{ width: `${globalCompliance}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-gray-400 italic font-sans">
            Promedio ponderado de todos los departamentos
          </p>
        </div>

        {/* KPI 2: Mayor Avance */}
        <div className="bg-blue-900 dark:bg-gray-950 text-white rounded-2xl p-6 shadow-md border border-transparent dark:border-gray-800 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-blue-200 dark:text-blue-400 uppercase tracking-widest block">
            Mayor Avance
          </span>
          <div className="flex items-start gap-3 mt-1">
            <div className="bg-white/10 p-2.5 rounded-xl shrink-0">
              <Award className="w-6 h-6 text-[#ffe04a]" />
            </div>
            <div>
              <p className="text-xl font-bold leading-tight font-headline">Ciencias Exactas</p>
              <p className="text-xs text-blue-100 dark:text-gray-400 mt-1">98% de planificaciones completadas</p>
            </div>
          </div>
          <div className="mt-auto pt-4 flex justify-between items-center text-[10px] border-t border-white/10 dark:border-gray-800 text-blue-100">
            <span>Director: Prof. Ricardo Sosa</span>
            <span className="bg-white/20 px-2 py-0.5 rounded-md text-white font-bold tracking-wider">DESTACADO</span>
          </div>
        </div>

        {/* KPI 3: Área con más retrasos */}
        <div className="bg-red-50 dark:bg-red-950/20 rounded-2xl p-6 shadow-sm border border-red-100 dark:border-red-900/30 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-widest block">
            Área con más retrasos
          </span>
          <div className="flex items-start gap-3 mt-1">
            <div className="bg-red-100 dark:bg-red-900/30 p-2.5 rounded-xl shrink-0 text-red-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xl font-bold text-red-900 dark:text-red-300 leading-tight font-headline">
                {artsDept.name}
              </p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                {artsDept.advancePercentage}% - {artsDept.alertsCount} alertas de firma pendientes
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => openNotificationDraft(artsDept)}
            className="mt-auto w-full py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-xl uppercase tracking-wider transition-colors shadow-sm"
          >
            Notificar Dirección
          </button>
        </div>
      </div>

      {/* Main Graph Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Horizontal Bars Progress Card */}
        <div className="lg:col-span-7 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white font-headline">
                Avance por Departamento
              </h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-sans mt-1">
                Porcentaje de planificación académica finalizada y aprobada por los docentes.
              </p>
            </div>
            <button 
              onClick={() => alert('Exportando datos curriculares...')}
              className="text-primary hover:underline text-xs font-bold flex items-center gap-1 shrink-0"
            >
              <Download className="w-3.5 h-3.5" /> Exportar
            </button>
          </div>

          {/* Department Bars */}
          <div className="space-y-5 flex-1 flex flex-col justify-center">
            {departments.map((dept) => {
              const isSelected = dept.id === selectedDeptId;
              const isLow = dept.advancePercentage < 65;

              return (
                <div 
                  key={dept.id} 
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`group cursor-pointer p-2.5 rounded-xl transition-all ${
                    isSelected 
                      ? 'bg-blue-50/75 dark:bg-blue-950/20 border-l-4 border-blue-900' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800/40 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className={`font-semibold ${isLow ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-200'}`}>
                      {dept.name}
                    </span>
                    <span className={`font-bold ${isLow ? 'text-red-600 dark:text-red-400' : 'text-primary dark:text-blue-400'}`}>
                      {dept.advancePercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full progress-bar-fill ${
                        isLow ? 'bg-red-600' : 'bg-blue-900'
                      }`} 
                      style={{ width: `${dept.advancePercentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Radar spider representation and interactive panel */}
        <div className="lg:col-span-5 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white font-headline">
                  Dimensiones de Gestión
                </h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-sans">
                  Evaluación multicriterio actual de {highlightedDept.name}.
                </p>
              </div>
              <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md font-extrabold uppercase">
                RADAR VIEW
              </span>
            </div>

            {/* Legend indicators */}
            <div className="flex gap-4 mt-3 pb-3 border-b border-gray-50 dark:border-gray-800/60">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-900 inline-block"></span>
                <span className="text-[10px] font-bold text-gray-500">{highlightedDept.name}</span>
              </div>
              {highlightedDept.id !== 'exactas' && (
                <div className="flex items-center gap-1.5 opacity-60">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                  <span className="text-[10px] font-bold text-gray-500">Logro Ciencias Exactas (Ref)</span>
                </div>
              )}
            </div>
          </div>

          {/* Svg Radar Representation */}
          <div className="relative my-4 flex items-center justify-center">
            {renderRadarChart()}
          </div>

          {/* Contextual Analysis */}
          <div className="bg-gray-50 dark:bg-gray-950 p-4 rounded-xl border border-gray-100 dark:border-gray-800/60">
            <div className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
              <span className="font-extrabold text-blue-900 dark:text-blue-400 uppercase tracking-widest block mb-1 text-[10px]">
                Análisis de Desempeño
              </span>
              <span>
                El departamento de <span className="font-bold text-gray-800 dark:text-white">{highlightedDept.name}</span> registra una nota de puntualidad del <span className="font-medium text-primary dark:text-blue-400">{highlightedDept.puntualidad}%</span>. 
                {highlightedDept.advancePercentage < 70 ? (
                  <span className="text-red-700 dark:text-red-400"> Presenta brechas críticas de firma digital regulada y cobertura curricular que requiere intervención urgente.</span>
                ) : (
                  <span> Muestra un comportamiento óptimo y alineado a los umbrales de planeación vigentes para este periodo semestral.</span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Operational table section */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white font-headline">
              Ranking de Desempeño Operativo
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-sans mt-1">
              Listado consolidado de entrega, tiempos promedio de firma y estados de alerta.
            </p>
          </div>

          {/* Search bar and Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative max-w-xs flex-1 md:flex-initial">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                <Search className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                placeholder="Buscar departamento..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 pl-9 pr-4 py-2 rounded-xl text-xs outline-none focus:border-primary text-gray-700 dark:text-gray-200"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-950 p-1 border border-gray-100 dark:border-gray-800 rounded-xl">
              <button 
                onClick={() => setTableFilter('eficiencia')}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all ${
                  tableFilter === 'eficiencia' 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                }`}
              >
                Eficiencia (% Avante)
              </button>
              <button 
                onClick={() => setTableFilter('volumen')}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all ${
                  tableFilter === 'volumen' 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                }`}
              >
                Volumen (Planes)
              </button>
            </div>
          </div>
        </div>

        {/* Real Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-gray-50 dark:bg-gray-950 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider text-[10px] border-b border-gray-100 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4">Departamento</th>
                  <th className="px-6 py-4 text-center">Planif. Totales</th>
                  <th className="px-6 py-4">% de Avante</th>
                  <th className="px-6 py-4 text-center">Alertas de Firma</th>
                  <th className="px-6 py-4">Respuesta Prom.</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/60 font-medium">
                {filteredDepartments.map((dept) => {
                  const isCritical = dept.advancePercentage < 60;
                  const hasAlerts = dept.alertsCount > 0;

                  return (
                    <tr 
                      key={dept.id}
                      className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-all group"
                    >
                      <td className="px-6 py-4 font-bold text-gray-800 dark:text-gray-200">
                        {dept.name}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                        {dept.totalPlans}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`font-bold ${isCritical ? 'text-red-600' : 'text-gray-800 dark:text-gray-200'}`}>
                            {dept.advancePercentage}%
                          </span>
                          <div className="w-24 bg-gray-100 dark:bg-gray-850 h-1.5 rounded-full overflow-hidden shrink-0">
                            <div 
                              className={`h-full rounded-full ${isCritical ? 'bg-red-600' : 'bg-blue-900'}`} 
                              style={{ width: `${dept.advancePercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {dept.alertsCount === 0 ? (
                          <span className="bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            0 CRÍTICAS
                          </span>
                        ) : dept.alertsStatus === 'CRÍTICAS' ? (
                          <span className="bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400 text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">
                            {dept.alertsCount} CRÍTICAS
                          </span>
                        ) : (
                          <span className="bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            {dept.alertsCount} ACTIVAS
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {dept.responseTime} días
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2.5">
                          <button 
                            onClick={() => setDetalleDept(dept)}
                            title="Ver Grados e Información Académica"
                            className="bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold tracking-wider uppercase text-[10px] flex items-center gap-1 transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Ver Detalle</span>
                          </button>
                          {dept.advancePercentage < 70 ? (
                            <button 
                              onClick={() => setIntervenirDept(dept)}
                              title="Planificar Intervención Académica"
                              className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-lg font-bold tracking-wider uppercase text-[10px] transition-colors"
                            >
                              Intervenir
                            </button>
                          ) : (
                            <button 
                              onClick={() => {
                                setNotifSuccessText(`Notificación de Felicitación Enviada a ${dept.name}`);
                                setTimeout(() => setNotifSuccessText(''), 2500);
                              }}
                              className="bg-green-600 hover:bg-green-700 text-white p-1.5 rounded-lg font-bold tracking-wider uppercase text-[10px] transition-colors"
                            >
                              Felicitar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-950 px-6 py-4 border-t border-gray-100 dark:border-gray-800 text-gray-400 text-[11px] font-sans flex flex-col sm:flex-row justify-between items-center gap-3">
            <span>Mostrando {filteredDepartments.length} de {departments.length} departamentos académicos registrados.</span>
            <div className="flex gap-1">
              <button disabled className="p-1 rounded border border-gray-200 dark:border-gray-700 text-gray-300 cursor-not-allowed">Anterior</button>
              <button disabled className="p-1 rounded border border-gray-200 dark:border-gray-700 text-gray-300 cursor-not-allowed">Siguiente</button>
            </div>
          </div>
        </div>
      </div>

      {/* NOTIFICAR MODAL DRAFT */}
      {notificarModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative text-gray-800 dark:text-gray-100">
            <button 
              onClick={() => setNotificarModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-gray-800 pb-3">
              <Mail className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold font-headline">Borrador de Alerta a Dirección</h2>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-500 mb-1 block uppercase">Destinatario</label>
                <div className="p-2.5 bg-gray-50 dark:bg-gray-950 text-gray-700 dark:text-gray-300 rounded-xl border border-gray-200 dark:border-gray-800 font-semibold">
                  {artsDept.director} - Dirección de {artsDept.name} (artes_dir@planea.edu)
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-500 mb-1 block uppercase">Asunto</label>
                <input 
                  type="text" 
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl font-semibold outline-none focus:border-red-600 text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-gray-500 mb-1 block uppercase">Mensaje</label>
                <textarea 
                  rows={6}
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl outline-none focus:border-red-600 text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-sans"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 font-semibold text-xs pt-4 border-t border-gray-100 dark:border-gray-800">
              <button 
                onClick={() => setNotificarModal(false)}
                className="px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-500"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSendNotification}
                className="px-5 py-2 bg-red-600 text-white rounded-xl flex items-center gap-1.5 hover:bg-red-700"
              >
                <Send className="w-3.5 h-3.5" /> Enviar Notificación
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INTERVENIR DETALLES DIALOG */}
      {intervenirDept && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-gray-800 dark:text-gray-100">
            <button 
              onClick={() => setIntervenirDept(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-gray-800 pb-3">
              <Zap className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold font-headline">Intervenir Departamento</h2>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 leading-relaxed font-sans">
              La intervención administrativa de <b>{intervenirDept.name}</b> permite establecer planes de contingencia, exenciones excepcionales y tutorías de apoyo técnico.
            </p>

            <div className="space-y-4 text-xs font-semibold">
              <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-xl">
                <p className="text-red-900 dark:text-red-300 font-bold uppercase mb-1">Métricas de Alerta</p>
                <ul className="list-disc pl-4 space-y-1 text-red-700 dark:text-red-400 font-sans">
                  <li>Avance: {intervenirDept.advancePercentage}% de planificaciones entregadas</li>
                  <li>Alertas: {intervenirDept.alertsCount} firmas críticas pendientes</li>
                  <li>Respuesta promedio: {intervenirDept.responseTime} días</li>
                </ul>
              </div>

              <div>
                <label className="font-bold text-gray-500 mb-1 block uppercase">Medida Correctiva Directa</label>
                <select className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl text-xs outline-none">
                  <option>Incrementar horas docente de soporte (+10% asistencia de firmas)</option>
                  <option>Establecer extensión de límite de fecha (+5 días de gracia)</option>
                  <option>Reasignar firma requerida al supervisor general</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-gray-500 mb-1 block uppercase">Comentarios y Firma del Coordinador</label>
                <textarea 
                  rows={3}
                  placeholder="Se autoriza asistencia directa para la carga masiva y validación de las 14 planificaciones pendientes..."
                  className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl text-xs outline-none placeholder:italic font-sans leading-relaxed"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 font-semibold text-xs pt-4 border-t border-gray-100 dark:border-gray-800">
              <button 
                onClick={() => setIntervenirDept(null)}
                className="px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-500"
              >
                Cerrar
              </button>
              <button 
                onClick={() => handleApplyIntervention(intervenirDept.id, '')}
                className="px-5 py-2 bg-red-600 text-white rounded-xl flex items-center gap-1 hover:bg-red-700"
              >
                <Check className="w-4 h-4" /> Aplicar Intervención
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETALLE COMPONENT MODAL */}
      {detalleDept && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative text-gray-800 dark:text-gray-100">
            <button 
              onClick={() => setDetalleDept(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-gray-800 pb-3">
              <FileText className="w-5 h-5 text-blue-900" />
              <h2 className="text-lg font-bold font-headline">{detalleDept.name} — Detalle Operativo</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Info Column */}
              <div className="space-y-3 text-xs font-semibold font-sans">
                <div className="p-3 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800">
                  <span className="text-gray-400 block uppercase text-[9px] mb-0.5">Director</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white leading-relaxed">{detalleDept.director}</span>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800">
                  <span className="text-gray-400 block uppercase text-[9px] mb-0.5">Estadísticas Curriculares</span>
                  <div className="grid grid-cols-2 gap-2 mt-1 font-sans">
                    <div>
                      <span className="text-gray-400 block tracking-tight text-[10px]">Total Planificaciones</span>
                      <span className="text-base font-bold text-gray-900 dark:text-white">{detalleDept.totalPlans}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block tracking-tight text-[10px]">Aprobadas / Firmadas</span>
                      <span className="text-base font-bold text-gray-900 dark:text-white">{detalleDept.approvedPlans}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                  <span className="text-blue-900 dark:text-blue-400 block uppercase text-[9px] mb-0.5">Porcentaje Global de Avance</span>
                  <span className="text-2xl font-extrabold text-blue-900 dark:text-blue-300 leading-none">{detalleDept.advancePercentage}%</span>
                </div>
              </div>

              {/* Grades Score list */}
              <div className="p-3 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 space-y-3">
                <span className="text-gray-500 block uppercase text-[9px] mb-1 font-bold">Logros por Área de Control</span>
                
                {/* Puntualidad */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-gray-700 dark:text-gray-300 font-sans">Puntualidad de Carga</span>
                    <span className="text-blue-900 dark:text-blue-400 font-bold">{detalleDept.puntualidad}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-950 h-full rounded-full" style={{ width: `${detalleDept.puntualidad}%` }}></div>
                  </div>
                </div>

                {/* Contenido */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-gray-700 dark:text-gray-300 font-sans">Calidad Curricular</span>
                    <span className="text-blue-900 dark:text-blue-400 font-bold">{detalleDept.contenido}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-950 h-full rounded-full" style={{ width: `${detalleDept.contenido}%` }}></div>
                  </div>
                </div>

                {/* Firma Digital */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-gray-700 dark:text-gray-300 font-sans">Firma Digital Regulada</span>
                    <span className="text-blue-900 dark:text-blue-400 font-bold">{detalleDept.firmaDigital}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-950 h-full rounded-full" style={{ width: `${detalleDept.firmaDigital}%` }}></div>
                  </div>
                </div>

                {/* Recursos */}
                {detalleDept.recursos && (
                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-semibold">
                      <span className="text-gray-700 dark:text-gray-300 font-sans">Uso de Recursos y Labs</span>
                      <span className="text-blue-900 dark:text-blue-400 font-bold">{detalleDept.recursos}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-950 h-full rounded-full" style={{ width: `${detalleDept.recursos}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Support section info */}
            <div className="mt-4 p-3 bg-blue-50/30 dark:bg-gray-950 border border-blue-100/30 dark:border-gray-800 rounded-xl flex items-center gap-3 font-sans text-xs">
              <Users className="w-8 h-8 text-blue-900" />
              <div>
                <p className="font-bold text-gray-800 dark:text-gray-200">Personal Registrado para este ciclo (Total: {(detalleDept.totalPlans / 25).toFixed(0)} docentes)</p>
                <p className="text-gray-500 text-xs mt-0.5">Sincronizado vía base de datos central PLANEA del Ministerio de Educación.</p>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center text-xs border-t border-gray-100 dark:border-gray-800 pt-4 font-semibold">
              <button 
                onClick={onNavigateToConfig}
                className="text-primary hover:underline flex items-center gap-1 text-xs"
              >
                <SlidersHorizontal className="w-4.5 h-4.5" /> Ajustar Umbrales Generales
              </button>
              
              <button 
                onClick={() => setDetalleDept(null)}
                className="px-5 py-2 bg-blue-900 hover:bg-opacity-95 text-white rounded-xl text-xs"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
