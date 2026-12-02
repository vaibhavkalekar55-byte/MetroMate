import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  MapPin,
  Plus,
  ThumbsUp,
  Wrench,
  X,
} from 'lucide-react';
import type {
  GullyFixReport,
  GullyProblemType,
  HealthBadgeTier,
  Language,
  StationHealthSummary,
} from '../types/metro';
import { PUNE_METRO_STATIONS, STATION_BY_ID } from '../data/puneMetro';
import {
  GULLY_PROBLEM_TYPES,
  computeStationHealthSummaries,
  computeTopNetworkIssues,
} from '../data/landmarkAndGullyData';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName } from '../i18n/translations';
import { useCountUp } from '../hooks/useCountUp';
import { RippleButton } from './RippleButton';

interface GullyFixCardProps {
  reports: GullyFixReport[];
  activeStationId: string;
  language: Language;
  highlighted?: boolean;
  onAddReport: (stationId: string, problemType: GullyProblemType, note: string) => void;
  onUpvoteReport: (reportId: string) => void;
}

function getBadgeColors(tier: HealthBadgeTier): string {
  if (tier === 'green') {
    return 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#14532D]/55 dark:text-[#86EFAC]';
  }
  if (tier === 'yellow') {
    return 'bg-[#FEF3C7] text-[#B45309] dark:bg-[#78350F]/55 dark:text-[#FDE68A]';
  }
  return 'bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#7F1D1D]/55 dark:text-[#FCA5A5]';
}

