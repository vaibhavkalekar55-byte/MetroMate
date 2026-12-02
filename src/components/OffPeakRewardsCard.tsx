import { Award, Check, Clock, Coffee, TicketPercent, Trophy, Users } from 'lucide-react';
import type { LeaderboardEntry, OffPeakEvaluation, RewardItem } from '../types/metro';
import type { TranslationBundle } from '../i18n/translations';
import { useCountUp } from '../hooks/useCountUp';
import { RippleButton } from './RippleButton';

interface OffPeakRewardsCardProps {
  evaluation: OffPeakEvaluation;
  pointsBalance: number;
  tripClaimed: boolean;
  hasJoinedPool: boolean;
  rewards: RewardItem[];
  redeemedRewardIds: string[];
  leaderboard: LeaderboardEntry[];
  t: TranslationBundle;
  highlighted?: boolean;
  onClaimTripPoints: () => void;
  onShiftToOffPeak: () => void;
  onRedeemReward: (reward: RewardItem) => void;
}

export function OffPeakRewardsCard({
  evaluation,
  pointsBalance,
  tripClaimed,
  hasJoinedPool,
  rewards,
  redeemedRewardIds,
  leaderboard,
  t,
  highlighted = false,
  onClaimTripPoints,
  onShiftToOffPeak,
  onRedeemReward,
}: OffPeakRewardsCardProps) {
  const animatedPoints = useCountUp(pointsBalance, 420);

  const nextReward =
    rewards.find((r) => !redeemedRewardIds.includes(r.id) && pointsBalance < r.costPoints) ??
    rewards.find((r) => !redeemedRewardIds.includes(r.id)) ??
    null;

  const targetPoints = nextReward ? nextReward.costPoints : rewards[rewards.length - 1].costPoints;
  const progressPct = Math.min(100, Math.round((pointsBalance / targetPoints) * 100));
  const pointsRemaining = nextReward ? Math.max(0, nextReward.costPoints - pointsBalance) : 0;

  const getRewardIcon = (id: RewardItem['id']) => {
    if (id === 'coffee') return <Coffee className="w-4 h-4" />;
    if (id === 'fare10') return <TicketPercent className="w-4 h-4" />;
    return <Users className="w-4 h-4" />;
  };

  return (
    <section
      id="rewards-section"
      className={`mm-glass p-5 ${highlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Header + Animated Count-Up Points Balance */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#EA580C] shrink-0" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
              {t.rewards.title}
            </h2>
          </div>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
            {t.rewards.subtitle}
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="block text-[11px] text-[#645A73] dark:text-[#B9AED0]">
            {t.rewards.balanceLabel}
          </span>
          <span className="block text-2xl font-bold tabular-nums text-[#EA580C]">
            {animatedPoints}{' '}
            <span className="text-xs font-semibold text-[#645A73] dark:text-[#B9AED0]">
              {t.rewards.pts}
            </span>
          </span>
        </div>
      </div>

      {/* Current Departure Off-Peak Status & Claim Banner */}
      <div className="mt-4 rounded-2xl mm-glass-subtle p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`font-bold ${
                  evaluation.isOffPeak
                    ? 'text-[#15803D] dark:text-[#4ADE80]'
                    : 'text-[#EA580C]'
                }`}
              >
                {evaluation.isOffPeak ? t.rewards.offPeakEligible : t.rewards.peakHoursNow}
              </span>
              <span aria-hidden="true" className="text-[#A39AB2]">·</span>
              <span className="font-semibold tabular-nums text-[#1A1228] dark:text-white">
                {evaluation.departFormatted}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
              <span>{t.rewards.offPeakWindowNote}</span>
              {evaluation.isOffPeak && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">
                    {t.rewards.offPeakEarned}
                  </span>
                </>
              )}
              {hasJoinedPool ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#EA580C]">
                    {t.rewards.poolBonusEarned}
                  </span>
                </>
              ) : (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{t.rewards.joinPoolBonusHint}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!evaluation.isOffPeak && (
              <RippleButton
                type="button"
                onClick={onShiftToOffPeak}
                className="min-h-[48px] px-3.5 py-2 rounded-xl bg-[#FFF7ED] dark:bg-[#2F1A11] hover:bg-[#FFEDD5] dark:hover:bg-[#3F2318] text-[#C2410C] dark:text-[#FDBA74] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                <span>{t.rewards.shiftOffPeakBtn}</span>
              </RippleButton>
            )}

            {evaluation.totalTripPoints > 0 && (
              <RippleButton
                type="button"
                disabled={tripClaimed}
                onClick={onClaimTripPoints}
                className={`min-h-[48px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                  tripClaimed
                    ? 'bg-[#DCFCE7] dark:bg-[#14532D]/60 text-[#15803D] dark:text-[#86EFAC] cursor-default'
                    : 'bg-[#EA580C] hover:bg-[#C2410C] text-white cursor-pointer'
                }`}
              >
                {tripClaimed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>
                      {t.rewards.claimedTripPts} (+{evaluation.totalTripPoints})
                    </span>
                  </>
                ) : (
                  <span>
                    {t.rewards.claimTripPtsBtn} (+{evaluation.totalTripPoints} {t.rewards.pts})
                  </span>
                )}
              </RippleButton>
            )}
          </div>
        </div>

        {/* Reward Progress Bar with Shimmer Fill */}
        <div className="pt-2.5 border-t border-[#EAE5F3] dark:border-purple-300/15">
          <div className="flex items-baseline justify-between gap-2 text-xs mb-1.5">
            <span className="font-semibold text-[#3B1278] dark:text-[#DDD6FE]">
              {nextReward
                ? `${t.rewards.nextRewardLabel}: ${t.rewards.items[nextReward.id].title}`
                : t.rewards.allUnlocked}
            </span>
            <span className="tabular-nums text-[#645A73] dark:text-[#B9AED0]">
              {pointsRemaining > 0
                ? `${pointsRemaining} ${t.rewards.ptsToGo}`
                : `${pointsBalance} / ${targetPoints} ${t.rewards.pts}`}
            </span>
          </div>
          <div
            className="w-full h-3 rounded-full bg-[#E6E0F2] dark:bg-[#2C1E4A] overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress toward next reward"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#EA580C] to-[#FB923C] transition-transform duration-300 ease-out origin-left mm-shimmer"
              style={{ transform: `scaleX(${Math.max(0.05, progressPct / 100)})` }}
            />
          </div>
        </div>
      </div>

      {/* 3 Mock Rewards List */}
      <div className="mt-4 pt-2">
        <h3 className="text-sm font-bold text-[#1A1228] dark:text-white mb-2">
          {t.rewards.rewardsListTitle}
        </h3>
        <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
          {rewards.map((reward) => {
            const copy = t.rewards.items[reward.id];
            const isRedeemed = redeemedRewardIds.includes(reward.id);
            const canRedeem = pointsBalance >= reward.costPoints && !isRedeemed;

            return (
              <div key={reward.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isRedeemed
                        ? 'bg-[#DCFCE7] dark:bg-[#14532D]/50 text-[#15803D] dark:text-[#86EFAC]'
                        : 'bg-[#FFF7ED] dark:bg-[#2F1A11] text-[#EA580C]'
                    }`}
                  >
                    {getRewardIcon(reward.id)}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-[#1A1228] dark:text-white truncate">
                      {copy.title}
                    </span>
                    <span className="block text-xs text-[#645A73] dark:text-[#B9AED0] truncate">
                      {isRedeemed ? `${t.rewards.redeemedLabel} · ${reward.code}` : copy.subtitle}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  {isRedeemed ? (
                    <span className="text-xs font-bold text-[#15803D] dark:text-[#4ADE80] whitespace-nowrap">
                      {reward.code}
                    </span>
                  ) : (
                    <RippleButton
                      type="button"
                      disabled={!canRedeem}
                      onClick={() => onRedeemReward(reward)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold tabular-nums whitespace-nowrap ${
                        canRedeem
                          ? 'bg-[#EA580C] hover:bg-[#C2410C] text-white cursor-pointer'
                          : 'bg-[#EFEBF7] dark:bg-[#241840] text-[#8E849E] cursor-not-allowed'
                      }`}
                    >
                      {canRedeem
                        ? `${t.rewards.redeemBtn} · ${reward.costPoints}`
                        : `${reward.costPoints} ${t.rewards.pts}`}
                    </RippleButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Off-Peak Commuter Leaderboard */}
      <div className="mt-4 pt-4 border-t border-[#EAE5F3] dark:border-purple-300/15">
        <div className="flex items-center gap-2 mb-2.5">
          <Trophy className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1A1228] dark:text-white">
            {t.rewards.leaderboardTitle}
          </h3>
        </div>

        <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
          {leaderboard.map((entry, idx) => (
            <div
              key={entry.id}
              className={`py-2.5 px-2.5 -mx-2.5 rounded-xl flex items-center justify-between gap-3 ${
                entry.isUser ? 'bg-[#FFF7ED] dark:bg-[#2E1A11]' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-5 text-xs font-bold tabular-nums shrink-0 ${
                    idx === 0 ? 'text-[#EA580C]' : 'text-[#645A73] dark:text-[#B9AED0]'
                  }`}
                >
                  #{idx + 1}
                </span>
                <span
                  className={`w-8 h-8 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                    entry.isUser
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-[#EFEBF7] dark:bg-[#261942] text-[#3B1278] dark:text-[#DDD6FE]'
                  }`}
                >
                  {entry.initials}
                </span>
                <span
                  className={`text-sm truncate ${
                    entry.isUser
                      ? 'font-bold text-[#C2410C] dark:text-[#FDBA74]'
                      : 'font-medium text-[#1A1228] dark:text-white'
                  }`}
                >
                  {entry.isUser ? t.rewards.youLabel : entry.name}
                </span>
              </div>

              <span className="text-xs font-semibold tabular-nums text-[#1A1228] dark:text-white shrink-0">
                {entry.points} {t.rewards.pts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
