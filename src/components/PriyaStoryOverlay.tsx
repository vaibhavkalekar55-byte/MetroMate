import { ArrowRight, CheckCircle2, Clock, IndianRupee, RotateCcw, X } from 'lucide-react';
import type { Language } from '../types/metro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { useCountUp } from '../hooks/useCountUp';
import { RippleButton } from './RippleButton';

interface PriyaStoryBarProps {
  stepIndex: number; // 0..4
  totalSteps: number;
  language: Language;
  onNext: () => void;
  onExit: () => void;
}

/** Compact step indicator shown at the top while "Play Priya's story" is running */
export function PriyaStoryStepBar({
  stepIndex,
  totalSteps,
  language,
  onNext,
  onExit,
}: PriyaStoryBarProps) {
  const copy = EXTENDED_COPY[language].demo;
  const activeStep = copy.steps[stepIndex] ?? copy.steps[0];
  const isLast = stepIndex >= totalSteps - 1;

  return (
    <div
      role="region"
      aria-label={copy.playingLabel}
      className="sticky top-14 z-30 bg-[#1B0C38]/95 backdrop-blur-xl text-white border-b border-orange-400/35 shadow-lg mm-screen-enter"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-[#FDBA74] tabular-nums whitespace-nowrap">
              {stepIndex + 1} {copy.stepOf} {totalSteps}
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="font-semibold text-white truncate">{activeStep.title}</span>
          </div>
          <p className="text-xs text-[#DDD6FE] truncate mt-0.5">{activeStep.description}</p>
        </div>

        {/* Step progress dots + Next / Exit */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 mr-1" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === stepIndex
                    ? 'w-6 bg-[#EA580C]'
                    : idx < stepIndex
                      ? 'w-2.5 bg-[#FDBA74]'
                      : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>

          <RippleButton
            type="button"
            onClick={onNext}
            className="min-h-[44px] px-4 py-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>{isLast ? copy.finishBtn : copy.nextBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </RippleButton>

          <button
            type="button"
            onClick={onExit}
            aria-label={copy.skipBtn}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface PriyaSummaryModalProps {
  open: boolean;
  language: Language;
  onReplay: () => void;
  onClose: () => void;
}

/** Animated summary card counting up "₹60 saved, 18 minutes saved" at the end of Priya's story */
export function PriyaSummaryModal({
  open,
  language,
  onReplay,
  onClose,
}: PriyaSummaryModalProps) {
  const copy = EXTENDED_COPY[language].demo;
  const savedRupees = useCountUp(open ? 60 : 0, 720);
  const savedMinutes = useCountUp(open ? 18 : 0, 720);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D0819]/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="priya-summary-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mm-glass mm-screen-enter max-w-md w-full p-6 sm:p-7 text-center border-[#EA580C]/40">
        <div className="w-14 h-14 rounded-2xl bg-[#EA580C] text-white flex items-center justify-center mx-auto shadow-[0_10px_28px_-6px_rgba(234,88,12,0.75)]">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <span className="block text-xs font-semibold text-[#EA580C] mt-4">
          {copy.summaryBadge}
        </span>
        <h2
          id="priya-summary-title"
          className="text-2xl font-bold tracking-tight text-[#1A1228] dark:text-white mt-1"
        >
          {copy.summaryTitle}
        </h2>
        <p className="text-xs sm:text-sm text-[#645A73] dark:text-[#B9AED0] mt-1.5 leading-relaxed">
          {copy.summarySubtitle}
        </p>

        {/* Animated Count-Up Hero Numbers: ₹60 saved, 18 minutes saved */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-[#240B4D] to-[#4C1D95] text-white p-4">
            <div className="inline-flex items-center gap-1 text-[#FDBA74] text-xs font-medium">
              <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.savedRupeesLabel}</span>
            </div>
            <span className="block text-3xl sm:text-4xl font-bold tabular-nums text-white mt-1">
              ₹{savedRupees}
            </span>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#C2410C] text-white p-4">
            <div className="inline-flex items-center gap-1 text-[#FFEDD5] text-xs font-medium">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.savedMinutesLabel}</span>
            </div>
            <span className="block text-3xl sm:text-4xl font-bold tabular-nums text-white mt-1">
              {savedMinutes} min
            </span>
          </div>
        </div>

        <p className="text-sm font-semibold text-[#1A1228] dark:text-white mt-4 tabular-nums">
          ₹{savedRupees} saved, {savedMinutes} minutes saved.
        </p>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onReplay}
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{copy.replayBtn}</span>
          </button>
          <RippleButton
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
          >
            {copy.closeBtn}
          </RippleButton>
        </div>
      </div>
    </div>
  );
}
