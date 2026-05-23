import { X, Book, FileText, CheckCircle, HelpCircle } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal element */}
      <div className="relative bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-[#dee8ff] z-10 animate-scaleUp">
        
        {/* Header banner */}
        <div className="bg-[#00346f] p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-5 h-5" />
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono font-bold">EDUPLAN PRO SUPPORT</span>
          </div>

          <h3 className="text-lg font-display font-bold">
            Guía de Usuario • Sistema PLANEA
          </h3>
          <p className="text-white/80 text-xs mt-1">
            Respuestas rápidas para agilizar el proceso de corrección y aprobación académica.
          </p>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
          
          <div className="flex gap-3">
            <div className="p-2 bg-[#f0f3ff] rounded-lg text-[#00346f] shrink-0 h-9 w-9 flex items-center justify-center">
              <Book className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c2d] uppercase">Cómo funciona la revisión:</h4>
              <p className="text-xs text-[#424751] mt-1 leading-relaxed">
                Los docentes elaboran el plan académico y los coordinadores añaden observaciones utilizando el feed lateral. Puedes ver las secciones correspondientes del documento filtrándolos con las clavijas de color (<span className="bg-[#00346f]/10 text-[#00346f] px-1 rounded">pines</span>) colocadas en los márgenes de la hoja.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-[#ffdad6] rounded-lg text-[#ba1a1a] shrink-0 h-9 w-9 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c2d] uppercase">Solicitud de Correcciones:</h4>
              <p className="text-xs text-[#424751] mt-1 leading-relaxed">
                Si detectas discrepancias con el currículo nacional, utiliza el botón "Solicitar Correcciones" en la cabecera. Esto enviará una alerta con estado "Pendiente" al casillero de notificaciones del docente o coordinador.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-green-50 rounded-lg text-green-700 shrink-0 h-9 w-9 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c2d] uppercase">Aprobación de Planes:</h4>
              <p className="text-xs text-[#424751] mt-1 leading-relaxed">
                Una vez resueltas todas las observaciones de objetivos y contenidos, pulsa "Aprobar Plan". El documento recibirá el timbre digital de validez pedagógica para su inmediata aplicación académica en el aula.
              </p>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="bg-[#f0f3ff]/40 p-4 border-t border-[#c2c6d3]/20 flex justify-end">
          <button 
            onClick={onClose}
            className="px-5 py-2 bg-[#00346f] hover:bg-[#00346f]/95 text-white text-xs font-bold rounded-lg cursor-pointer"
          >
            Entendido, gracias
          </button>
        </div>

      </div>
    </div>
  );
}
