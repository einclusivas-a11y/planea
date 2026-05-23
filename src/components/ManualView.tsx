import { useState, FormEvent } from 'react';
import { 
  BookOpen, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Send, 
  Sparkles, 
  ArrowRight, 
  Fingerprint, 
  Award, 
  FileText, 
  Lightbulb,
  X,
  Plus
} from 'lucide-react';
import { LanguageType } from '../types';
import { dictionary, faqs } from '../data';

interface ManualViewProps {
  lang: LanguageType;
  setView: (view: 'dashboard' | 'manual' | 'training') => void;
}

interface ChatMessage {
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export default function ManualView(props: ManualViewProps) {
  const lang = props.lang;
  const setView = props.setView;

  const text = dictionary[lang];

  // Manual states
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Chat window state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { 
      sender: 'agent', 
      text: text.supportWidgetGreeting, 
      time: 'Just now' 
    }
  ]);

  // Support Chat logic
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text: chatInput,
      time: 'Just now'
    };

    setChatMessages(prev => [...prev, userMsg]);
    const responseQuery = chatInput.toLowerCase();
    setChatInput('');

    // Simulate reactive smart advisor replies
    setTimeout(() => {
      let replyText = '';
      if (responseQuery.includes('firma') || responseQuery.includes('signature') || responseQuery.includes('sign')) {
        replyText = lang === 'es' 
          ? 'Para firmar planes, ve al Portal de Capacitación (Paso 3) y usa el panel con trazo del mouse/pantalla táctil.'
          : 'To sign plans, go to the Training Portal (Step 3) and interact with the mouse/touch drawing canvas.';
      } else if (responseQuery.includes('report') || responseQuery.includes('analytics') || responseQuery.includes('cómo exportar')) {
        replyText = lang === 'es'
          ? 'Los reportes se validan de forma automática en el Paso 4. Puedes finalizarlos y exportar tu certificado holográfico en el Paso 5.'
          : 'Reports validate automatically in Step 4. You can finalize them and export your hologram certificate in Step 5.';
      } else {
        replyText = lang === 'es'
          ? 'Interesante pregunta. El sistema PLANEA v2.0 asiste tu docencia. Te sugerimos abrir la pantalla de Simulación Activa para poner en práctica estos flujos.'
          : 'Good point. The PLANEA v2.0 assistant is here. We suggest starting the interactive simulation to try the actual steps.';
      }

      setChatMessages(prev => [...prev, {
        sender: 'agent',
        text: replyText,
        time: 'Just now'
      }]);
    }, 1000);
  };

  // Toggle accordions helper
  const handleToggleFaq = (index: number) => {
    if (expandedFaqIndex === index) {
      setExpandedFaqIndex(null);
    } else {
      setExpandedFaqIndex(index);
    }
  };

  // Filter FAQs based on query
  const filteredFaqs = faqs.filter(faq => {
    const q = faq.question[lang].toLowerCase();
    const a = faq.answer[lang].toLowerCase();
    const search = searchQuery.toLowerCase();
    return q.includes(search) || a.includes(search);
  });

  return (
    <div id="planea-manual-wrapper" className="space-y-10 animate-fadeIn text-white p-1 pb-16 min-h-screen">
      
      {/* Cityscape Glowing Head Banner */}
      <section className="relative rounded overflow-hidden border border-[#ff2d78]/20 bg-[#141424] h-[340px] flex items-center">
        {/* Sky Background Overlay */}
        <div className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            alt="Neon City Skyline background" 
            className="w-full h-full object-cover opacity-15 scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzG_VC7Kla6pMHUms0pK-i16x18Ux7qnTdx4W-xTMVmG9zXm0oCCxrJZS85rWGC7eSuW9S-e-AqF-AWrLi-3UMZHqlZvliKvn8oRvPT0CdMNwD-5GW99JJyQ0eJqB3xj6JcD0-EL6hNXe_s9mk3Nt0LjTKPHXfmyDuIKWYjqzR-dxNF2JZcjppRcrlSwqw6VU9UW7xrbFg8YS9ZwwY8L40xQ_FOhJF4xAGiZ2ZEXDnN_yitZL19qk4X3K54it_lQ4WaiGhlr8ZFok"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-[#0a0a14]/60 to-[#141424]"></div>
        </div>

        {/* Content Box */}
        <div className="relative z-10 px-6 md:px-12 max-w-2xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-[#ff2d78]/20 border border-[#ff2d78] text-[#ff2d78] font-mono text-[10px] uppercase font-bold tracking-widest shadow-[0_0_8px_rgba(255,45,120,0.3)]">
              {text.manualSubtitle}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-ping"></span>
          </div>

          <h1 className="text-3xl md:text-5xl font-headline font-black text-white leading-tight uppercase tracking-tight">
            {text.manualHeader}
          </h1>

          <p className="text-sm md:text-md text-gray-400 font-body leading-relaxed max-w-xl">
            {text.manualDesc}
          </p>

          <div className="pt-4">
            <button 
              onClick={() => setView('training')}
              className="bg-[#00ffcc] text-black font-label font-bold text-xs tracking-widest uppercase hover:bg-white hover:shadow-[0_0_15px_#00ffcc] transition-all px-6 py-3 rounded-sm flex items-center gap-2"
            >
              <span>{text.getStarted}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Guide Cards Row (Screen 2 Quick Start Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Step 1 Profile config */}
        <div className="bg-[#11111e] border border-gray-800 p-6 rounded hover:border-[#ff2d78]/30 transition-all group">
          <div className="w-12 h-12 bg-[#ff2d78]/10 rounded flex items-center justify-center border border-[#ff2d78]/30 mb-4 group-hover:bg-[#ff2d78]/25 transition-all">
            <FileText className="w-5 h-5 text-[#ff2d78]" />
          </div>
          <h3 className="text-sm font-label font-bold text-white uppercase tracking-wider mb-2">
            Paso 1: {lang === 'es' ? 'Foliador Docente' : 'Docent Folio'}
          </h3>
          <p className="text-xs text-gray-400 font-body leading-relaxed">
            {lang === 'es' 
              ? 'Complete el registro inicial de su identidad docente institucional con el código de onboarding unificado.'
              : 'Complete the initial registry of your academic credentials using the unified onboarding token.'}
          </p>
        </div>

        {/* Step 2 Interface layout */}
        <div className="bg-[#11111e] border border-gray-800 p-6 rounded hover:border-[#00ffcc]/30 transition-all group">
          <div className="w-12 h-12 bg-[#00ffcc]/10 rounded flex items-center justify-center border border-[#00ffcc]/30 mb-4 group-hover:bg-[#00ffcc]/25 transition-all">
            <Fingerprint className="w-5 h-5 text-[#00ffcc]" />
          </div>
          <h3 className="text-sm font-label font-bold text-white uppercase tracking-wider mb-2">
            Paso 2: {lang === 'es' ? 'Firma Digital' : 'Biometric Keys'}
          </h3>
          <p className="text-xs text-gray-400 font-body leading-relaxed">
            {lang === 'es' 
              ? 'Firme digitalmente e introduzca su trazo manuscrito interactivo certificado por criptografía local.'
              : 'Sign digitally and log your certified, locally hashed handwritten authentication string.'}
          </p>
        </div>

        {/* Step 3 Control panel */}
        <div className="bg-[#11111e] border border-gray-800 p-6 rounded hover:border-[#ffe04a]/30 transition-all group">
          <div className="w-12 h-12 bg-[#ffe04a]/10 rounded flex items-center justify-center border border-[#ffe04a]/30 mb-4 group-hover:bg-[#ffe04a]/25 transition-all">
            <Award className="w-5 h-5 text-[#ffe04a]" />
          </div>
          <h3 className="text-sm font-label font-bold text-white uppercase tracking-wider mb-2">
            Paso 3: {lang === 'es' ? 'Certificación' : 'Compliance'}
          </h3>
          <p className="text-xs text-gray-400 font-body leading-relaxed">
            {lang === 'es' 
              ? 'Concluya exitosamente las auditorías del simulador, genere reportes generales e imprima sus diplomas.'
              : 'Pass the simulator audits, compile overall status files, and unlock your physical hologram diplomas.'}
          </p>
        </div>

      </section>

      {/* Accordion FAQ + Optimization section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* FAQs Accordion (Col span 7) */}
        <div className="lg:col-span-7 bg-[#11111e] border border-gray-800 p-6 rounded space-y-6">
          <div>
            <h2 className="text-2xl font-headline font-bold text-white">
              {text.faqsTitle}
            </h2>
            <p className="text-xs text-gray-400 font-body leading-relaxed mt-1">
              {text.faqsDesc}
            </p>
          </div>

          {/* Search FAQ */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text"
              placeholder={lang === 'es' ? 'Escribe tu consulta...' : 'Search answers...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a0a14] border border-gray-800 rounded px-4 py-2 pl-10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00ffcc]"
            />
          </div>

          {/* List FAQs Accordion */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => {
              const isExpanded = expandedFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="border border-gray-800/80 rounded bg-[#0a0a14] transition-all"
                >
                  <button
                    onClick={() => handleToggleFaq(index)}
                    className="w-full flex items-center justify-between p-4 text-left font-label text-sm font-bold text-gray-300 hover:text-[#00ffcc] active:bg-[#11111e] transition-colors"
                  >
                    <span>{faq.question[lang]}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[#ff2d78]" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 text-xs text-gray-400 font-body leading-relaxed border-t border-gray-800/50 animate-slideDown">
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <p className="text-center text-gray-500 py-6 text-xs font-mono">
                {lang === 'es' ? 'No se encontraron resultados.' : 'No results found.'}
              </p>
            )}
          </div>
        </div>

        {/* Optimisation Right banner column (Col span 5) */}
        <div className="lg:col-span-5 bg-[#141424] border-l-4 border-[#00ffcc] p-6 rounded flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ffcc]/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          
          <div className="space-y-4">
            <span className="text-[#ffe04a] font-label text-[10px] tracking-[0.25em] font-bold block uppercase">
              {text.controlPanel}
            </span>
            <h3 className="text-xl md:text-2xl font-headline font-extrabold text-white leading-snug">
              {text.controlPanelDesc}
            </h3>
            
            <p className="text-xs text-gray-400 font-body leading-relaxed">
              {lang === 'es'
                ? 'Hemos configurado telemetrías inteligentes en tu folleto digital para que la entrega de reportes pedagógicos no sufra congestiones.'
                : 'We have provisioned live feedback nodes so educational telemetry loads do not hit regional congestion limits during heavy evaluation windows.'}
            </p>

            <ul className="text-xs space-y-2 text-gray-300 font-mono pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full"></span>
                <span>CPU Load: 24% (Optimal)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ff2d78] rounded-full"></span>
                <span>Latency: v2_19ms (Stable)</span>
              </li>
            </ul>
          </div>

          <div className="pt-8 flex gap-2">
            <button 
              onClick={() => setChatOpen(true)}
              className="bg-[#ff2d78]/10 hover:bg-[#ff2d78]/20 text-[#ff2d78] border border-[#ff2d78]/30 font-label font-bold text-xs tracking-wider uppercase px-4 py-2.5 rounded-sm transition-all flex items-center justify-center gap-2 flex-1"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{text.contactSupport}</span>
            </button>
          </div>
        </div>

      </section>

      {/* FOOTER METRICS INFO */}
      <footer className="pt-10 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
        <div>
          <span>{text.allRightsReserved}</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">{text.privacy}</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">{text.terms}</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">{text.security}</a>
        </div>
      </footer>

      {/* FLOATING SUPPORT CHAT WIDGET - Screen 3 design */}
      {chatOpen ? (
        <div 
          id="planea-live-support-chat" 
          className="fixed bottom-6 right-6 w-80 md:w-96 bg-[#0f0f1c] border-2 border-[#ff2d78] shadow-[0_0_24px_rgba(255,45,120,0.35)] rounded z-50 overflow-hidden flex flex-col h-[400px]"
        >
          {/* Support Widget Header */}
          <div className="bg-[#ff2d78] text-white px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-white" />
              <span className="font-label font-bold tracking-wider text-xs uppercase text-white">
                {text.supportWidgetTitle}
              </span>
            </div>
            
            <button 
              onClick={() => setChatOpen(false)}
              className="text-white hover:text-black transition-colors"
              aria-label="Close support chat"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Support Widget Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0a0a14] scrollbar-thin">
            {chatMessages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
              >
                <div 
                  className={`p-3 text-xs rounded-lg ${
                    msg.sender === 'user' 
                      ? 'bg-[#ff2d78] text-white rounded-br-none' 
                      : 'bg-[#141424] text-gray-300 rounded-bl-none border border-gray-800'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-gray-500 font-mono mt-1 px-1">
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Support Widget Input form */}
          <form 
            onSubmit={handleSendMessage}
            className="p-2.5 bg-[#141424] border-t border-gray-800 flex gap-2"
          >
            <input 
              type="text"
              placeholder={text.typeHere}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-black text-xs font-body text-white border border-gray-700 focus:border-[#ff2d78] focus:outline-none rounded px-3 py-1.5"
            />
            <button 
              type="submit"
              className="bg-[#ff2d78] p-2 hover:bg-white text-white hover:text-[#ff2d78] transition-colors rounded"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      ) : (
        /* Floating Trigger circle button */
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#ff2d78] text-white hover:bg-[#00ffcc] hover:text-black hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-[0_0_16px_rgba(255,45,120,0.5)] cursor-pointer z-50 group"
          title={text.contactSupport}
        >
          <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#00ffcc] rounded-full border-2 border-[#0a0a14] animate-ping"></span>
        </button>
      )}

    </div>
  );
}
