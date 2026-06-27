import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, AlertCircle, RefreshCw, Info, X } from 'lucide-react';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 max-w-md w-full px-4 pointer-events-none">
      {toasts.map((toast) => {
        const getIcon = () => {
          switch (toast.type) {
            case 'success':
              return <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />;
            case 'rebalance':
              return <RefreshCw className="w-6 h-6 text-teal-400 animate-spin shrink-0" />;
            case 'warning':
              return <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />;
            default:
              return <Info className="w-6 h-6 text-sky-500 shrink-0" />;
          }
        };

        const getBorder = () => {
          switch (toast.type) {
            case 'success':
              return 'border-emerald-500/50 bg-slate-900 text-white shadow-emerald-500/10';
            case 'rebalance':
              return 'border-teal-500/80 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white shadow-teal-500/20';
            case 'warning':
              return 'border-amber-500/50 bg-slate-900 text-white shadow-amber-500/10';
            default:
              return 'border-slate-700 bg-slate-900 text-white shadow-xl';
          }
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start space-x-3 p-4 rounded-2xl border shadow-2xl transition-all duration-300 animate-slide-up ${getBorder()}`}
          >
            <div className="pt-0.5">{getIcon()}</div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm text-emerald-300">{toast.title}</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