function AnimatedHealthBadge({
  score,
  tier,
  statusText,
}: {
  score: number;
  tier: HealthBadgeTier;
  statusText: string;
}) {
  const animatedScore = useCountUp(score, 420);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold tabular-nums whitespace-nowrap shrink-0 mm-screen-enter ${getBadgeColors(
        tier
      )}`}
    >
      <span>{animatedScore}/100</span>
      <span className="font-semibold opacity-90">· {statusText}</span>
    </span>
  );
}

export function GullyFixCard({
  reports,
  activeStationId,
  language,
  highlighted = false,
  onAddReport,
  onUpvoteReport,
}: GullyFixCardProps) {
  const [viewMode, setViewMode] = useState<'reports' | 'insights'>('reports');
  const [stationFilter, setStationFilter] = useState<string>('all');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Modal form state
  const [formStationId, setFormStationId] = useState<string>(activeStationId);
  const [formProblem, setFormProblem] = useState<GullyProblemType>('broken_footpath');
  const [formNote, setFormNote] = useState<string>('');

  const copy = EXTENDED_COPY[language].gullyFix;

  const healthSummaries = useMemo<StationHealthSummary[]>(
    () => computeStationHealthSummaries(reports),
    [reports]
  );

  const rankedWorstToBest = useMemo(
    () => [...healthSummaries].sort((a, b) => a.score - b.score),
    [healthSummaries]
  );

  const topIssues = useMemo(() => computeTopNetworkIssues(reports), [reports]);

  const activeStationHealth = useMemo(
    () =>
      healthSummaries.find((s) => s.station.id === activeStationId) ??
      healthSummaries[0],
    [healthSummaries, activeStationId]
  );

  const filteredReports = useMemo(() => {
    const list =
      stationFilter === 'all'
        ? reports
        : reports.filter((r) => r.stationId === stationFilter);
    return list.slice(0, 7);
  }, [reports, stationFilter]);

  const getTierText = (tier: HealthBadgeTier) => {
    if (tier === 'green') return copy.statusGreen;
    if (tier === 'yellow') return copy.statusYellow;
    return copy.statusRed;
  };

  const handleOpenModal = () => {
    setFormStationId(activeStationId);
    setFormProblem('broken_footpath');
    setFormNote('');
    setReportModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddReport(formStationId, formProblem, formNote.trim());
    setReportModalOpen(false);
    setStationFilter(formStationId);
    setViewMode('reports');
  };

  return (
    <>
      <section
        id="gully-fix-section"
        className={`mm-glass p-5 ${highlighted ? 'mm-demo-highlight' : ''}`}
      >
        {/* Header + Report CTA */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-[#EA580C] shrink-0" aria-hidden="true" />
                <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
                  {copy.title}
                </h2>
              </div>
              <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                · {copy.simulatedTag} ({reports.length})
              </span>
            </div>
            <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
              {copy.subtitle}
            </p>
          </div>

          <RippleButton
            type="button"
            onClick={handleOpenModal}
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>{copy.reportBtn}</span>
          </RippleButton>
        </div>

        {/* Active Exit Station Health Score Banner */}
        {activeStationHealth && (
          <div className="mt-4 rounded-2xl mm-glass-subtle px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-[11px] font-medium text-[#645A73] dark:text-[#B9AED0]">
                {copy.healthScoreLabel} ·{' '}
                {getStationDisplayName(activeStationHealth.station, language)}
              </span>
              <span className="block text-sm font-bold text-[#1A1228] dark:text-white mt-0.5 tabular-nums">
                {activeStationHealth.openCount} {copy.openIssuesUnit}
                {activeStationHealth.topProblem && (
                  <span className="font-normal text-[#645A73] dark:text-[#B9AED0]">
                    {' '}
                    · {copy.problems[activeStationHealth.topProblem]}
                  </span>
                )}
              </span>
            </div>

            <AnimatedHealthBadge
              score={activeStationHealth.score}
              tier={activeStationHealth.tier}
              statusText={getTierText(activeStationHealth.tier)}
            />
          </div>
        )}

        {/* Segmented View Switcher: Reports vs Insights for Authorities */}
        <div
          className="mt-4 grid grid-cols-2 p-1 rounded-xl bg-[#EFEBF7] dark:bg-[#23173D]"
          role="tablist"
          aria-label="Gully Fix views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'reports'}
            onClick={() => setViewMode('reports')}
            className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'reports'
                ? 'bg-white dark:bg-[#3B1278] text-[#1A1228] dark:text-white shadow-xs'
                : 'text-[#645A73] dark:text-[#B9AED0] hover:text-[#1A1228] dark:hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{copy.reportsTab}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'insights'}
            onClick={() => setViewMode('insights')}
            className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'insights'
                ? 'bg-white dark:bg-[#3B1278] text-[#1A1228] dark:text-white shadow-xs'
                : 'text-[#645A73] dark:text-[#B9AED0] hover:text-[#1A1228] dark:hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span>{copy.insightsTab}</span>
          </button>
        </div>

        {/* TAB 1: Community Reports List */}
        {viewMode === 'reports' ? (
          <div className="mt-4 mm-screen-enter">
            {/* Compact Station Filter */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <label
                htmlFor="gully-station-filter"
                className="text-xs font-medium text-[#645A73] dark:text-[#B9AED0]"
              >
                {copy.stationLabel}
              </label>
              <select
                id="gully-station-filter"
                value={stationFilter}
                onChange={(e) => setStationFilter(e.target.value)}
                className="min-h-[44px] px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#23173D] border border-[#DDD5EC] dark:border-purple-300/20 text-xs font-semibold text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C] cursor-pointer"
              >
                <option value="all">
                  {copy.allStations} ({reports.length})
                </option>
                {PUNE_METRO_STATIONS.map((s) => {
                  const count = reports.filter((r) => r.stationId === s.id).length;
                  return (
                    <option key={s.id} value={s.id}>
                      {getStationDisplayName(s, language)} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
              {filteredReports.map((rep) => {
                const st = STATION_BY_ID[rep.stationId];
                return (
                  <div
                    key={rep.id}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                        <span className="font-bold text-[#1A1228] dark:text-white">
                          {st ? getStationDisplayName(st, language) : rep.stationId}
                        </span>
                        <span aria-hidden="true" className="text-[#A39AB2]">·</span>
                        <span className="font-semibold text-[#EA580C]">
                          {copy.problems[rep.problemType]}
                        </span>
                        <span aria-hidden="true" className="text-[#A39AB2]">·</span>
                        <span className="text-[#645A73] dark:text-[#B9AED0]">
                          {rep.reportedAt}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A4158] dark:text-[#D9D0EA] mt-1 leading-snug">
                        {rep.note || copy.problems[rep.problemType]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onUpvoteReport(rep.id)}
                      aria-label={`Confirm issue at ${st?.name ?? rep.stationId}`}
                      className="min-h-[44px] min-w-[54px] px-2.5 py-1.5 rounded-xl bg-[#F4F0FA] dark:bg-[#261942] hover:bg-[#FFF7ED] dark:hover:bg-[#3A2218] text-[#4C1D95] dark:text-[#DDD6FE] hover:text-[#EA580C] text-xs font-semibold tabular-nums inline-flex items-center justify-center gap-1 transition-colors shrink-0 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{rep.upvotes}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* TAB 2: Insights for Authorities */
          <div className="mt-4 space-y-4 mm-screen-enter">
            {/* Policy Note for Pune Metro & PMC */}
            <div className="rounded-2xl bg-[#FFF7ED] dark:bg-[#2B1810] border border-[#FED7AA] dark:border-[#EA580C]/35 px-4 py-3 flex items-start gap-2.5">
              <AlertTriangle
                className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm font-medium text-[#7C2D12] dark:text-[#FFEDD5] leading-snug">
                {copy.authoritiesNote}
              </p>
            </div>

            {/* Top 3 Network Issues */}
            <div>
              <h3 className="text-xs font-bold text-[#4C1D95] dark:text-[#DDD6FE] mb-2">
                {copy.topIssuesTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {topIssues.map((issue, i) => (
                  <div
                    key={issue.type}
                    className="rounded-xl mm-glass-subtle px-3.5 py-3"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[#EA580C] tabular-nums">
                        #{i + 1}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#1A1228] dark:text-white">
                        {issue.count} ({issue.sharePercent}%)
                      </span>
                    </div>
                    <span className="block text-xs sm:text-sm font-semibold text-[#1A1228] dark:text-white mt-1 truncate">
                      {copy.problems[issue.type]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Worst-to-Best Station Ranking with Animated Health Score Badges */}
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h3 className="text-xs font-bold text-[#4C1D95] dark:text-[#DDD6FE]">
                  {copy.stationRankingTitle}
                </h3>
                <span className="text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                  {copy.worstToBest}
                </span>
              </div>

              <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
                {rankedWorstToBest.map((item, idx) => (
                  <div
                    key={item.station.id}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-xs font-bold tabular-nums text-[#645A73] dark:text-[#B9AED0] shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-[#1A1228] dark:text-white truncate">
                          {getStationDisplayName(item.station, language)}
                        </span>
                        <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0] truncate">
                          {item.openCount} {copy.openIssuesUnit}
                          {item.topProblem ? ` · ${copy.problems[item.topProblem]}` : ''}
                        </span>
                      </div>
                    </div>

                    <AnimatedHealthBadge
                      score={item.score}
                      tier={item.tier}
                      statusText={getTierText(item.tier)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Report a Last-Mile Problem Modal / Bottom Sheet */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0819]/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gully-report-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReportModalOpen(false);
          }}
        >
          <div className="mm-glass mm-screen-enter w-full sm:max-w-lg rounded-t-3xl sm:rounded-[20px] p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EAE5F3] dark:border-purple-300/15">
              <div>
                <h3
                  id="gully-report-title"
                  className="text-lg font-bold text-[#1A1228] dark:text-white"
                >
                  {copy.modalTitle}
                </h3>
                <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5">
                  {copy.modalSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                aria-label={copy.cancelBtn}
                className="min-h-[48px] min-w-[48px] -mr-2 -mt-2 rounded-xl flex items-center justify-center text-[#645A73] dark:text-[#B9AED0] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {/* Station Picker */}
              <div>
                <label
                  htmlFor="gully-station-input"
                  className="block text-xs font-semibold text-[#4C1D95] dark:text-[#DDD6FE] mb-1.5"
                >
                  {copy.stationLabel}
                </label>
                <select
                  id="gully-station-input"
                  value={formStationId}
                  onChange={(e) => setFormStationId(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm font-medium text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C]"
                >
                  {PUNE_METRO_STATIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {getStationDisplayName(s, language)} ({s.lines.join('/')})
                    </option>
                  ))}
                </select>
              </div>

              {/* 5 Problem Types */}
              <div>
                <span className="block text-xs font-semibold text-[#4C1D95] dark:text-[#DDD6FE] mb-2">
                  {copy.problemTypeLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {GULLY_PROBLEM_TYPES.map((type) => {
                    const selected = formProblem === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormProblem(type)}
                        className={`min-h-[48px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-left flex items-center justify-between gap-2 border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#EA580C] border-[#EA580C] text-white'
                            : 'bg-white/75 dark:bg-[#241840] border-[#DDD5EC] dark:border-purple-300/15 text-[#1A1228] dark:text-[#EAE4F7] hover:border-[#EA580C]/60'
                        }`}
                      >
                        <span>{copy.problems[type]}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Note */}
              <div>
                <label
                  htmlFor="gully-note-input"
                  className="block text-xs font-semibold text-[#4C1D95] dark:text-[#DDD6FE] mb-1.5"
                >
                  {copy.noteLabel}
                </label>
                <textarea
                  id="gully-note-input"
                  rows={3}
                  maxLength={180}
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  placeholder={copy.notePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm text-[#1A1228] dark:text-white placeholder:text-[#8E849E] focus:outline-none focus:border-[#EA580C]"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] text-[#4C1D95] dark:text-[#DDD6FE] text-sm font-semibold cursor-pointer"
                >
                  {copy.cancelBtn}
                </button>
                <RippleButton
                  type="submit"
                  className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
                >
                  {copy.submitBtn}
                </RippleButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
