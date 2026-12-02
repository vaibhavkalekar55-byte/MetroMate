import { useEffect, useState } from 'react';
import { Check, RefreshCw, Users } from 'lucide-react';
import type { Language, MetroStation, PoolCluster } from '../types/metro';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import { RippleButton } from './RippleButton';

interface LastMilePoolCardProps {
  exitStation: MetroStation;
  destinationName: string;
  poolActive: boolean;
  clusters: PoolCluster[];
  selectedClusterId: string | null;
  joinedClusterId: string | null;
  language: Language;
  t: TranslationBundle;
  highlighted?: boolean;
  onFindPool: () => void;
  onShuffleRiders: () => void;
  onSelectCluster: (clusterId: string) => void;
  onToggleJoinCluster: (clusterId: string) => void;
}

const CONFETTI_PARTICLES = [
  { tx: '-64px', ty: '-52px', rot: '-140deg', color: '#EA580C' },
  { tx: '-38px', ty: '-70px', rot: '110deg', color: '#A855F7' },
  { tx: '-14px', ty: '-58px', rot: '-85deg', color: '#22C55E' },
  { tx: '12px', ty: '-72px', rot: '145deg', color: '#F59E0B' },
  { tx: '42px', ty: '-60px', rot: '-120deg', color: '#F97316' },
  { tx: '68px', ty: '-44px', rot: '175deg', color: '#22D3EE' },
  { tx: '-50px', ty: '-26px', rot: '95deg', color: '#FDBA74' },
  { tx: '52px', ty: '-24px', rot: '-150deg', color: '#C4B5FD' },
  { tx: '0px', ty: '-80px', rot: '200deg', color: '#EA580C' },
  { tx: '-26px', ty: '-40px', rot: '-65deg', color: '#4ADE80' },
  { tx: '28px', ty: '-42px', rot: '75deg', color: '#FACC15' },
  { tx: '0px', ty: '-45px', rot: '-180deg', color: '#FFFFFF' },
];

