import { 
  FileCheck, 
  Signature, 
  Users, 
  AlertTriangle, 
  Search, 
  ChevronRight, 
  Filter, 
  Smartphone,
  ArrowUpRight,
  TrendingUp,
  Inbox,
  UserCheck,
  CheckCircle,
  FileText
} from 'lucide-react';
import { 
  COORDINATOR_REVIEWS, 
  DEPARTMENT_PROGRESS_DATA, 
  BOTTLENECK_ALERTS 
} from '../data';
import { useState } from 'react';
import { ReviewActivity } from '../types';

export default function CoordinatorView() {
  
  const [reviews, setReviews] = useState<ReviewActivity[]>(COORDINATOR_REVIEWS);
  const [filterStatus, setFilterStatus] = useState<string>('todos');
  const [alertTriggered, setAlertTriggered] = useState<boolean>(false);

  const handleNotify = () => {
    setAlertTriggered(true);
    alert('¡Notificación enviada! Se ha enviado una alerta de correo institucional interna a los Jefes de Departamento de "Arte y Cultura" e "Idiomas" para urgir la regularización de firmas digitales.');
    setTimeout(() => setAlertTriggered(false), 4000);
  };

  // Filter list accordingly
  const filteredReviews = filterStatus === 'todos' 
    ? reviews 
    : reviews.filter(r => r.status.toLowerCase() === filterStatus.toLowerCase());

  return (
    <div className="space-y-8 animate-fade-in pb-16 font-sans">
      
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-display">
            Portal Académico - <span className="text-[#004a99]">Panel de Gestión Docente</span>
          </h2>
          <p className="text-sm text-slate-500">
            Monitoreo en tiempo real de firmas digitales, entregas curriculares y métricas departamentales globales.
          </p>
        </div>
        
        <button 
          onClick={() => alert('Generando informe académico semestral...')}
          className="bg-[#004a99] hover:bg-[#00346f] text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-xs flex items-center gap-2 cursor-pointer"
        >
          Descargar Resumen Completo <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Summary Stat Rows */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Total Plans */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-[#00346f]/40 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-[#00346f]">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-blue-800 bg-blue-50/70 px-2 py-0.5 rounded-full">+12% vs mes anterior</span>
          </div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">Total de Planificaciones</h3>
          <p className="text-4xl font-black text-slate-900 mt-2">1,284</p>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#004a99] rounded-full w-3/4"></div>
          </div>
        </div>

        {/* Card 2: Document signatures percentage */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-[#00346f]/40 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700">
              <Signature className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-100 text-[9px] font-bold uppercase rounded-md">INTEGRIDAD ALTA</span>
          </div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display font-sans">Documentos Firmados</h3>
          <p className="text-4xl font-black text-emerald-700 mt-2">92.4%</p>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">1,186 de 1,284 completados satisfactoriamente</p>
        </div>

        {/* Card 3: Pending review queue */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-red-300/60 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 rounded-xl text-red-600">
              <AlertCheckIcon className="w-5 h-5" />
            </div>
            <span className="text-red-500 text-xs font-semibold">Crítico</span>
          </div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">Revisiones Pendientes</h3>
          <p className="text-4xl font-black text-red-700 mt-2">45</p>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Promedio actual de espera: 2.4 días</p>
        </div>

      </section>

      {/* Compliance Department Progress Bar and Ring Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Compliance Progress Bars */}
        <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-base font-bold text-slate-900 font-display">Cumplimiento por Departamento</h4>
            <button 
              onClick={() => alert('Mostrando desglose ampliado por departamento académico')}
              className="text-[#004a99] font-bold text-xs flex items-center gap-1 hover:underline cursor-pointer"
            >
              Ver Detalle <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-6">
            {DEPARTMENT_PROGRESS_DATA.map((dept, index) => (
              <div key={dept.name} className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>{dept.name}</span>
                  <span className="text-[#004a99]">{dept.percentage}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      index < 2 ? 'bg-[#00346f]' : 'bg-slate-400'
                    }`}
                    style={{ width: `${dept.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Circular Signature status ring */}
        <div className="lg:col-span-4 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <h4 className="text-base font-bold text-slate-900 font-display mb-4">Estado de Firmas Digitales</h4>
          
          <div className="relative flex items-center justify-center my-4">
            <svg className="w-40 h-40 transform -rotate-90">
              {/* Outer light track */}
              <circle 
                className="text-slate-100" 
                cx="80" 
                cy="80" 
                fill="transparent" 
                r="64" 
                stroke="currentColor" 
                strokeWidth="12"
              ></circle>
              {/* Primary overlay filling */}
              <circle 
                className="text-[#00346f] transition-all duration-1000" 
                cx="80" 
                cy="80" 
                fill="transparent" 
                r="64" 
                stroke="currentColor" 
                strokeDasharray="402" 
                strokeDashoffset="31" // 92.4% compliance representation
                strokeWidth="12"
                strokeLinecap="round"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-[#00346f] leading-none font-display">92%</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tight mt-1">Completado</span>
            </div>
          </div>

          <div className="space-y-2.5 mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
              <div className="w-3 h-3 rounded-full bg-[#00346f]"></div>
              <span>Firmados (1,186)</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <span>Pendientes de validación (98)</span>
            </div>
          </div>
        </div>

      </section>

      {/* Interactive table of recent coordinator reviews and alert notices */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Review table (Spans 8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">Actividad de Revisión Reciente</h4>
              <p className="text-xs text-slate-400">Firmas digitales pendientes e historial de acciones.</p>
            </div>
            
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs font-semibold text-slate-700 border-0 p-0 focus:ring-0 outline-none cursor-pointer bg-transparent"
              >
                <option value="todos">Todos los Estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="finalizado">Finalizado</option>
                <option value="observado">Observado</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                  <th className="px-6 py-4 font-display">Docente</th>
                  <th className="px-6 py-4 font-display">Planificación</th>
                  <th className="px-6 py-4 font-display">Última Acción</th>
                  <th className="px-6 py-4 font-display">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
                {filteredReviews.length > 0 ? (
                  filteredReviews.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-950">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 text-[#00346f] flex items-center justify-center font-bold text-[11px] border border-blue-100">
                            {item.initials}
                          </div>
                          <span>{item.docente}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{item.planification}</td>
                      <td className="px-6 py-4 text-slate-400 italic">{item.lastAction}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide inline-block ${
                          item.status === 'PENDIENTE' ? 'bg-blue-50 text-[#004a99]' :
                          item.status === 'FINALIZADO' ? 'bg-emerald-50 text-emerald-800' :
                          'bg-amber-50 text-amber-800'
                        }`}>
                          {item.status.toLowerCase()}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-slate-400">
                      No se encontraron actividades con el filtro seleccionado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottlenecks alerts widget and coordinator quote (Spans 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-red-50/45 border-l-4 border-red-600 p-6 rounded-2xl shadow-xs space-y-4 flex-1">
            <div className="flex items-center gap-2.5 text-red-700 font-bold text-xs uppercase tracking-wider font-display">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Alerta de Cuellos de Botella</span>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              El algoritmo de PLANEA ha detectado demoras críticas de entrega de firmas en las siguientes cátedras del ciclo lectivo:
            </p>

            <div className="space-y-3">
              {BOTTLENECK_ALERTS.map((alertItem) => (
                <div 
                  key={alertItem.department} 
                  className="bg-white p-4 rounded-xl border border-red-150 shadow-2xs hover:shadow-xs transition-shadow"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-slate-800">{alertItem.department}</span>
                    <span className="text-xs font-black text-red-600 font-display">{alertItem.delayDays} días retraso</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{alertItem.pendingCount} firmas solicitadas atrasadas</span>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={handleNotify}
              className={`w-full py-3 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer ${
                alertTriggered ? 'bg-red-600 text-white opacity-85 scale-95' : ''
              }`}
            >
              {alertTriggered ? 'Notificación Enviada...' : 'Notificar a Coordinadores'}
            </button>
          </div>

          {/* Quick Quote of the day */}
          <div className="bg-blue-50 text-[#00346f] p-5 rounded-2xl border border-blue-100">
            <h5 className="text-[10px] font-bold text-[#004a99] uppercase tracking-wider font-display mb-1">Nota Editorial / Insight</h5>
            <p className="text-xs font-medium italic leading-relaxed">
              "Para el ciclo 2024, la implementación de la autenticación de firmas disminuyó las inconsistencias documentales en un 8%."
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

// Simple supporting icon representation
function AlertCheckIcon(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M12 2H2v10" />
      <path d="M2 18h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10" />
      <path d="M22 2H12v10" />
    </svg>
  );
}
