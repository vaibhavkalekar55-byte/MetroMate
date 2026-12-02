import { useEffect } from 'react';
import {
  Award,
  BookmarkCheck,
  BookmarkPlus,
  Clock,
  Leaf,
  LogOut,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import type { AuthUser, Language, LastMileMode, SavedTripRecord } from '../types/metro';
import { STATION_BY_ID } from '../data/puneMetro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import { RippleButton } from './RippleButton';

interface MyAccountModalProps {
  open: boolean;
  onClose: () => void;
  user: AuthUser;
  savedTrips: SavedTripRecord[];
  totalCo2SavedKg: number;
  lifetimePoints: number;
  currentPointsBalance: number;
  currentTripSummary: string;
  currentTripJustSaved: boolean;
  language: Language;
  t: TranslationBundle;
  onSaveCurrentTrip: () => void;
  onReplayTrip: (trip: SavedTripRecord) => void;
  onDeleteTrip: (tripId: string) => void;
  onSignOut: () => void;
}

export function MyAccountModal({
  open,
  onClose,
  user,
  savedTrips,
  totalCo2SavedKg,
  lifetimePoints,
  currentPointsBalance,
  currentTripSummary,
  currentTripJustSaved,
  language,
  t,
  onSaveCurrentTrip,
  onReplayTrip,
  onDeleteTrip,
  onSignOut,
}: MyAccountModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const ext = EXTENDED_COPY[language];
  const getModeLabel = (mode: LastMileMode) => {
    if (mode === 'pool') return t.route.sharedPool;
    if (mode === 'bus') return t.route.bus;
    if (mode === 'bike') return ext.bikeLabel;
    if (mode === 'walk') return t.route.walk;
    return t.route.auto;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D0819]/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-account-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mm-glass mm-screen-enter w-full sm:max-w-xl max-h-[90vh] rounded-t-3xl sm:rounded-[20px] flex flex-col overflow-hidden">
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <span className="w-10 h-1.5 rounded-full bg-[#DFD8EC] dark:bg-[#3B2A5E]" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 pt-4 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 rounded-2xl bg-[#3B1278] dark:bg-[#7C3AED] text-white font-bold text-base flex items-center justify-center shrink-0">
              {user.initials}
            </span>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <h2
                  id="my-account-title"
                  className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white truncate"
                >
                  {t.account.title}
                </h2>
                <span className="text-xs font-medium text-[#EA580C] whitespace-nowrap">
                  · {t.account.verifiedCommuter}
                </span>
              </div>
              <p className="text-xs text-[#645A73] dark:text-[#B9AED0] truncate mt-0.5">
                <strong className="text-[#1A1228] dark:text-white font-semibold">{user.name}</strong>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">
                  +91 {user.phone.slice(0, 5)} {user.phone.slice(5)}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.account.closeBtn}
            className="min-h-[48px] min-w-[48px] -mr-2 flex items-center justify-center rounded-xl text-[#645A73] dark:text-[#B9AED0] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {/* Lifetime Impact Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#240B4D] via-[#3B1278] to-[#5B21B6] text-white p-4 sm:p-5">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-[#86EFAC] text-xs font-medium">
                  <Leaf className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.account.totalCo2Label}</span>
                </div>
                <span className="block text-xl sm:text-2xl font-bold tabular-nums text-white mt-1.5">
                  {totalCo2SavedKg.toFixed(2)}
                  <span className="text-xs font-semibold ml-0.5">kg</span>
                </span>
                <span className="block text-[11px] text-[#DDD6FE] mt-0.5">
                  {t.account.lifetimeLabel}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[#FDBA74] text-xs font-medium">
                  <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.account.lifetimePointsLabel}</span>
                </div>
                <span className="block text-xl sm:text-2xl font-bold tabular-nums text-white mt-1.5">
                  {lifetimePoints}
                  <span className="text-xs font-semibold ml-1">{t.rewards.pts}</span>
                </span>
                <span className="block text-[11px] text-[#DDD6FE] mt-0.5 tabular-nums">
                  {currentPointsBalance} {t.account.availableNow}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[#DDD6FE] text-xs font-medium">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.account.savedTripsCount}</span>
                </div>
                <span className="block text-xl sm:text-2xl font-bold tabular-nums text-white mt-1.5">
                  {savedTrips.length}
                </span>
                <span className="block text-[11px] text-[#DDD6FE] mt-0.5">
                  {t.account.puneMetroRides}
                </span>
              </div>
            </div>
          </div>

          {/* Save Current Active Trip Strip */}
          <div className="rounded-2xl bg-[#FFF7ED] dark:bg-[#2B1810] border border-[#FED7AA] dark:border-[#EA580C]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-[#9A3412] dark:text-[#FDBA74]">
                {t.account.currentTripLabel}
              </span>
              <span className="block text-sm font-semibold text-[#1A1228] dark:text-white truncate mt-0.5">
                {currentTripSummary}
              </span>
            </div>
            <RippleButton
              type="button"
              onClick={onSaveCurrentTrip}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                currentTripJustSaved
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
              }`}
            >
              {currentTripJustSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  <span>{t.account.tripSaved}</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  <span>{t.account.saveCurrentTrip}</span>
                </>
              )}
            </RippleButton>
          </div>

          {/* Saved Trip History List */}
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <h3 className="text-sm font-bold text-[#1A1228] dark:text-white">
                {t.account.historyTitle}
              </h3>
              <span className="text-xs tabular-nums text-[#645A73] dark:text-[#B9AED0]">
                {savedTrips.length} {t.account.tripsUnit}
              </span>
            </div>

            {savedTrips.length === 0 ? (
              <div className="rounded-2xl mm-glass-subtle px-4 py-6 text-center text-xs text-[#645A73] dark:text-[#B9AED0]">
                {t.account.emptyHistory}
              </div>
            ) : (
              <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10 border-t border-[#EFEBF7] dark:border-purple-300/10">
                {savedTrips.map((trip) => {
                  const originStation = STATION_BY_ID[trip.originStationId];
                  const originLabel = originStation
                    ? getStationDisplayName(originStation, language)
                    : trip.originStationId;

                  return (
                    <div
                      key={trip.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-[#1A1228] dark:text-white truncate">
                            {originLabel} → {trip.destination.name}
                          </span>
                          <span className="text-xs font-bold tabular-nums text-[#EA580C]">
                            ₹{trip.totalFareInr}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#645A73] dark:text-[#B9AED0] mt-1">
                          <span>{trip.savedAtLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{getModeLabel(trip.lastMileMode)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums text-[#15803D] dark:text-[#4ADE80] font-medium">
                            {trip.co2SavedKg.toFixed(2)} kg CO₂
                          </span>
                          {trip.pointsEarned > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums text-[#5B21B6] dark:text-[#C4B5FD] font-medium">
                                +{trip.pointsEarned} {t.rewards.pts}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onReplayTrip(trip)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] text-[#3B1278] dark:text-[#DDD6FE] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{t.account.loadTripBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTrip(trip.id)}
                          aria-label={t.account.deleteTripAria}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#8E849E] hover:text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#3B151B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[#EAE5F3] dark:border-purple-300/15 bg-white/60 dark:bg-[#140D24]/80 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="min-h-[48px] px-3.5 py-2 rounded-xl text-xs font-semibold text-[#DC2626] dark:text-[#F87171] hover:bg-[#FEF2F2] dark:hover:bg-[#3B151B] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.auth.signOut}</span>
          </button>

          <RippleButton
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-5 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
          >
            {t.account.closeBtn}
          </RippleButton>
        </div>
      </div>
    </div>
  );
}
