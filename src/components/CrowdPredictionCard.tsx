import { BookOpen, Clock3, CloudRain, Sparkles, Trophy } from 'lucide-react';
import type { CrowdForecast, CrowdLevel, Language, PunePulseContext } from '../types/metro';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import { useCountUp } from '../hooks/useCountUp';
import { RippleButton } from './RippleButton';

interface CrowdPredictionCardProps {
  forecast: CrowdForecast;
  activeContexts: PunePulseContext[];
  onToggleContext: (ctx: PunePulseContext) => void;
  language: Language;
  t: TranslationBundle;
  highlighted?: boolean;
  onShiftArrivalTime: (deltaMinutes: number) => void;
}

function getLevelStyles(level: CrowdLevel): { text: string; bar: string; stroke: string } {
  if (level === 'High') {
    return {
      text: 'text-[#DC2626] dark:text-[#F87171]',
      bar: 'bg-[#DC2626]',
      stroke: '#EF4444',
    };
  }
  if (level === 'Medium') {
    return {
      text: 'text-[#D97706] dark:text-[#FBBF24]',
      bar: 'bg-[#F59E0B]',
      stroke: '#F59E0B',
    };
  }
  return {
    text: 'text-[#15803D] dark:text-[#4ADE80]',
    bar: 'bg-[#22C55E]',
    stroke: '#22C55E',
  };
}

const PULSE_OPTIONS: {
  id: PunePulseContext;
  icon: typeof CloudRain;
}[] = [
  { id: 'rain', icon: CloudRain },
  { id: 'festival', icon: Sparkles },
  { id: 'match', icon: Trophy },
  { id: 'exam', icon: BookOpen },
];

