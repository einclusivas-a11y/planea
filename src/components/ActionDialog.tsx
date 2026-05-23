import { CheckCircle, AlertTriangle, FileText, Download, X } from 'lucide-react';

interface ActionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'approve' | 'reject' | 'pdf' | null;
  planName?: string;
}

export default function ActionDialog({ isOpen, onClose, type, planName = "Biología Avanzada - Grado 10" }: ActionDialogProps) {
  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal element */}
      <div className="relative bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-[#dee8ff] z-10 animate-scaleUp p-6 text-center">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#737783] hover:text-[#111c2d] p-1 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Message details */}
        {type === 'approve' && (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-600">
              <CheckCircle className="w-10 h-10 fill-current" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#111c2d]">
              ¡Plan De Biología Aprobado!
            </h3>
            <p className="text-xs text-[#424751] leading-relaxed">
              La planificación académica de <strong>"{planName}"</strong> ha sido timbrada y marcada como aprobada. Se ha enviado una notificación de confirmación inmediata al casillero docente.
            </p>
          </div>
        )}

        {type === 'reject' && (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#ffdad6] rounded-full flex items-center justify-center mx-auto text-[#ba1a1a]">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#111c2d]">
              Modificaciones Solicitadas
            </h3>
            <p className="text-xs text-[#424751] leading-relaxed flex-col">
              Se ha cambiado el estado de <strong>"{planName}"</strong> a "Corrección Requerida". Los hilos marcados como "Pendiente" han sido bloqueados para que el docente pueda modificarlos convenientemente.
            </p>
          </div>
        )}

        {type === 'pdf' && (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#f0f3ff] rounded-full flex items-center justify-center mx-auto text-[#00346f]">
              <FileText className="w-10 h-10" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#111c2d]">
              ¡Descarga de PDF Simulada con Éxito!
            </h3>
            <p className="text-xs text-[#424751] leading-relaxed">
              Se ha procesado y empaquetado el volumen escolar para <strong>"{planName}"</strong>. En un entorno real se descargaría el archivo en tu dispositivo de inmediato.
            </p>
          </div>
        )}

        <div className="mt-6">
          <button 
            onClick={onClose}
            className="w-full py-2 bg-[#00346f] hover:bg-[#00346f]/95 text-white text-xs font-bold rounded-lg cursor-pointer transition-all active:scale-[0.98]"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}
