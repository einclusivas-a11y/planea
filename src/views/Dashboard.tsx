import { FileEdit, BookOpen, Settings, CheckCircle, TrendingUp, Calendar, LayoutGrid } from 'lucide-react';
import { UserProfile, LessonPlan, Resource } from '../types';

interface DashboardProps {
  userProfile: UserProfile;
  lessonPlan: LessonPlan;
  resources: Resource[];
  setView: (view: string) => void;
  onNewPlan: () => void;
}

export default function Dashboard({ userProfile, lessonPlan, resources, setView, onNewPlan }: DashboardProps) {
  return (
    <div className="space-y-8 animate-fade-in p-1">
      {/* Welcome Hero Panel */}
      <div className="bg-gradient-to-r from-[#00346f] to-[#004a99] text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center pr-10 pointer-events-none">
          <GraduationCap fontSize="180px" />
        </div>
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="bg-[#dee8ff]/20 text-[#dee8ff] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Ciclo Lectivo Actual: {userProfile.academicCycle}
          </span>
          <h1 className="font-headline text-3xl md:text-4xl font-black">
            ¡Hola de nuevo, {userProfile.name.split(' ')[0]}!
          </h1>
          <p className="text-[#ecf1ff] text-sm md:text-base leading-relaxed">
            Te damos la bienvenida a PLANEA. Aquí puedes organizar tus unidades temáticas, diseñar secuencias didácticas basadas en el dilema ético, y compartir recursos con tus estudiantes.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => setView('plan_creator')}
              className="bg-white text-[#00346f] px-5 py-2 rounded-xl font-bold text-sm hover:bg-[#ecf1ff] transition-colors flex items-center gap-2"
            >
              <FileEdit className="w-4 h-4" />
              <span>Ver Plan Activo</span>
            </button>
            <button
              onClick={() => setView('library')}
              className="bg-[#00346f]/40 text-white border border-white/20 px-5 py-2 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explorar Biblioteca</span>
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Quick KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-[#e7eeff] shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-[#f0f3ff] rounded-lg text-[#00346f]">
            <FileEdit className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#737783] font-medium uppercase tracking-wider">Planificación</p>
            <p className="text-xl font-bold text-[#111c2d] truncate">1 Unit Activa</p>
            <p className="text-[10px] text-green-600 font-bold flex items-center gap-1 mt-0.5">
              <span>● Borrador Completo</span>
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-[#e7eeff] shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-green-50 rounded-lg text-green-600">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#737783] font-medium uppercase tracking-wider">Objetivos</p>
            <p className="text-xl font-bold text-[#111c2d]">
              {lessonPlan.specificObjectives.length + 1} Definidos
            </p>
            <p className="text-[10px] text-green-600 font-bold mt-0.5">1 General + {lessonPlan.specificObjectives.length} Específicos</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-[#e7eeff] shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-amber-50 rounded-lg text-amber-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#737783] font-medium uppercase tracking-wider">Biblioteca</p>
            <p className="text-xl font-bold text-[#111c2d]">{resources.length} Recursos</p>
            <p className="text-[10px] text-[#737783] mt-0.5">42% de almacenamiento</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-[#e7eeff] shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-purple-50 rounded-lg text-purple-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#737783] font-medium uppercase tracking-wider">Estado de Cuenta</p>
            <p className="text-xl font-bold text-[#111c2d]">{userProfile.role}</p>
            <p className="text-[10px] text-green-600 font-bold mt-0.5">Miembro Activo</p>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Recent Plan Overview & Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-xl font-bold text-[#111c2d]">Plan de Estudios en Curso</h2>
            <button
              onClick={() => setView('plan_creator')}
              className="text-[#00346f] text-xs font-semibold hover:underline"
            >
              Editar contenidos completo →
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#e7eeff] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7eeff] pb-4">
              <div>
                <span className="px-2 py-0.5 bg-[#d0e1fb] text-[#111c2d] text-[10px] font-bold rounded uppercase mr-2 font-mono">
                  {lessonPlan.grade}
                </span>
                <span className="text-lg font-bold text-[#00346f]">{lessonPlan.subject}</span>
              </div>
              <p className="text-xs text-[#737783] flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5" />
                <span>Inicio: {lessonPlan.startDate} ({lessonPlan.duration})</span>
              </p>
            </div>

            <div>
              <p className="text-xs text-[#737783] font-bold uppercase tracking-wider mb-1">Estructura Temática</p>
              <div className="bg-[#f0f3ff] p-4 rounded-lg border border-[#e7eeff] max-h-36 overflow-y-auto">
                <p className="text-xs text-[#424751] font-mono whitespace-pre-wrap leading-relaxed">{lessonPlan.contentDescription}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-[#737783] font-medium">
                Instrumento Sugerido de Evaluación: <strong className="text-[#00346f]">{lessonPlan.selectedInstrument}</strong>
              </span>
              <button
                onClick={() => setView('plan_creator')}
                className="bg-[#d0e1fb] text-[#00346f] px-3 py-1 rounded-lg text-xs font-bold hover:bg-[#00346f] hover:text-white transition-all"
              >
                Abrir Creador
              </button>
            </div>
          </div>

          {/* Tips area or Bento layout detail */}
          <div className="bg-amber-50/70 border border-amber-200/60 rounded-xl p-5 flex gap-4 items-start">
            <span className="p-2 bg-amber-100 rounded-lg text-amber-700 text-lg">💡</span>
            <div>
              <h4 className="text-sm font-bold text-amber-900">Consejo Curricular</h4>
              <p className="text-xs text-amber-800 leading-relaxed mt-1">
                Para el desarrollo de competencias de <strong>Pensamiento Crítico</strong>, te sugerimos utilizar debates estructurados con la secuencia del Dilema del Tranvía. Asegúrate de vincular los indicadores de logros conceptuales con el producto final evaluable.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Action & Profile status details */}
        <div className="space-y-6">
          <h2 className="font-headline text-xl font-bold text-[#111c2d]">Accesos Rápidos</h2>

          <div className="space-y-4">
            <button
              onClick={onNewPlan}
              className="w-full bg-white hover:bg-[#dee8ff]/30 p-4 rounded-xl border border-[#e7eeff] shadow-sm text-left flex items-start gap-4 transition-all"
            >
              <span className="p-3 bg-[#e7eeff] text-[#00346f] rounded-lg">➕</span>
              <div>
                <p className="text-sm font-bold text-[#111c2d]">Crear Nuevo Plan Curricular</p>
                <p className="text-xs text-[#737783] mt-0.5">Genera un lienzo en blanco para una nueva materia.</p>
              </div>
            </button>

            <button
              onClick={() => setView('library')}
              className="w-full bg-white hover:bg-[#dee8ff]/30 p-4 rounded-xl border border-[#e7eeff] shadow-sm text-left flex items-start gap-4 transition-all"
            >
              <span className="p-3 bg-green-50 text-green-700 rounded-lg">📂</span>
              <div>
                <p className="text-sm font-bold text-[#111c2d]">Subir Archivos y Recursos</p>
                <p className="text-xs text-[#737783] mt-0.5">Carga guías de aprendizaje en PDF o presentaciones.</p>
              </div>
            </button>

            <button
              onClick={() => setView('profile')}
              className="w-full bg-white hover:bg-[#dee8ff]/30 p-4 rounded-xl border border-[#e7eeff] shadow-sm text-left flex items-start gap-4 transition-all"
            >
              <span className="p-3 bg-[#f0f3ff] text-purple-700 rounded-lg">⚙️</span>
              <div>
                <p className="text-sm font-bold text-[#111c2d]">Ajustar Datos del Docente</p>
                <p className="text-xs text-[#737783] mt-0.5">Actualiza tu firma de correo, cargo o contraseña.</p>
              </div>
            </button>
          </div>

          {/* Quick Account Brief Info block */}
          <div className="bg-white rounded-xl shadow-sm border border-[#e7eeff] p-5 space-y-4">
            <h3 className="text-xs font-bold text-[#737783] uppercase tracking-widest">Identidad Académica</h3>
            <div className="flex items-center gap-3">
              <img
                src={userProfile.avatarUrl}
                alt="Docente"
                className="w-12 h-12 rounded-full object-cover border border-[#c2c6d3]"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-sm font-bold text-[#111c2d]">{userProfile.name}</p>
                <p className="text-xs text-[#737783]">{userProfile.email}</p>
              </div>
            </div>
            <div className="pt-2 text-xs text-[#737783] space-y-1.5 border-t border-[#e7eeff]">
              <div className="flex justify-between">
                <span>Rol Asociado:</span>
                <strong className="text-[#111c2d]">{userProfile.position}</strong>
              </div>
              <div className="flex justify-between">
                <span>Fecha Ingreso:</span>
                <strong className="text-[#111c2d]">{userProfile.memberSince}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal dummy symbol so that typescript is satisfied
function GraduationCap(props: { fontSize: string }) {
  return (
    <svg width={props.fontSize} height={props.fontSize} viewBox="0 0 24 24" fill="none" stroke="currentColor font-medium" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[#004a99]">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}
