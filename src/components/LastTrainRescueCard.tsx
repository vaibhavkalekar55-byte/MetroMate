import { AlertCircle, Clock, ShieldCheck, Users } from 'lucide-react';
import type { LastTrainRescuePlan } from '../types/metro';
import type { TranslationBundle } from '../i18n/translations';
import { BusTransitIcon } from './TransportIcons';
import { RippleButton } from './RippleButton';

interface LastTrainRescueCardProps {
  plan: LastTrainRescuePlan;
  hasJoinedPool: boolean;
  safeTripEnabled: boolean;
  t: TranslationBundle;
  onSelectBus: () => void;
  onJoinRescuePool: () => void;
  onEnableSafeTrip: () => void;
}

export function LastTrainRescueCard({
  plan,
  hasJoinedPool,
  safeTripEnabled,
  t,
  onSelectBus,
  onJoinRescuePool,
  onEnableSafeTrip,
}: LastTrainRescueCardProps) {
  if (!plan.isActive) return null;

  return (
    <section
      id="rescue-section"
      className="mm-glass bg-[#FFF7ED]/90 dark:bg-[#2B1711]/90 border-[#FDBA74] dark:border-[#EA580C]/40 p-5 mm-screen-enter"
    >
      {/* Header + Live Countdown */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#FED7AA] dark:border-[#EA580C]/25">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#EA580C] shrink-0" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-[#7C2D12] dark:text-[#FFEDD5]">
              {t.rescue.title}
            </h2>
            <span className="text-xs text-[#9A3412] dark:text-[#FDBA74]">
              · {t.rescue.simulatedTag}
            </span>
          </div>
          {plan.status === 'missed' && (
            <p className="text-xs text-[#9A3412] dark:text-[#FDBA74] mt-1">
              {t.rescue.missedSub}
            </p>
          )}
        </div>

        <div className="shrink-0 text-right">
          {plan.status === 'imminent' ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EA580C] text-white text-xs sm:text-sm font-bold tabular-nums">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.rescue.lastTrainIn} {plan.minutesToLastTrain} {t.rescue.minUnit}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#3B1278] text-white text-xs font-semibold">
              {t.rescue.missedHeadline}
            </span>
          )}
        </div>
      </div>

      {/* Rescue Options */}
      <div className="mt-3.5 divide-y divide-[#FED7AA] dark:divide-[#EA580C]/20">
        <button
          type="button"
          onClick={onSelectBus}
          className="w-full min-h-[56px] py-3 px-2.5 -mx-2.5 rounded-xl hover:bg-white/60 dark:hover:bg-white/5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-white dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] flex items-center justify-center shrink-0">
              <BusTransitIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <span className="block text-xs font-semibold text-[#9A3412] dark:text-[#FDBA74]">
                {t.rescue.lastBusLabel}
              </span>
              <span className="block text-sm font-bold text-[#1A1228] dark:text-white truncate">
                {plan.lastBusRoute}
              </span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="block text-sm font-bold tabular-nums text-[#3B1278] dark:text-[#DDD6FE]">
              {plan.lastBusTimeLabel}
            </span>
            <span className="block text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0]">
              ₹{plan.lastBusFareInr}
            </span>
          </div>
        </button>

        <div className="py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-[#1A1228] dark:text-white">
                  {t.rescue.poolOptionLabel}
                </span>
                <span className="text-sm font-bold tabular-nums text-[#EA580C]">
                  ₹{plan.poolSplitFareInr} {t.pool.perPerson}
                </span>
              </div>
              <span className="block text-xs text-[#645A73] dark:text-[#B9AED0]">
                {plan.poolRidersCount} {t.rescue.poolOptionSub}
              </span>
            </div>
          </div>

          <RippleButton
            type="button"
            onClick={onJoinRescuePool}
            className={`min-h-[48px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              hasJoinedPool
                ? 'bg-[#3B1278] text-white'
                : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
            }`}
          >
            {hasJoinedPool ? t.rescue.poolJoinedLabel : t.rescue.joinRescuePoolBtn}
          </RippleButton>
        </div>
      </div>

      {/* Safety Note Row */}
      <div className="mt-3 pt-3 border-t border-[#FED7AA] dark:border-[#EA580C]/25 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <ShieldCheck
            className="w-4 h-4 text-[#3B1278] dark:text-[#C4B5FD] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs text-[#7C2D12] dark:text-[#FFEDD5]">
            <strong className="font-semibold">{t.rescue.safetyNoteTitle}: </strong>
            <span>{t.rescue.safetyNoteBody}</span>
          </div>
        </div>

        <RippleButton
          type="button"
          onClick={onEnableSafeTrip}
          disabled={safeTripEnabled}
          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
            safeTripEnabled
              ? 'bg-white dark:bg-[#14532D]/60 text-[#15803D] dark:text-[#86EFAC] cursor-default'
              : 'bg-[#3B1278] hover:bg-[#4C1D95] text-white cursor-pointer'
          }`}
        >
          {safeTripEnabled ? t.rescue.safeTripOnLabel : t.rescue.enableSafeTripBtn}
        </RippleButton>
      </div>
    </section>
  );
}
