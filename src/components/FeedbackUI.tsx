import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types/metro';
import { MetroTrainSvg } from './TransportIcons';

interface TrainProgressLoaderProps {
  label: string;
}

/** Small animated train-moving progress loader + skeleton shimmer bars for Gemini waits */
export function TrainProgressLoader({ label }: TrainProgressLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl mm-glass-subtle p-4 space-y-3"
    >
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4C1D95] dark:text-[#DDD6FE]">
        <span>{label}</span>
      </div>

      {/* Moving mini metro train track */}
      <div className="relative h-7 rounded-xl bg-[#EDE9FE]/80 dark:bg-[#241642] overflow-hidden flex items-center px-2">
        <div className="w-full h-1 rounded-full bg-[#C4B5FD]/60 dark:bg-[#4C1D95]/60" />
        <div className="absolute inset-y-0 left-0 w-10 flex items-center mm-train-loader text-[#5B21B6] dark:text-[#C4B5FD]">
          <MetroTrainSvg className="w-8 h-5" />
        </div>
      </div>

      {/* Skeleton shimmer lines */}
      <div className="space-y-2" aria-hidden="true">
        <div className="h-3.5 w-3/4 rounded-md bg-[#E6E0F2] dark:bg-[#2E1F4D] mm-shimmer" />
        <div className="h-3 w-full rounded-md bg-[#ECE7F6] dark:bg-[#271A43] mm-shimmer" />
        <div className="h-3 w-5/6 rounded-md bg-[#ECE7F6] dark:bg-[#271A43] mm-shimmer" />
      </div>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isSuccess = toast.type === 'success';
        return (
          <div
            key={toast.id}
            role={isError ? 'alert' : 'status'}
            className={`pointer-events-auto mm-toast-enter rounded-2xl px-4 py-3 shadow-xl backdrop-blur-xl border flex items-start gap-3 ${
              isError
                ? 'bg-[#FEF2F2]/95 dark:bg-[#3A1219]/95 border-[#FECACA] dark:border-[#991B1B] text-[#7F1D1D] dark:text-[#FECACA]'
                : isSuccess
                  ? 'bg-[#1D0F38]/95 dark:bg-[#19102E]/95 border-[#EA580C]/45 text-white'
                  : 'bg-[#2B1454]/95 border-[#C4B5FD]/25 text-white'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
            ) : isSuccess ? (
              <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-[#C4B5FD] shrink-0 mt-0.5" />
            )}

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-snug">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-xs opacity-80 mt-0.5 leading-snug">{toast.subtitle}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="min-h-[36px] min-w-[36px] -mr-1.5 -mt-1 flex items-center justify-center rounded-xl opacity-75 hover:opacity-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
