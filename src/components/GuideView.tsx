import React, { useState } from 'react';
import { User, SupportMessage } from '../types';
import { STEP_INFOS } from '../data';
import { 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  MessageSquare, 
  Send, 
  Network, 
  Volume2, 
  VolumeX,
  Plus, 
  CheckCircle,
  FileCheck,
  ShieldAlert,
  Terminal,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GuideViewProps {
  currentUser: User;
}

export default function GuideView({ currentUser }: GuideViewProps) {
  const [activeStep, setActiveStep] = useState<string>('01');
  const [pingStatus, setPingStatus] = useState<string>('Reposo');
  const [pinging, setPinging] = useState(false);
  const [showVoice, setShowVoice] = useState(false);

  // Bot Charly state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<SupportMessage[]>([
    { id: '1', sender: 'assistant', text: `¡Hola ${currentUser.name}! Soy Charly, tu asistente cuántico de soporte académico PLANEA. ¿En qué puedo guiarte hoy?`, timestamp: '14:40' }
  ]);

  const faqQuestions = [
    { q: '¿Cómo firmo digitalmente mi planificación?', a: '¡Muy sencillo! Ve al menú "Control de Firmas", selecciona el documento de clase deseado en la cabecera, y haz clic en "Firmar Documento". Introduce el PIN pre-completado de seguridad ("24729-MD5") para completar el blockchain inmutable.' },
    { q: '¿Quién valida mis planes de clase?', a: 'Los planes son validados automáticamente por el algoritmo de redundancia ministerial integrado de PLANEA. Adicionalmente, el Dr. Gabriel Castillo (Director General de Calidad Académica) audita mensualmente el ratio de cumplimiento.' },
    { q: '¿Cómo subo mi ratio de cumplimiento escolar?', a: 'Completando y firmando todas tus planificaciones en el menú "Creador de Planes". Cada plan firmado sube directamente los ratios globales que ves en el panel de "Reportes & Métricas" en vivo.' }
  ];

  const handleSendChat = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // User message
    const userMsg: SupportMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulated helper answers (matching FAQ or general funny cyberpunk text)
    setTimeout(() => {
      let botAnswer = '';
      const query = textToSend.toLowerCase();

      if (query.includes('firma') || query.includes('firmar')) {
        botAnswer = 'Encontrado coincidencia: [FIRMAS_DIGITALES]. Dirígete a "Control de Firmas", selecciona tu planificación y presiona "Firmar". Se requiere un PIN de encriptación que ya dejamos pre-configurado para ti.';
      } else if (query.includes('cobertura') || query.includes('cumplimiento') || query.includes('métrica')) {
        botAnswer = 'Identificado: [MÉTRICAS_CUMPLIMIENTO]. El ratio ideal ministerial es de un 90% mínimo anual. Tu escuela actual posee un 92.4% optimizado en nuestro último reporte de bloque.';
      } else if (query.includes('certificado') || query.includes('diploma') || query.includes('logros')) {
        botAnswer = 'Consulta: [CERTIFICACIONES]. Puedes descargar el diploma "Advanced Pedagogy Specialist" en la sección "Logros y Diplomas" tan pronto como todos tus planes estén autorizados.';
      } else if (query.includes('hola') || query.includes('buenos') || query.includes('tardes')) {
        botAnswer = `Excelente enlace sincronizado. Hola ${currentUser.name}, ¿quieres repasar los tutoriales o realizar un test de latencia de nodo?`;
      } else {
        botAnswer = 'Entendido. Procesando solicitud en nodo central... Compruebo que todo tu canal de planificación se encuentra estable (IP_PORT: 3000 secure). ¿Hay alguna otra duda del blockchain de PLANEA?';
      }

      const botMsg: SupportMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: botAnswer,
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  const handleRunPingResult = () => {
    setPinging(true);
    setPingStatus('CONECTANDO AL NODO VALPARAÍSO_04...');
    setTimeout(() => {
      setPingStatus('APLICANDO RETRO-ALIMENTACIÓN...');
      setTimeout(() => {
        setPingStatus('CONEXIÓN ESTABLE DESCENTRALIZADA • LATENCIA: 32ms • PUERTO EXCLUSIVO_1020');
        setPinging(false);
      }, 800);
    }, 700);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-cyber-bg text-white font-sans cyber-grid-bg relative">
      <div className="absolute top-[10%] left-[10%] w-80 h-80 bg-purple-glow/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Greeting Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/2 p-5 border border-white/5 rounded relative">
        <div className="absolute top-0 right-0 w-8 h-[2px] bg-cyan-glow" />
        <div className="absolute bottom-0 left-0 w-[2px] h-8 bg-pink-glow" />
        <div>
          <h1 className="text-xl font-display font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-glow animate-pulse" />
            Bienvenido a la Neon Edition - Guía de Embarque
          </h1>
          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
            Ecosistema de Planificación y Firma Digital Sincronizada de PLANEA
          </p>
        </div>

        <button
          onClick={() => setShowVoice(!showVoice)}
          className="px-3.5 py-1.5 bg-[#0e0e1a] hover:bg-white/5 text-xs font-mono tracking-widest text-[#00f3ff] hover:text-white rounded border border-[#00f3ff]/25 flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {showVoice ? <Volume2 className="w-4 h-4 text-cyan-glow" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
          <span>{showVoice ? 'Voz Activada' : 'Activar Audio-Guía'}</span>
        </button>
      </div>

      {/* MAIN LAYOUT: Bento Walkthrough list on left (3 columns spanned) & Chatbot Assistant on right (2 columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Walkthrough list */}
        <div className="lg:col-span-3 space-y-4">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
            <Network className="w-4.5 h-4.5 text-cyan-glow" />
            <span>Pasos fundamentales de embarque</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {STEP_INFOS.map((step) => (
              <button
                key={step.stepNum}
                onClick={() => setActiveStep(step.stepNum)}
                className={`p-4 rounded border text-left transition-all relative cursor-pointer overflow-hidden group ${
                  activeStep === step.stepNum
                    ? 'bg-[#0f0a1c] border-pink-glow shadow-[0_0_15px_rgba(255,0,127,0.15)]'
                    : 'bg-[#0e0e1a]/85 border-white/5 hover:bg-white/3'
                }`}
              >
                {/* Horizontal progress highlight indicator for active step */}
                {activeStep === step.stepNum && (
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-glow via-pink-glow to-purple-glow" style={{ animation: 'shimmer 3s infinite' }} />
                )}

                <div className="flex gap-4 items-start">
                  {/* Glowing step count number */}
                  <div className={`text-xl font-display font-black leading-none ${
                    activeStep === step.stepNum ? 'text-pink-glow cyber-glow-pink' : 'text-gray-600'
                  }`}>
                    {step.stepNum}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-white uppercase group-hover:text-cyan-glow transition-colors">
                      {step.title}
                    </h3>
                    <p className={`text-xs leading-relaxed transition-colors ${
                      activeStep === step.stepNum ? 'text-gray-200' : 'text-gray-400'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Floating helper bot Charly chatbot on right */}
        <div className="lg:col-span-2 space-y-4">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
            <MessageSquare className="w-4.5 h-4.5 text-pink-glow" />
            <span>Asistente de Soporte "Bot Charly"</span>
          </div>

          <div className="bg-[#0e0e1a]/85 border border-[#ff007f]/15 rounded p-4 flex flex-col justify-between h-[368px] relative">
            {/* Background scanner line effect details */}
            <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-pink-glow via-transparent to-transparent opacity-30" />
            
            {/* Header of bot chatbot */}
            <div className="flex items-center gap-3 pb-3 border-b border-white/5 shrink-0">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150" 
                  alt="Charly Bot Avatar" 
                  className="w-9 h-9 rounded-full object-cover border border-cyan-glow"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#0a0a14]" />
              </div>
              <div>
                <h4 className="text-xs font-display font-extrabold text-white leading-none">Charly v4.8</h4>
                <span className="text-[9px] font-mono text-cyan-glow uppercase tracking-wider">AI Support Terminal • ACTIVE</span>
              </div>
            </div>

            {/* Chat message content box */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 text-xs">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div className={`p-2.5 rounded leading-relaxed font-sans ${
                    msg.sender === 'user' 
                      ? 'bg-pink-glow/15 border border-[#ff007f]/30 text-white rounded-tr-none' 
                      : 'bg-white/3 border border-white/5 text-gray-100 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase" style={{ fontSize: '7px' }}>
                    {msg.sender === 'user' ? 'TÚ' : 'CHARLY'} • {msg.timestamp}
                  </span>
                </div>
              ))}
            </div>

            {/* FAQ Quick suggestions bar */}
            <div className="py-2 flex gap-1.5 overflow-x-auto shrink-0 border-t border-white/5 max-h-12 flex-nowrap scrollbar-hide">
              {faqQuestions.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendChat(q.q)}
                  className="text-[9px] font-mono text-cyan-glow bg-cyan-glow/5 hover:bg-cyan-glow/25 border border-cyan-glow/20 px-2 py-1 rounded select-none shrink-0 cursor-pointer text-ellipsis whitespace-nowrap overflow-hidden max-w-[150px]"
                  title={q.q}
                >
                  {q.q}
                </button>
              ))}
            </div>

            {/* Chat action action form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendChat(chatInput); }}
              className="pt-2 border-t border-white/5 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe tu duda o selecciona arriba..."
                className="flex-1 bg-[#131322] border border-slate-800 focus:border-pink-glow rounded text-xs px-2.5 py-1.5 outline-hidden"
              />
              <button 
                type="submit" 
                className="p-1 px-3 bg-pink-glow hover:bg-purple-glow text-white rounded text-xs transition-all cursor-pointer font-bold uppercase tracking-wider"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Bottom Ping Node verification section */}
      <div className="bg-[#0e0e1a]/85 border border-white/5 rounded p-5 relative">
        <h3 className="text-xs font-mono uppercase tracking-widest text-[#ffee00] font-bold mb-2">Comprobación de Sincronismo Físico</h3>
        <p className="text-[11px] text-gray-400 mb-4">
          Realiza un ping instantáneo a la pasarela descentralizada PLANEA para verificar que las firmas de tus planificaciones se acoplen correctamente sin demora.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/2 p-3.5 border border-white/5 rounded">
          <button
            onClick={handleRunPingResult}
            disabled={pinging}
            className={`w-full sm:w-auto px-4 py-2 text-xs font-mono font-bold uppercase rounded cursor-pointer border ${
              pinging 
                ? 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400/40 cursor-not-allowed' 
                : 'bg-[#ffee00]/10 hover:bg-[#ffee00] text-[#ffee00] hover:text-black border-[#ffee00]/20 transition-all'
            }`}
          >
            {pinging ? 'Enviando Paquetes...' : 'Hacer Ping al Servidor'}
          </button>

          <div className="flex-1 font-mono text-xs text-gray-300 w-full text-center sm:text-left bg-[#131122] p-2 rounded border border-slate-800 text-[11px] leading-snug">
            <span className="text-gray-500 uppercase">Estado:</span> <span className="text-white font-semibold">{pingStatus}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export { GuideView };
