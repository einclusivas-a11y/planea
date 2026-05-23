import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts';
import { 
  TrendingUp, CheckCircle, Clock, AlertCircle, FileText, Download, Filter, Eye 
} from 'lucide-react';
import { motion } from 'motion/react';
import { AcademicPlan } from '../types';

interface DashboardProps {
  plans: AcademicPlan[];
  onViewPlan: (plan: AcademicPlan) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ plans, onViewPlan }) => {
  // Stats
  const totalPlans = plans.length;
  const approvedCount = plans.filter(p => p.status === 'Approved').length;
  const inRevisionCount = plans.filter(p => p.status === 'InRevision').length;
  const rejectedCount = plans.filter(p => p.status === 'Rejected').length;
  const draftCount = plans.filter(p => p.status === 'Borrador').length;

  const globalFulfillment = Math.round((approvedCount / (totalPlans - draftCount || 1)) * 100);

  // Cumplimiento por Grado Chart Data
  const gradoData = [
    { name: '1º Semestre', cumplimiento: 92 },
    { name: '2º Semestre', cumplimiento: 84 },
    { name: '3º Semestre', cumplimiento: 78 },
    { name: '4º Semestre', cumplimiento: 85 },
    { name: '5º Semestre', cumplimiento: 90 },
    { name: '6º Semestre', cumplimiento: 75 },
  ];

  // Estado Global Pie Chart Data
  const stateData = [
    { name: 'Aprobados', value: approvedCount, color: '#10b981' },
    { name: 'En Revisión', value: inRevisionCount, color: '#f59e0b' },
    { name: 'Borrador', value: draftCount, color: '#64748b' },
    { name: 'Rechazados', value: rejectedCount, color: '#ef4444' },
  ];

  // Cumplimiento por Asignatura Data (Table view / mini bars)
  const subjectFulfillment = [
    { subject: 'Cálculo Diferencial', progress: 85, dept: 'Ciencias Básicas' },
    { subject: 'Realismo Mágico', progress: 100, dept: 'Humanidades' },
    { subject: 'Leyes de la Termodinámica', progress: 90, dept: 'Ciencias Básicas' },
    { subject: 'Biología Molecular', progress: 70, dept: 'Ciencias de la Salud' },
    { subject: 'Sintaxis Española', progress: 50, dept: 'Humanidades' },
  ];

  // Distribución de Saberes (Radar Chart)
  const saberesData = [
    { subject: 'Saber (Conceptual)', A: 90, fullMark: 100 },
    { subject: 'Saber Hacer (Procedimental)', A: 82, fullMark: 100 },
    { subject: 'Saber Ser/Convivir', A: 75, fullMark: 100 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
      id="dashboard-view"
    >
      {/* Upper header action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5" id="dashboard-header">
        <div>
          <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight" id="dashboard-title">Portal Académico</h1>
          <p className="text-sm text-slate-500 mt-1">Monitoreo en tiempo real del cumplimiento de planificaciones y firmas digitales.</p>
        </div>
        <div className="flex items-center gap-3" id="dashboard-actions">
          <div className="relative">
            <select className="appearance-none bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-4 py-2.5 pr-8 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm font-medium transition-all cursor-pointer">
              <option>Ciclo Activo: 2026-I</option>
              <option>Ciclo Futuro: 2026-II</option>
              <option>Ciclo Anterior: 2025-II</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <Filter className="h-3 w-3" />
            </div>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-blue-500/10 transition-all hover:-translate-y-0.5 active:translate-y-0">
            <Download className="h-4 w-4" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Core Executive Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="dashboard-stats-grid">
        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden" id="stat-card-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cumplimiento Global</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2 font-sans" id="stat-ful">{globalFulfillment}%</h3>
            </div>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-600">
            <span className="font-semibold">+4.2%</span>
            <span className="text-slate-400">vs. mes anterior</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500" />
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden" id="stat-card-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Planificaciones Entregadas</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2 font-sans">{approvedCount + inRevisionCount} <span className="text-sm font-medium text-slate-400">/ {totalPlans}</span></h3>
            </div>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-slate-500">
            <span className="font-semibold text-indigo-600">{approvedCount}</span> aprobadas y <span className="font-semibold text-amber-500">{inRevisionCount}</span> en revisión.
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500" />
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden" id="stat-card-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Firmas Pendientes</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2 font-sans text-amber-600" id="stat-signatures-pending">{inRevisionCount}</h3>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-amber-600">
            <span className="p-1 rounded-full bg-amber-100 h-2 w-2" />
            <span className="font-medium">Requieren firma este ciclo</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500" />
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden" id="stat-card-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Rechazos Críticos</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2 font-sans text-red-600">{rejectedCount}</h3>
            </div>
            <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
              <AlertCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-red-600">
            <span className="font-semibold">Requieren correcciones urgentes</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500" />
        </motion.div>
      </div>

      {/* Analytics Visualization Grid - Step 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-viz-grid-1">
        {/* Cumplimiento por Grado */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col" id="chart-grado-container">
          <h3 className="font-semibold text-sm text-slate-900 mb-5 flex items-center gap-2">
            <span className="h-3 w-1.5 bg-blue-600 rounded-full" />
            Cumplimiento de Entrega por Grado / Semestre
          </h3>
          <div className="h-[280px] w-full" id="bar-chart-grado">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradoData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#64748b' }} />
                <YAxis unit="%" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '10px', color: '#fff', fontSize: '11px', border: 'none' }}
                  formatter={(value) => [`${value}%`, 'Cumplimiento']}
                />
                <Bar dataKey="cumplimiento" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={34}>
                  {gradoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Estado Global (Pie Chart) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col" id="chart-estado-container">
          <h3 className="font-semibold text-sm text-slate-900 mb-5 flex items-center gap-2">
            <span className="h-3 w-1.5 bg-emerald-500 rounded-full" />
            Estado Global de Planificaciones
          </h3>
          <div className="h-[180px] flex items-center justify-center relative" id="pie-chart-estado">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stateData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {stateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Planes']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-bold text-slate-800">{totalPlans}</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Planes Totales</span>
            </div>
          </div>
          {/* Custom Legends */}
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs" id="pie-legends">
            {stateData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-600 bg-slate-50/50 p-1.5 px-2.5 rounded-lg border border-slate-100">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name}:</span>
                <span className="font-bold text-slate-900 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extra Interactive Analytics Grid - Step 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="dashboard-viz-grid-2">
        {/* Cumplimiento por Asignatura (Linear bar lines list) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col" id="dashboard-subjects-compliance">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
              <span className="h-3 w-1.5 bg-indigo-500 rounded-full" />
              Cumplimiento por Asignatura Clave
            </h3>
            <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-2 py-0.5 rounded-md">Ciclo Activo</span>
          </div>
          <div className="space-y-4 flex-1 flex flex-col justify-center" id="subject-bars-list">
            {subjectFulfillment.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span className="truncate">{item.subject}</span>
                  <span className="text-indigo-600">{item.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <p className="text-[9px] text-slate-400 font-mono">{item.dept}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Distribucion de Saberes (Radar Chart) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col animate-[fade-in_0.5s_ease-out]" id="dashboard-saberes">
          <h3 className="font-semibold text-sm text-slate-900 mb-5 flex items-center gap-2">
            <span className="h-3 w-1.5 bg-violet-500 rounded-full" />
            Distribución Transversal de Saberes
          </h3>
          <p className="text-xs text-slate-500 mb-2">Equilibrio pedagógico consolidado según los objetivos de aprendizaje de los planes activos.</p>
          <div className="h-[220px] w-full flex items-center justify-center" id="radar-chart-saberes">
            <ResponsiveContainer width="95%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={saberesData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10, fontWeight: 500 }} />
                <Radar name="Saberes" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.15} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '10px', color: '#fff', fontSize: '11px', border: 'none' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Actividad Reciente de Planificaciones */}
      <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm" id="dashboard-recent-activity">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
            <span className="h-3 w-1.5 bg-slate-800 rounded-full" />
            Lista de Actividad Reciente de Firmas
          </h3>
          <span className="text-xs text-slate-400">Últimos registros de auditoría</span>
        </div>
        <div className="overflow-x-auto" id="dashboard-recent-tbl">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Planificación</th>
                <th className="pb-3">Docente / Propietario</th>
                <th className="pb-3">Grado</th>
                <th className="pb-3">Avance</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3 text-right pr-2">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {plans.slice(0, 4).map((plan) => (
                <tr key={plan.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-slate-800">{plan.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{plan.code}</div>
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2.5">
                      <img 
                        src={plan.teacherAvatar} 
                        alt={plan.teacher} 
                        className="h-7 w-7 rounded-lg object-cover ring-2 ring-white shadow-sm" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-medium text-slate-700">{plan.teacher}</span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span className="bg-slate-100/80 text-slate-600 font-semibold px-2 py-0.5 rounded-md text-[10px] border border-slate-200/55">
                      {plan.grade}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${plan.progress}%` }}
                        />
                      </div>
                      <span className="font-bold text-[10px] text-slate-500">{plan.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                      plan.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      plan.status === 'InRevision' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      plan.status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-200' :
                      'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {plan.status === 'Approved' ? 'Aprobado' :
                       plan.status === 'InRevision' ? 'En Revisión' :
                       plan.status === 'Rejected' ? 'Rechazado' : 'Borrador'}
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2">
                    <button 
                      onClick={() => onViewPlan(plan)} 
                      className="inline-flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Ver Detalles"
                      id={`btn-view-${plan.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
