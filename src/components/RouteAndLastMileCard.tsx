import { BookmarkCheck, BookmarkPlus, Repeat2, Users } from 'lucide-react';
import type {
  Language,
  LastMileMode,
  LastMileOption,
  LastMileSafetyScore,
  MetroRoutePlan,
  PoolCluster,
} from '../types/metro';
import { formatMinutesToTime, formatTimeDisplay, parseTimeToMinutes } from '../data/puneMetro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import { MetroLineDiagram } from './MetroLineDiagram';
import { LandmarkNavigatorPanel } from './LandmarkNavigatorPanel';
import {
  AutoRickshawIcon,
  BikeCommuteIcon,
  BusTransitIcon,
  WalkCommuteIcon,
} from './TransportIcons';
import { RippleButton } from './RippleButton';

interface RouteAndLastMileCardProps {
  route: MetroRoutePlan;
  lastMileOptions: LastMileOption[];
  activeLastMile: LastMileMode;
  onSelectLastMile: (mode: LastMileMode) => void;
  joinedCluster: PoolCluster | null;
  arrivalTime: string;
  language: Language;
  t: TranslationBundle;
  safeTripEnabled: boolean;
  safetyScores: LastMileSafetyScore[];
  onSaveTrip: () => void;
  tripJustSaved: boolean;
  routeHighlighted?: boolean;
  landmarkHighlighted?: boolean;
  onNotify?: (type: 'success' | 'error' | 'info', title: string, subtitle?: string) => void;
}