export function CrowdPredictionCard({
  forecast,
  activeContexts,
  onToggleContext,
  language,
  t,
  highlighted = false,
  onShiftArrivalTime,
}: CrowdPredictionCardProps) {
  const overallStyles = getLevelStyles(forecast.overallLevel);
  const avgScore = Math.round(
    forecast.stationEstimates.reduce((sum, s) => sum + s.score, 0) /
      Math.max(1, forecast.stationEstimates.length)
  );
  const animatedScore = useCountUp(avgScore, 380);

  // Semi-circular SVG gauge math (radius = 44, circumference half = PI * 44 ≈ 138.23)
  const arcLength = Math.PI * 44;
  const dashOffset = arcLength * (1 - Math.min(100, Math.max(0, avgScore)) / 100);

  const activeTipText = forecast.pulseTip ?? t.crowd.tips[forecast.tipKey];
  const activeShiftMinutes =
    forecast.pulseTip && forecast.pulseShiftMinutes !== 0
      ? forecast.pulseShiftMinutes
      : forecast.shiftMinutes;

  return (
    <section
      id="crowd-section"
      className={`mm-glass p-5 ${highlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Header + Animated Crowd Gauge */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
              {t.crowd.title}
            </h2>
            <span className="text-xs font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">
              · {t.pulse.simulatedEstimate}
            </span>
          </div>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
            {t.crowd.disclaimer}
          </p>
        </div>

        {/* Animated Semi-Circular Crowd Gauge (Green / Yellow / Red) */}
        <div className="flex flex-col items-center shrink-0" aria-label={`Estimated crowd ${avgScore}%`}>
          <div className="relative w-28 h-16 flex items-end justify-center">
            <svg viewBox="0 0 108 60" className="w-28 h-16 overflow-visible">
              <path
                d="M 10 54 A 44 44 0 0 1 98 54"
                fill="none"
                stroke="currentColor"
                strokeWidth="9"
                strokeLinecap="round"
                className="text-[#EAE5F3] dark:text-[#2D1F4C]"
              />
              <path
                d="M 10 54 A 44 44 0 0 1 98 54"
                fill="none"
                stroke={overallStyles.stroke}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={arcLength}
                strokeDashoffset={dashOffset}
                className="transition-all duration-300 ease-out"
              />
            </svg>
            <div className="absolute bottom-0 text-center">
              <span className="block text-lg font-bold tabular-nums leading-none text-[#1A1228] dark:text-white">
                {animatedScore}%
              </span>
              <span className={`block text-[11px] font-bold mt-0.5 ${overallStyles.text}`}>
                {t.crowd.levels[forecast.overallLevel]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pune Pulse Context Toggles */}
      <div className="mt-4 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-semibold text-[#4C1D95] dark:text-[#DDD6FE]">
            {t.pulse.label}
          </span>
          {forecast.pulseBoostPercent > 0 && (
            <span className="text-xs font-bold tabular-nums text-[#EA580C]">
              +{forecast.pulseBoostPercent}% {t.pulse.boostNote}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t.pulse.label}>
          {PULSE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const selected = activeContexts.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleContext(opt.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  selected
                    ? 'bg-[#EA580C] text-white shadow-xs'
                    : 'bg-[#F3EFFB] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] hover:bg-[#E7DFF7] dark:hover:bg-[#312054]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.pulse.chips[opt.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Actionable Calm-Coach / Pune Pulse Tip */}
      <div className="mt-4 rounded-2xl bg-[#FFF7ED] dark:bg-[#2B1810] border border-[#FED7AA] dark:border-[#EA580C]/35 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <Sparkles className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium text-[#7C2D12] dark:text-[#FFEDD5]">
            {activeTipText}
          </p>
        </div>
        {activeShiftMinutes !== 0 && (
          <RippleButton
            type="button"
            onClick={() => onShiftArrivalTime(activeShiftMinutes)}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Clock3 className="w-4 h-4" />
            <span>
              {forecast.pulseTip ? t.pulse.shiftPulseBtn : t.crowd.applyShift}{' '}
              {activeShiftMinutes > 0 ? `+${activeShiftMinutes}m` : `${activeShiftMinutes}m`}
            </span>
          </RippleButton>
        )}
      </div>

      {/* Per-Station Crowd Breakdown */}
      <div className="mt-4 divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
        {forecast.stationEstimates.map((item) => {
          const styles = getLevelStyles(item.level);
          return (
            <div key={item.station.id} className="py-3 first:pt-1 last:pb-1">
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-sm font-semibold text-[#1A1228] dark:text-white truncate">
                    {getStationDisplayName(item.station, language)}
                  </span>
                  <span className="text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0] shrink-0">
                    {item.arrivalWindow}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 shrink-0">
                  <span className={`text-xs font-bold ${styles.text}`}>
                    {t.crowd.levels[item.level]}
                  </span>
                  <span className="text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0]">
                    {item.score}%
                  </span>
                </div>
              </div>
              <div
                className="w-full h-2 rounded-full bg-[#EFEBF7] dark:bg-[#261942] overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className={`h-full rounded-full transition-transform duration-300 ease-out origin-left ${styles.bar}`}
                  style={{ transform: `scaleX(${item.score / 100})` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Daily Crowd Curve */}
      <div className="mt-4 pt-4 border-t border-[#EAE5F3] dark:border-purple-300/15">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-[#4C1D95] dark:text-[#DDD6FE]">
            {t.crowd.hourlyLabel}
          </span>
          <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
            {t.crowd.peakStation}: {getStationDisplayName(forecast.peakStation, language)}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-2 items-end h-20">
          {forecast.hourlyProfile.map((slot) => {
            const barColor = getLevelStyles(slot.level).bar;
            return (
              <div
                key={slot.hour}
                className="flex flex-col items-center gap-1.5 h-full justify-end"
              >
                <div className="w-full flex-1 flex items-end justify-center">
                  <div
                    className={`w-full max-w-[28px] rounded-t-lg ${barColor} opacity-90 transition-transform duration-300 origin-bottom`}
                    style={{ height: `${Math.max(16, slot.score)}%` }}
                    title={`${slot.label}: ${t.crowd.levels[slot.level]} (${slot.score}% est.)`}
                  />
                </div>
                <span className="text-[11px] tabular-nums text-[#645A73] dark:text-[#B9AED0]">
                  {slot.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
