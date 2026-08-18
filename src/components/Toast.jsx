import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export const ToastContainer = ({ toasts, onDismiss }) => {
  if (!toasts || toasts.length === 0) return null;

  const getToastIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />;
      case "info":
      default:
        return <Info className="w-4 h-4 text-indigo-600 shrink-0" />;
    }
  };

  const getToastStyles = (type) => {
    switch (type) {
      case "success":
        return "border-emerald-200 bg-white text-slate-900";
      case "error":
        return "border-rose-200 bg-white text-slate-900";
      case "info":
      default:
        return "border-indigo-200 bg-white text-slate-900";
    }
  };

  return (
    <div
      id="toast-notifications-container"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          id={`toast-item-${toast.id}`}
          className={`pointer-events-auto p-4 rounded-xl border shadow-xl flex items-start justify-between gap-3 animate-in slide-in-from-bottom-2 duration-200 ${getToastStyles(
            toast.type
          )}`}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5">{getToastIcon(toast.type)}</div>
            <div>
              <p className="text-xs font-bold text-slate-900 tracking-tight leading-none">
                {toast.title}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-snug">
                {toast.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="text-slate-400 hover:text-slate-600 p-0.5 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
