import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Link2,
  Moon,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react';
import type {
  Language,
  LastMileMode,
  LastMileSafetyScore,
  MetroRoutePlan,
  SafetyTier,
} from '../types/metro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import {
  AutoRickshawIcon,
  BikeCommuteIcon,
  BusTransitIcon,
  WalkCommuteIcon,
} from './TransportIcons';
import { RippleButton } from './RippleButton';

interface SafeTripCardProps {
  enabled: boolean;
  onToggle: (next: boolean) => void;
  route: MetroRoutePlan;
  safetyScores: LastMileSafetyScore[];
  activeLastMile: LastMileMode;
  language: Language;
  t: TranslationBundle;
  highlighted?: boolean;
  onSelectPoolMode: () => void;
  onSelectLastMile: (mode: LastMileMode) => void;
  onNotify?: (type: 'success' | 'error' | 'info', title: string, subtitle?: string) => void;
}

function generateMockTrackingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'PM-';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function getTierStyles(tier: SafetyTier): string {
  if (tier === 'Very High') return 'text-[#15803D] dark:text-[#4ADE80]';
  if (tier === 'High') return 'text-[#5B21B6] dark:text-[#C4B5FD]';
  if (tier === 'Moderate') return 'text-[#EA580C]';
  return 'text-[#DC2626] dark:text-[#F87171]';
}

