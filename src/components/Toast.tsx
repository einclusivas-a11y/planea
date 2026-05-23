import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'warning' | 'info';
  title: string;
  description: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 min-w-[320px] max-w-[420px]" id="toast-container">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onClose: () => void }> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const config = {
    success: {
      bg: 'bg-emerald-50 border-emerald-200',
      iconColor: 'text-emerald-500',
      icon: <CheckCircle className="h-5 w-5" />
    },
    warning: {
      bg: 'bg-amber-50 border-amber-200',
      iconColor: 'text-amber-500',
      icon: <AlertTriangle className="h-5 w-5" />
    },
    info: {
      bg: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-500',
      icon: <CheckCircle className="h-5 w-5" /> // Default fallback
    }
  }[toast.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      layout
      className={`p-4 rounded-xl border shadow-lg flex items-start gap-3 backdrop-blur-md ${config.bg} relative overflow-hidden`}
      id={`toast-${toast.id}`}
    >
      <div className={`p-1 rounded-lg bg-white shadow-sm shrink-0 ${config.iconColor}`}>
        {config.icon}
      </div>
      <div className="flex-1 pr-6">
        <h4 className="font-semibold text-sm text-slate-800 leading-tight">{toast.title}</h4>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{toast.description}</p>
      </div>
      <button 
        onClick={onClose} 
        className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 absolute top-2 right-2"
        id={`toast-close-${toast.id}`}
      >
        <X className="h-4 w-4" />
      </button>
      <div className="absolute bottom-0 left-0 h-[3px] bg-emerald-500 w-full animate-[shrink-progress_5s_linear_forwards]" />
    </motion.div>
  );
};