export function RouteAndLastMileCard({
  route,
  lastMileOptions,
  activeLastMile,
  onSelectLastMile,
  joinedCluster,
  arrivalTime,
  language,
  t,
  safeTripEnabled,
  safetyScores,
  onSaveTrip,
  tripJustSaved,
  routeHighlighted = false,
  landmarkHighlighted = false,
  onNotify,
}: RouteAndLastMileCardProps) {
  const ext = EXTENDED_COPY[language];
  const safetyByMode = Object.fromEntries(safetyScores.map((s) => [s.mode, s])) as Record<
    LastMileMode,
    LastMileSafetyScore | undefined
  >;
  const autoOpt = lastMileOptions.find((o) => o.mode === 'auto')!;
  const selectedOpt = lastMileOptions.find((o) => o.mode === activeLastMile);

  const activeLastMileMin =
    activeLastMile === 'pool' && joinedCluster
      ? autoOpt.durationMin + joinedCluster.waitMinutes
      : selectedOpt?.durationMin ?? autoOpt.durationMin;

  const activeLastMileCost =
    activeLastMile === 'pool' && joinedCluster
      ? joinedCluster.splitFareInr
      : selectedOpt?.costInr ?? autoOpt.costInr;

  const totalTimeMin = route.metroTimeMin + activeLastMileMin;
  const totalFareInr = route.metroFareInr + activeLastMileCost;
  const arrivalMin = parseTimeToMinutes(arrivalTime);
  const departTimeStr = formatTimeDisplay(formatMinutesToTime(arrivalMin - totalTimeMin));
  const arriveTimeStr = formatTimeDisplay(arrivalTime);

  const getModeIcon = (mode: LastMileMode) => {
    if (mode === 'walk') return <WalkCommuteIcon className="w-5 h-5" />;
    if (mode === 'bike') return <BikeCommuteIcon className="w-5 h-5" />;
    if (mode === 'bus') return <BusTransitIcon className="w-5 h-5" />;
    if (mode === 'pool') return <Users className="w-4 h-4" />;
    return <AutoRickshawIcon className="w-5 h-5" />;
  };

  const getModeLabel = (mode: Exclude<LastMileMode, 'pool'>) => {
    if (mode === 'walk') return t.route.walk;
    if (mode === 'bike') return ext.bikeLabel;
    if (mode === 'bus') return t.route.bus;
    return t.route.auto;
  };

  return (
    <section
      id="route-section"
      className={`mm-glass p-5 ${routeHighlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Header + Save Trip Action */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
              {t.route.title}
            </h2>
            <span className="text-xs font-semibold tabular-nums text-[#5B21B6] dark:text-[#C4B5FD] whitespace-nowrap">
              {(route.metroDistanceKm + autoOpt.distanceKm).toFixed(1)} {t.route.km}
            </span>
          </div>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5 truncate">
            {getStationDisplayName(route.origin, language)} → {route.destination.name}
          </p>
        </div>

        <RippleButton
          type="button"
          onClick={onSaveTrip}
          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            tripJustSaved
              ? 'bg-[#DCFCE7] dark:bg-[#14532D]/60 text-[#15803D] dark:text-[#86EFAC]'
              : 'bg-[#FFF7ED] dark:bg-[#2E1A12] hover:bg-[#FFEDD5] dark:hover:bg-[#3F2318] text-[#C2410C] dark:text-[#FDBA74]'
          }`}
        >
          {tripJustSaved ? (
            <>
              <BookmarkCheck className="w-4 h-4" />
              <span>{t.account.tripSaved}</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-4 h-4" />
              <span>{t.account.saveTripShort}</span>
            </>
          )}
        </RippleButton>
      </div>

      {/* Tabular KPI Strip */}
      <div className="grid grid-cols-4 gap-2 py-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div>
          <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
            {t.route.departBy}
          </span>
          <span className="block text-sm sm:text-base font-bold tabular-nums text-[#1A1228] dark:text-white mt-0.5">
            {departTimeStr}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
            {t.route.arriveBy}
          </span>
          <span className="block text-sm sm:text-base font-bold tabular-nums text-[#1A1228] dark:text-white mt-0.5">
            {arriveTimeStr}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
            {t.route.totalTime}
          </span>
          <span className="block text-sm sm:text-base font-bold tabular-nums text-[#5B21B6] dark:text-[#C4B5FD] mt-0.5">
            {totalTimeMin} {t.route.min}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
            {t.route.totalFare}
          </span>
          <span className="block text-sm sm:text-base font-bold tabular-nums text-[#EA580C] mt-0.5">
            ₹{totalFareInr}
          </span>
        </div>
      </div>

      {/* Glowing Metro Line Diagram + Animated Moving Train */}
      <div className="py-4 border-b border-[#EAE5F3] dark:border-purple-300/15 space-y-3">
        <MetroLineDiagram route={route} language={language} />

        {route.interchangeStation && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#EA580C] px-1">
            <Repeat2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {t.route.interchangeAt}{' '}
              <strong>{getStationDisplayName(route.interchangeStation, language)}</strong>{' '}
              (4 {t.route.min}) · Metro ₹{route.metroFareInr}
            </span>
          </div>
        )}
      </div>

      {/* Last-Mile Selectable Options (Walk, Bike, Auto, PMPML Bus, Shared Pool) */}
      <div className="pt-4">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-[#1A1228] dark:text-white">
            {t.route.lastMileTitle} {getStationDisplayName(route.exitStation, language)}
          </h3>
          <span className="text-xs font-semibold tabular-nums text-[#645A73] dark:text-[#B9AED0]">
            {autoOpt.distanceKm} {t.route.km}
          </span>
        </div>

        <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
          {joinedCluster && (
            <button
              type="button"
              onClick={() => onSelectLastMile('pool')}
              className={`w-full min-h-[60px] py-3 px-3 -mx-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                activeLastMile === 'pool'
                  ? 'bg-[#FFF7ED] dark:bg-[#2F1A11]'
                  : 'hover:bg-[#F5F2FB] dark:hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    activeLastMile === 'pool'
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-[#FFEDD5] dark:bg-[#3A2215] text-[#C2410C] dark:text-[#FDBA74]'
                  }`}
                >
                  {getModeIcon('pool')}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#1A1228] dark:text-white truncate">
                      {t.route.sharedPool}
                    </span>
                    <span className="text-xs font-semibold text-[#EA580C] whitespace-nowrap">
                      {joinedCluster.totalPeopleWithUser}× split
                    </span>
                  </div>
                  <p className="text-xs text-[#645A73] dark:text-[#B9AED0] truncate">
                    {joinedCluster.label} · {t.pool.departIn} {joinedCluster.waitMinutes}{' '}
                    {t.route.min}
                    {safeTripEnabled && safetyByMode.pool && (
                      <span className="text-[#15803D] dark:text-[#4ADE80] font-semibold">
                        {' '}
                        · {t.safety.safetyLabel} {safetyByMode.pool.score.toFixed(1)}/10
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-sm font-bold tabular-nums text-[#EA580C]">
                  ₹{joinedCluster.splitFareInr}
                </span>
                <span className="block text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0]">
                  {autoOpt.durationMin + joinedCluster.waitMinutes} {t.route.min}
                </span>
              </div>
            </button>
          )}

          {lastMileOptions.map((opt) => {
            const isSelected = activeLastMile === opt.mode;
            const safetyItem = safetyByMode[opt.mode];
            return (
              <button
                key={opt.mode}
                type="button"
                onClick={() => onSelectLastMile(opt.mode)}
                className={`w-full min-h-[60px] py-3 px-3 -mx-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFF7ED] dark:bg-[#2F1A11]'
                    : 'hover:bg-[#F5F2FB] dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-[#F3EFFB] dark:bg-[#261942] text-[#4C1D95] dark:text-[#DDD6FE]'
                    }`}
                  >
                    {getModeIcon(opt.mode)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-[#1A1228] dark:text-white">
                        {getModeLabel(opt.mode)}
                      </span>
                      {opt.recommended && !joinedCluster && (
                        <span className="text-xs font-semibold text-[#EA580C]">
                          · {t.route.recommended}
                        </span>
                      )}
                      {opt.longWalkWarning && (
                        <span className="text-xs text-[#D97706] dark:text-[#FBBF24]">
                          · {t.route.longWalkNote}
                        </span>
                      )}
                      {safeTripEnabled && safetyItem && (
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            safetyItem.score >= 8.5
                              ? 'text-[#15803D] dark:text-[#4ADE80]'
                              : safetyItem.score >= 7.5
                                ? 'text-[#5B21B6] dark:text-[#C4B5FD]'
                                : 'text-[#EA580C]'
                          }`}
                        >
                          · {t.safety.safetyLabel} {safetyItem.score.toFixed(1)}/10
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#645A73] dark:text-[#B9AED0] truncate">
                      {opt.routeHint}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="block text-sm font-bold tabular-nums text-[#1A1228] dark:text-white">
                    {opt.costInr === 0 ? t.route.free : `₹${opt.costInr}`}
                  </span>
                  <span className="block text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0]">
                    {opt.durationMin} {t.route.min}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Landmark Navigator embedded cleanly inside the trip flow */}
      <LandmarkNavigatorPanel
        exitStation={route.exitStation}
        destinationName={route.destination.name}
        appLanguage={language}
        highlighted={landmarkHighlighted}
        onNotify={onNotify}
      />
    </section>
  );
}