export function SafeTripCard({
  enabled,
  onToggle,
  route,
  safetyScores,
  activeLastMile,
  language,
  t,
  highlighted = false,
  onSelectPoolMode,
  onSelectLastMile,
  onNotify,
}: SafeTripCardProps) {
  const [trustedContact, setTrustedContact] = useState('Aai · +91 98220 41209');
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [sosTimestamp, setSosTimestamp] = useState<string>('');
  const [sosCode, setSosCode] = useState<string>('');

  const ext = EXTENDED_COPY[language];
  const isNightMode = safetyScores[0]?.isNightMode ?? false;
  const trackingUrl = trackingCode ? `https://metromate.pune/track/${trackingCode}` : null;

  const handleShareLiveTrip = () => {
    const code = generateMockTrackingCode();
    setTrackingCode(code);
    setCopied(false);
    onNotify?.('success', t.safety.trackingActive, `Code: ${code}`);
  };

  const handleCopyLink = async () => {
    if (!trackingUrl) return;
    try {
      await navigator.clipboard.writeText(trackingUrl);
    } catch {
      // Fallback if clipboard API is restricted
    }
    setCopied(true);
    onNotify?.('success', t.safety.copied, trackingUrl);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleTriggerSos = () => {
    const code = trackingCode ?? generateMockTrackingCode();
    if (!trackingCode) setTrackingCode(code);
    setSosCode(code);
    setSosTimestamp(
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    );
    setSosModalOpen(true);
  };

  const getModeLabel = (mode: LastMileMode) => {
    if (mode === 'pool') return t.route.sharedPool;
    if (mode === 'bus') return t.route.bus;
    if (mode === 'bike') return ext.bikeLabel;
    if (mode === 'auto') return t.route.auto;
    return t.route.walk;
  };

  const getModeIcon = (mode: LastMileMode) => {
    if (mode === 'pool') return <Users className="w-4 h-4" />;
    if (mode === 'bus') return <BusTransitIcon className="w-4 h-4" />;
    if (mode === 'bike') return <BikeCommuteIcon className="w-4 h-4" />;
    if (mode === 'auto') return <AutoRickshawIcon className="w-4 h-4" />;
    return <WalkCommuteIcon className="w-4 h-4" />;
  };

  return (
    <>
      <section
        id="safety-section"
        className={`mm-glass p-5 ${highlighted ? 'mm-demo-highlight' : ''}`}
      >
        {/* Header + Animated Shield + Safe Trip Switch Toggle */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  enabled
                    ? 'bg-[#EA580C] text-white shadow-[0_0_16px_rgba(234,88,12,0.45)] mm-shield-active'
                    : 'bg-[#EFEBF7] dark:bg-[#241840] text-[#645A73] dark:text-[#B9AED0]'
                }`}
              >
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
                {t.safety.title}
              </h2>
            </div>
            <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-1.5">
              {enabled ? t.safety.subtitleOn : t.safety.subtitleOff}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={t.safety.toggleLabel}
            onClick={() => onToggle(!enabled)}
            className="min-h-[48px] flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <span className="text-xs font-semibold text-[#3B1278] dark:text-[#DDD6FE] whitespace-nowrap">
              {t.safety.toggleLabel}
            </span>
            <span
              className={`w-12 h-7 rounded-full p-0.5 transition-colors flex items-center ${
                enabled ? 'bg-[#EA580C]' : 'bg-[#D8D2E3] dark:bg-[#332354]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                  enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Expanded Safety Controls when Safe Trip is ON */}
        {enabled && (
          <div className="mt-4 pt-4 border-t border-[#EAE5F3] dark:border-purple-300/15 space-y-4 mm-screen-enter">
            <div>
              <label
                htmlFor="trusted-contact-input"
                className="block text-xs font-medium text-[#645A73] dark:text-[#B9AED0] mb-1.5"
              >
                {t.safety.trustedContactLabel}
              </label>
              <input
                id="trusted-contact-input"
                type="text"
                value={trustedContact}
                onChange={(e) => setTrustedContact(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2 rounded-xl bg-white/80 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm font-medium text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>

            {/* Share Live Trip + Softly Pulsing One-Tap SOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <RippleButton
                type="button"
                onClick={handleShareLiveTrip}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#3B1278] dark:bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Link2 className="w-4 h-4 shrink-0" />
                <span>{trackingUrl ? t.safety.regenerateLink : t.safety.shareLiveBtn}</span>
              </RippleButton>

              <RippleButton
                type="button"
                onClick={handleTriggerSos}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer mm-sos-pulse"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{t.safety.sosBtn}</span>
              </RippleButton>
            </div>

            {/* Generated Mock Tracking Link Box */}
            {trackingUrl && (
              <div className="rounded-2xl mm-glass-subtle px-3.5 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">
                    {t.safety.trackingActive}
                  </span>
                  <span className="block text-xs text-[#1A1228] dark:text-white truncate mt-0.5">
                    {trackingUrl}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 hover:border-[#EA580C] text-xs font-semibold text-[#3B1278] dark:text-[#DDD6FE] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
                      <span className="text-[#15803D] dark:text-[#4ADE80]">{t.safety.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.safety.copyLink}</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Safety Score Ranking */}
            <div className="pt-2 border-t border-[#EAE5F3] dark:border-purple-300/15">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-[#1A1228] dark:text-white">
                  {t.safety.scoresTitle}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#574E66] dark:text-[#C4B5FD]">
                  {isNightMode ? (
                    <Moon className="w-3.5 h-3.5 text-[#A855F7]" aria-hidden="true" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                  )}
                  <span>
                    {isNightMode ? t.safety.nightScoringLabel : t.safety.dayScoringLabel}
                  </span>
                </span>
              </div>

              <div className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
                {safetyScores.map((item, idx) => {
                  const tierClass = getTierStyles(item.tier);
                  const isActive = activeLastMile === item.mode;
                  return (
                    <button
                      key={item.mode}
                      type="button"
                      onClick={() => {
                        if (item.mode === 'pool') {
                          onSelectPoolMode();
                        } else {
                          onSelectLastMile(item.mode);
                        }
                      }}
                      className={`w-full min-h-[56px] py-3 px-2.5 -mx-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FFF7ED] dark:bg-[#2E1A11]'
                          : 'hover:bg-[#F5F2FB] dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span className="text-xs font-semibold tabular-nums text-[#645A73] dark:text-[#B9AED0] w-4 shrink-0">
                          #{idx + 1}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            item.mode === 'pool'
                              ? 'bg-[#FFEDD5] dark:bg-[#3A2215] text-[#C2410C] dark:text-[#FDBA74]'
                              : 'bg-[#EFEBF7] dark:bg-[#261942] text-[#3B1278] dark:text-[#DDD6FE]'
                          }`}
                        >
                          {getModeIcon(item.mode)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-[#1A1228] dark:text-white truncate">
                            {getModeLabel(item.mode)}
                          </span>
                          <span className="block text-xs text-[#645A73] dark:text-[#B9AED0] truncate">
                            {t.safety.notes[item.noteKey]}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="block text-sm font-bold tabular-nums text-[#1A1228] dark:text-white">
                          {item.score.toFixed(1)}/10
                        </span>
                        <span className={`block text-xs font-semibold ${tierClass}`}>
                          {t.safety.tiers[item.tier]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SOS Confirmation Screen Modal */}
      {sosModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0819]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-modal-title"
        >
          <div className="mm-glass mm-screen-enter max-w-md w-full p-6 border-[#FECACA] dark:border-[#991B1B]">
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] dark:bg-[#45141B] text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <button
                type="button"
                onClick={() => setSosModalOpen(false)}
                aria-label={t.safety.sosModal.closeBtn}
                className="min-h-[48px] min-w-[48px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-[#645A73] dark:text-[#B9AED0] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4">
              <span className="text-xs font-semibold text-[#DC2626] dark:text-[#F87171]">
                {t.safety.sosModal.badge} · {sosTimestamp}
              </span>
              <h3
                id="sos-modal-title"
                className="text-xl font-bold tracking-tight text-[#1A1228] dark:text-white mt-1"
              >
                {t.safety.sosModal.title}
              </h3>
              <p className="text-sm text-[#574E66] dark:text-[#CFC6E3] mt-1.5 leading-relaxed">
                {t.safety.sosModal.subtitle}
              </p>
            </div>

            <div className="mt-5 divide-y divide-[#EFEBF7] dark:divide-purple-300/15 border-y border-[#EFEBF7] dark:border-purple-300/15 text-sm">
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {t.safety.sosModal.contactNotified}
                </span>
                <span className="font-semibold text-[#1A1228] dark:text-white text-right">
                  {trustedContact}
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {t.safety.sosModal.routeShared}
                </span>
                <span className="font-semibold text-[#1A1228] dark:text-white text-right">
                  {getStationDisplayName(route.origin, language)} → {route.destination.name}
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {t.safety.sosModal.locationShared}
                </span>
                <span className="text-xs tabular-nums text-[#1A1228] dark:text-white text-right">
                  {getStationDisplayName(route.exitStation, language)} (
                  {route.exitStation.lat.toFixed(4)}°N, {route.exitStation.lng.toFixed(4)}°E)
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {t.safety.sosModal.trackingCode}
                </span>
                <span className="text-xs font-bold text-[#EA580C]">{sosCode}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <RippleButton
                type="button"
                onClick={() => setSosModalOpen(false)}
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
              >
                {t.safety.sosModal.safeCancelBtn}
              </RippleButton>
              <button
                type="button"
                onClick={() => setSosModalOpen(false)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] text-sm font-semibold cursor-pointer"
              >
                {t.safety.sosModal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