export function LastMilePoolCard({
  exitStation,
  destinationName,
  poolActive,
  clusters,
  selectedClusterId,
  joinedClusterId,
  language,
  t,
  highlighted = false,
  onFindPool,
  onShuffleRiders,
  onSelectCluster,
  onToggleJoinCluster,
}: LastMilePoolCardProps) {
  const [confettiKey, setConfettiKey] = useState<number>(0);

  const activeCluster =
    clusters.find((c) => c.id === selectedClusterId) ?? clusters[0] ?? null;

  // Trigger confetti burst whenever a pool is newly joined
  useEffect(() => {
    if (joinedClusterId) {
      setConfettiKey((k) => k + 1);
    }
  }, [joinedClusterId]);

  return (
    <section
      id="pool-section"
      className={`mm-glass p-5 relative overflow-hidden ${highlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
            {t.pool.title}
          </h2>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5">
            {t.pool.subtitle}
          </p>
        </div>

        {poolActive && (
          <button
            type="button"
            onClick={onShuffleRiders}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] text-[#3B1278] dark:text-[#DDD6FE] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.pool.refreshRiders}</span>
          </button>
        )}
      </div>

      {/* Empty / Pre-activation State */}
      {!poolActive ? (
        <div className="mt-4 pt-4 border-t border-[#EAE5F3] dark:border-purple-300/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[#4A4158] dark:text-[#D5CAE8]">
            <span className="font-semibold text-[#1A1228] dark:text-white">
              {getStationDisplayName(exitStation, language)} → {destinationName}
            </span>
            <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
              {t.pool.simulatedNotice}
            </p>
          </div>
          <RippleButton
            type="button"
            onClick={onFindPool}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>{t.pool.findPoolCta}</span>
          </RippleButton>
        </div>
      ) : (
        <div className="mt-4 pt-4 border-t border-[#EAE5F3] dark:border-purple-300/15 space-y-4 mm-screen-enter">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#645A73] dark:text-[#B9AED0]">
            <span className="font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">
              {t.pool.ridersFound}
            </span>
            <span>{t.pool.simulatedNotice}</span>
          </div>

          {/* Cluster Group Tabs */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            role="tablist"
            aria-label="Simulated shared auto clusters"
          >
            {clusters.map((cluster) => {
              const isSelected = activeCluster?.id === cluster.id;
              const isJoined = joinedClusterId === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCluster(cluster.id)}
                  className={`min-h-[64px] p-3 rounded-2xl text-left transition-colors border cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFF7ED] dark:bg-[#2E1A11] border-[#EA580C]'
                      : 'bg-white/65 dark:bg-[#23173D]/70 border-[#E6E0F2] dark:border-purple-300/15 hover:border-[#EA580C]/45'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-xs font-bold text-[#1A1228] dark:text-white truncate">
                      {cluster.label}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[#EA580C] shrink-0">
                      ₹{cluster.splitFareInr}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1 text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                    <span className="tabular-nums">
                      {cluster.riders.length} {t.pool.ridersCount}
                    </span>
                    {isJoined ? (
                      <span className="font-semibold text-[#15803D] dark:text-[#4ADE80]">
                        {t.pool.joinedPool}
                      </span>
                    ) : cluster.isRecommended ? (
                      <span className="font-semibold text-[#EA580C]">
                        {t.pool.bestMatch}
                      </span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Cluster Details */}
          {activeCluster && (
            <div className="pt-1 space-y-4">
              {/* Split Fare Comparison Strip */}
              <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#EAE5F3] dark:border-purple-300/15">
                <div>
                  <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                    {t.pool.splitFare}
                  </span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xl font-bold tabular-nums text-[#EA580C]">
                      ₹{activeCluster.splitFareInr}
                    </span>
                    <span className="text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                      {t.pool.perPerson}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                    {t.pool.soloFare}
                  </span>
                  <span className="block text-base font-medium tabular-nums text-[#8E849E] line-through mt-1">
                    ₹{activeCluster.soloAutoFareInr}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
                    {t.pool.saveEach}
                  </span>
                  <span className="block text-lg font-bold tabular-nums text-[#15803D] dark:text-[#4ADE80] mt-0.5">
                    ₹{activeCluster.savingsPerPersonInr}
                  </span>
                </div>
              </div>

              {/* Staggered Rider Avatars Joining One by One */}
              <div
                key={`${activeCluster.id}-${activeCluster.riders[0]?.id ?? 'r'}`}
                className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10"
              >
                {activeCluster.riders.map((rider, idx) => (
                  <div
                    key={rider.id}
                    className="py-2.5 flex items-center justify-between gap-3 mm-avatar-join"
                    style={{ animationDelay: `${idx * 110}ms` }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#3B1278] dark:bg-[#5B21B6] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
                        {rider.initials}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-[#1A1228] dark:text-white truncate">
                          {rider.name}
                        </span>
                        <span className="block text-xs text-[#645A73] dark:text-[#B9AED0] truncate">
                          {rider.dropPoint} · {rider.distanceFromUserKm} {t.route.km}{' '}
                          {t.pool.awayFromDrop}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-medium tabular-nums text-[#574E66] dark:text-[#C4B5FD] shrink-0">
                      {rider.exitTime}
                    </span>
                  </div>
                ))}
              </div>

              {/* Join / Leave CTA + Pool Formed Confetti Burst */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {t.pool.departIn}{' '}
                  <strong className="tabular-nums text-[#1A1228] dark:text-white">
                    {activeCluster.waitMinutes} {t.route.min}
                  </strong>{' '}
                  · {getStationDisplayName(exitStation, language)} Gate 2
                </span>

                <div className="relative shrink-0">
                  {confettiKey > 0 && joinedClusterId === activeCluster.id && (
                    <div
                      key={confettiKey}
                      className="pointer-events-none absolute left-1/2 top-1/2 z-20"
                      aria-hidden="true"
                    >
                      {CONFETTI_PARTICLES.map((p, i) => (
                        <span
                          key={i}
                          className="mm-confetti-piece absolute w-2 h-2 rounded-xs"
                          style={
                            {
                              backgroundColor: p.color,
                              '--tx': p.tx,
                              '--ty': p.ty,
                              '--rot': p.rot,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                  )}

                  <RippleButton
                    type="button"
                    onClick={() => onToggleJoinCluster(activeCluster.id)}
                    className={`min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                      joinedClusterId === activeCluster.id
                        ? 'bg-[#3B1278] dark:bg-[#7C3AED] text-white'
                        : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                    }`}
                  >
                    {joinedClusterId === activeCluster.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.pool.leavePool}</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4" />
                        <span>
                          {t.pool.joinPool} (₹{activeCluster.splitFareInr})
                        </span>
                      </>
                    )}
                  </RippleButton>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
