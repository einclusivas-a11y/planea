import { useState } from 'react';
import { 
  Bell, 
  Search, 
  Terminal, 
  Menu,
  Globe,
  User,
  HelpCircle,
  X,
  BookOpen,
  LayoutDashboard,
  Award
} from 'lucide-react';
import { LanguageType, ViewType } from '../types';
import { dictionary } from '../data';

interface HeaderProps {
  lang: LanguageType;
  setLang: (lang: LanguageType) => void;
  currentView: ViewType;
  setView: (view: ViewType) => void;
  completedStepsCount: number;
}

export default function Header(props: HeaderProps) {
  const lang = props.lang;
  const setLang = props.setLang;
  const currentView = props.currentView;
  const setView = props.setView;
  const completedStepsCount = props.completedStepsCount;

  const text = dictionary[lang];

  // Mobile menu open state
  const [mobileMenuOpen, setMobileMenuOpen] = viewState();

  function viewState() {
    const state = useState(false);
    return state;
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#0a0a14]/85 backdrop-blur-md border-b border-[#ff2d78]/25 shadow-[0_0_16px_rgba(255,45,120,0.15)] flex justify-between items-center px-4 md:px-8 w-full z-50">
      
      {/* Brand & Burger Controls on mobile */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 rounded border border-gray-700 text-gray-300 hover:text-[#00ffcc] focus:ring-1 focus:ring-[#00ffcc]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div 
          onClick={() => setView('dashboard')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          {/* Planea Logo */}
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-[#ff2d78] to-[#00ffcc] p-1 flex items-center justify-center font-black text-xs text-black">
            P
          </div>
          <span className="text-2xl font-headline font-black text-[#ff2d78] drop-shadow-[0_0_8px_#ff2d78] tracking-tighter uppercase select-none">
            PLANEA
          </span>
        </div>
      </div>

      {/* Center Search Info on Large Screens */}
      <div className="hidden lg:flex items-center flex-1 max-w-sm mx-12">
        <div className="relative w-full group">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00ffcc] transition-colors">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text"
            placeholder={lang === 'es' ? 'Buscar en la plataforma...' : 'Search learning protocols...'}
            className="w-full bg-[#141424] border border-[#ff2d78]/20 focus:border-[#00ffcc] rounded-full pl-10 pr-4 py-1 font-body text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#00ffcc] placeholder-gray-500 transition-all"
          />
        </div>
      </div>

      {/* Right Controls - Language select, alerts, profile */}
      <div className="flex items-center gap-4">
        
        {/* Language Pill Picker */}
        <div className="flex items-center gap-1.5 bg-[#141424] border border-[#ff2d78]/25 px-2 py-1 rounded-full text-[11px] font-label font-bold transition-all">
          <button
            onClick={() => setLang('es')}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              lang === 'es' 
                ? 'bg-[#ff2d78]/20 text-[#ff2d78] shadow-[0_0_8px_rgba(255,45,120,0.3)] font-black' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            ES
          </button>
          <div className="w-[1px] h-3 bg-gray-700"></div>
          <button
            onClick={() => setLang('en')}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              lang === 'en' 
                ? 'bg-[#00ffcc]/20 text-[#00ffcc] shadow-[0_0_8px_rgba(0,255,204,0.3)] font-black' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            EN
          </button>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2.5 text-gray-400">
          <button 
            type="button"
            className="relative p-1.5 hover:text-[#ff2d78] transition-colors"
            title={lang === 'es' ? 'Notificaciones' : 'Notifications'}
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#ff2d78] rounded-full animate-pulse shadow-[0_0_6px_#ff2d78]"></span>
          </button>
          
          <button 
            type="button"
            onClick={() => setView('training')}
            className="p-1.5 hover:text-[#00ffcc] transition-colors"
            title={lang === 'es' ? 'Terminal de Simulación' : 'Simulation Term'}
          >
            <Terminal className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-gray-800">
          <div className="hidden sm:block text-right">
            <p className="text-xs font-bold text-white tracking-wide">
              {currentView === 'training' ? 'TRAINEE_042' : 'Dr. Castillo'}
            </p>
            <p className="text-[10px] font-mono font-bold text-gray-500 uppercase">
              {currentView === 'training' ? 'Level 5 Tech' : 'Academic Admin'}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full border border-[#ff2d78]/40 overflow-hidden bg-gray-900 shadow-[0_s0_8px_rgba(255,45,120,0.3)]">
            <img 
              alt="Avatar Profile" 
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHLlqiuLfUunwPvST41WokcUFemuno50nnwj7cPpHbV5WBR_Sj6oyPrTnUr2SuzwP-8r8eiSt9sD_JBA4mTf_R12iTKvRlt-fz5G1TLTaKrQ6qAO_S2LNigqzNYpyPqX1Od0bOGTKoeVBfjOsMImrz-aYtJ9yw9jOCmw9_yr6cyDZpZG5nZgRnCk1I6hXDcv8VeLGglxtHZM2dwk0xE8a__YfMtdRAlb1Vc2eDp8rvKFyzGI-GdOCRwGBeXnVLQSpGQqVXJsmDWp4"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay Portal */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-black/95 z-40 animate-fadeIn flex flex-col p-6 mt-[1px]">
          <div className="flex flex-col gap-3 py-4 flex-1">
            <button
              onClick={() => { setView('dashboard'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3.5 rounded text-left font-label uppercase tracking-widest text-sm font-semibold border-b ${
                currentView === 'dashboard'
                  ? 'border-[#00ffcc] text-[#00ffcc] bg-[#00ffcc]/5'
                  : 'border-gray-800 text-gray-400'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>{text.dashboard}</span>
            </button>

            <button
              onClick={() => { setView('manual'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3.5 rounded text-left font-label uppercase tracking-widest text-sm font-semibold border-b ${
                currentView === 'manual'
                  ? 'border-[#00ffcc] text-[#00ffcc] bg-[#00ffcc]/5'
                  : 'border-gray-800 text-gray-400'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>{text.manualTitle}</span>
            </button>

            <button
              onClick={() => { setView('training'); setMobileMenuOpen(false); }}
              className={`flex items-center justify-between px-4 py-3.5 rounded text-left font-label uppercase tracking-widest text-sm font-semibold border-b ${
                currentView === 'training'
                  ? 'border-[#ff2d78] text-[#ff2d78] bg-[#ff2d78]/5'
                  : 'border-gray-800 text-gray-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5" />
                <span>{lang === 'es' ? 'Simulación Portal' : 'Simulation Portal'}</span>
              </div>
              <span className="text-xs bg-[#ff2d78]/25 text-[#ff2d78] px-2.5 py-1 rounded">
                {completedStepsCount}/5
              </span>
            </button>
          </div>

          <div className="pt-6 border-t border-gray-800 mt-auto text-center space-y-4 pb-6">
            <p className="text-xs text-gray-500 font-mono">
              {text.allRightsReserved}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
