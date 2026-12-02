import { IndianRupee, Leaf } from 'lucide-react';
import type { CommuteImpact } from '../types/metro';
import type { TranslationBundle } from '../i18n/translations';
import { useCountUp } from '../hooks/useCountUp';
import { AutoRickshawIcon } from './TransportIcons';

interface ImpactCardProps {
  impact: CommuteImpact;
  isPoolActive: boolean;
  t: TranslationBundle;
}

export function ImpactCard({ impact, isPoolActive, t }: ImpactCardProps) {
  const animatedSaved = useCountUp(impact.costSavedPerPersonInr, 380);
  const animatedMonthly = useCountUp(impact.monthlyCostSavedInr, 420);

  return (
    <section
      id="impact-section"
      className="rounded-[20px] bg-gradient-to-br from-[#240B4D] via-[#3B1278] to-[#4C1D95] text-white p-5 border border-purple-300/20 shadow-[0_14px_34px_-12px_rgba(59,18,120,0.45)]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/15">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white">
            {t.impact.title}
          </h2>
          <p className="text-xs text-[#DDD6FE] mt-0.5">{t.impact.subtitle}</p>
        </div>
        <span className="text-xs font-semibold tabular-nums text-[#FDBA74] whitespace-nowrap">
          ₹{impact.activeTripCostInr} {t.impact.vsSoloAuto} ₹{impact.soloComparisonCostInr}
        </span>
      </div>

      {/* 3 Quantitative Impact Columns */}
      <div className="grid grid-cols-3 gap-3 py-5 border-b border-white/15">
        <div>
          <div className="flex items-center gap-1.5 text-[#FDBA74] text-xs font-medium">
            <IndianRupee className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.impact.costSaved}</span>
          </div>
          <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1.5">
            ₹{animatedSaved}
          </span>
          <span className="block text-[11px] text-[#DDD6FE] mt-0.5">
            {t.impact.perPersonTrip}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[#FDBA74] text-xs font-medium">
            <AutoRickshawIcon className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.impact.autosRemoved}</span>
          </div>
          <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1.5">
            {impact.autosRemoved}
          </span>
          <span className="block text-[11px] text-[#DDD6FE] mt-0.5">
            {t.impact.offPuneRoads}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[#86EFAC] text-xs font-medium">
            <Leaf className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.impact.co2Saved}</span>
          </div>
          <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1.5">
            {impact.co2SavedKg}
            <span className="text-sm font-semibold ml-0.5">kg</span>
          </span>
          <span className="block text-[11px] text-[#DDD6FE] mt-0.5">
            {t.impact.perTrip}
          </span>
        </div>
      </div>

      {/* Monthly Commute Projection & Pool Note */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="text-[#EDE9FE]">
          <span>{t.impact.monthlyEstimate}: </span>
          <strong className="tabular-nums text-white">
            ₹{animatedMonthly.toLocaleString('en-IN')}
          </strong>
          <span aria-hidden="true"> · </span>
          <strong className="tabular-nums text-[#86EFAC]">
            {impact.monthlyCo2SavedKg} kg CO₂
          </strong>
        </div>
        <span className="text-[#FDBA74] font-medium">
          {isPoolActive ? t.impact.poolBoostActive : t.impact.joinPoolPrompt}
        </span>
      </div>
    </section>
  );
}
