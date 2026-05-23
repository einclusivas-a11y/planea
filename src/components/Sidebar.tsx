import { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Layers, 
  Settings, 
  HelpCircle, 
  Award, 
  ChevronRight, 
  Skull,
  Play,
  Terminal,
  LogOut
} from 'lucide-react';
import { ViewType, LanguageType } from '../types';
import { logout } from '../utils/auth';
import { dictionary } from '../data';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  lang: LanguageType;
  currentStep?: number;
  completedStepsCount?: number;
}

export default function Sidebar(props: SidebarProps) {
  const currentView = props.currentView;
  const setView = props.setView;
  const lang = props.lang;
  const currentStep = props.currentStep || 1;
  const completedStepsCount = props.completedStepsCount || 0;

  const text = dictionary[lang];

  // Map Step titles to translated strings
  const stepLabel = lang === 'es' ? 'Simulación: Paso' : 'Simulating: Step';

  return (
    <aside 
      id="planea-desktop-sidebar"
      className="hidden md:flex bg-[#0f0f1c] border-r border-[#ff2d78]/25 shadow-[4px_0_24px_rgba(0,0,0,0.6)] h-screen w-64 fixed left-0 top-0 flex-col pt-20 pb-6 z-45"
    >
      <div className="px-6 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono tracking-wider font-bold text-[#00ffcc] uppercase neon-glow-secondary">
            {text.manualSubtitle}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1.5 mt-2">
        {/* Dashboard Link */}
        <button
          onClick={() => setView('dashboard')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded text-sm font-semibold font-label uppercase tracking-wider transition-all duration-300 ${
            currentView === 'dashboard'
              ? 'text-[#00ffcc] border-r-2 border-[#00ffcc] bg-[#00ffcc]/10 drop-shadow-[0_0_8px_rgba(0,255,204,0.3)]'
              : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-5 h-5" />
            <span>{text.dashboard}</span>
          </div>
          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${currentView === 'dashboard' ? 'rotate-90' : ''}`} />
        </button>

        {/* Manual / Biblioteca Link */}
        <button
          onClick={() => setView('manual')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded text-sm font-semibold font-label uppercase tracking-wider transition-all duration-300 ${
            currentView === 'manual'
              ? 'text-[#00ffcc] border-r-2 border-[#00ffcc] bg-[#00ffcc]/10 drop-shadow-[0_0_8px_rgba(0,255,204,0.3)]'
              : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5" />
            <span>{text.manualTitle}</span>
          </div>
          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${currentView === 'manual' ? 'rotate-90' : ''}`} />
        </button>

        {/* Training Simulation Link */}
        <button
          onClick={() => setView('training')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded text-sm font-semibold font-label uppercase tracking-wider transition-all duration-300 ${
            currentView === 'training'
              ? 'text-[#ff2d78] border-r-2 border-[#ff2d78] bg-[#ff2d78]/10 drop-shadow-[0_0_8px_rgba(255,45,120,0.3)]'
              : 'text-gray-400 hover:text-[#ff2d78] hover:bg-gray-800/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5" />
            <span>{lang === 'es' ? 'Simulación Portal' : 'Simulation Portal'}</span>
          </div>
          <span className="text-[10px] font-mono font-bold bg-[#ff2d78]/20 px-2 py-0.5 rounded text-[#ff2d78] animate-pulse">
            {completedStepsCount === 5 ? 'DONE' : `${completedStepsCount}/5`}
          </span>
        </button>
      </nav>

      <div className="px-4 pt-4 mt-auto border-t border-[#ff2d78]/15 space-y-3">
        {/* Virtual Instructor Widget Status inside side shelf */}
        <div className="bg-[#141424] border border-[#00ffcc]/30 rounded p-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#00ffcc]/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-ping"></span>
            <span className="text-[9px] font-mono uppercase tracking-wider text-[#00ffcc]">ARIA INTEL ACTIVE</span>
          </div>
          <p className="text-[11px] text-gray-400 font-body leading-relaxed">
            {lang === 'es' 
              ? 'Sistemas estables. Simulación lista para evaluar competencias.' 
              : 'Systems healthy. Simulation portal ready for onboarding.'}
          </p>
        </div>

        <div className="flex flex-col gap-1 items-stretch">
          <button 
            type="button"
            className="flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-[#00ffcc] transition-colors py-2 px-1"
          >
            <HelpCircle className="w-4 h-4 text-[#00ffcc]" />
            <span>SUPPORT CENTRAL</span>
          </button>
          
          <button 
            type="button"
            onClick={async () => { await logout(); }}
            className="flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-[#ff2d78] transition-colors py-2 px-1 text-left"
          >
            <LogOut className="w-4 h-4 text-[#ff2d78]" />
            <span>{lang === 'es' ? 'CONCLUIR SESIÓN' : 'EXIT SESSION'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
