import { useEffect, useState } from 'react';
import { Compass, RefreshCw, Square, Volume2 } from 'lucide-react';
import type {
  LandmarkGuidePayload,
  Language,
  MetroStation,
  StationExitGate,
} from '../types/metro';
import {
  buildOfflineLandmarkGuide,
  buildStandardMapSteps,
} from '../data/landmarkAndGullyData';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName } from '../i18n/translations';
import { RippleButton } from './RippleButton';
import { TrainProgressLoader } from './FeedbackUI';

interface LandmarkNavigatorPanelProps {
  exitStation: MetroStation;
  destinationName: string;
  appLanguage: Language;
  highlighted?: boolean;
  onNotify?: (type: 'success' | 'error' | 'info', title: string, subtitle?: string) => void;
}

const EXIT_GATES: StationExitGate[] = ['Exit 1', 'Exit 2', 'Exit 3'];

export function LandmarkNavigatorPanel({
  exitStation,
  destinationName,
  appLanguage,
  highlighted = false,
  onNotify,
}: LandmarkNavigatorPanelProps) {
  const [selectedExit, setSelectedExit] = useState<StationExitGate>('Exit 2');
  const [localLang, setLocalLang] = useState<Language>(appLanguage);
  const [guide, setGuide] = useState<LandmarkGuidePayload>(() =>
    buildOfflineLandmarkGuide(exitStation.id, 'Exit 2', destinationName, appLanguage)
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const copy = EXTENDED_COPY[localLang].landmarks;

  // Keep synced when global app language changes
  useEffect(() => {
    setLocalLang(appLanguage);
  }, [appLanguage]);

  // Immediately provide offline-ready local landmark guide whenever route, exit, or language changes
  useEffect(() => {
    const offline = buildOfflineLandmarkGuide(
      exitStation.id,
      selectedExit,
      destinationName,
      localLang
    );
    setGuide(offline);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [exitStation.id, selectedExit, destinationName, localLang]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleConvertWithGemini = async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      onNotify?.(
        'info',
        'Offline demo mode active',
        'Using pre-written Pune local landmark directions.'
      );
      return;
    }

    setIsLoading(true);
    try {
      const standardSteps = buildStandardMapSteps(
        exitStation.id,
        selectedExit,
        destinationName
      );
      const res = await fetch('/api/landmark-directions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stationId: exitStation.id,
          exitGate: selectedExit,
          destinationName,
          language: localLang,
          standardSteps,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.summaryParagraph) {
        onNotify?.(
          'info',
          'Showing offline Pune landmarks',
          data?.error || 'Gemini landmark conversion unavailable right now.'
        );
        return;
      }
      setGuide(data as LandmarkGuidePayload);
      onNotify?.(
        'success',
        'Local landmarks updated',
        `${getStationDisplayName(exitStation, localLang)} ${selectedExit} → ${destinationName}`
      );
    } catch {
      onNotify?.(
        'info',
        'Offline landmark guide ready',
        'Could not reach server — keeping local Pune landmark steps.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onNotify?.('error', copy.ttsUnsupported);
      return;
    }

    const synth = window.speechSynthesis;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    synth.cancel();
    const voices = synth.getVoices();
    const targetPrefix = localLang === 'mr' ? 'mr' : localLang === 'hi' ? 'hi' : 'en-in';
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix)) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    const utterance = new SpeechSynthesisUtterance(guide.summaryParagraph);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
      utterance.lang = matchedVoice.lang;
    } else {
      utterance.lang = localLang === 'mr' ? 'mr-IN' : localLang === 'hi' ? 'hi-IN' : 'en-IN';
    }
    utterance.rate = 0.94;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    synth.speak(utterance);
  };

  return (
    <div
      id="landmark-navigator-panel"
      className={`mt-5 pt-5 border-t border-[#E6E0F2] dark:border-purple-300/15 transition-all ${
        highlighted ? 'mm-demo-highlight p-3 -mx-3' : ''
      }`}
    >
      {/* Header + Local EN / हिंदी / मराठी Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold text-[#1A1228] dark:text-white">
              {copy.title}
            </h3>
          </div>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5">
            {copy.subtitle}
          </p>
        </div>

        {/* Dedicated English / हिंदी / मराठी Toggle */}
        <div
          className="inline-flex items-center p-1 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] shrink-0"
          role="group"
          aria-label="Landmark Navigator language"
        >
          {(
            [
              { code: 'en', label: 'English' },
              { code: 'hi', label: 'हिंदी' },
              { code: 'mr', label: 'मराठी' },
            ] as const
          ).map((item) => {
            const active = localLang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocalLang(item.code)}
                className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#4C1D95] dark:text-[#DDD6FE] hover:bg-white/60 dark:hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Station Exit Picker (Exit 1 / Exit 2 / Exit 3) */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#645A73] dark:text-[#B9AED0]">
          {copy.exitLabel} · {getStationDisplayName(exitStation, localLang)}
        </span>
        <div className="inline-flex items-center gap-1.5" role="group" aria-label={copy.exitLabel}>
          {EXIT_GATES.map((gate) => {
            const active = selectedExit === gate;
            return (
              <button
                key={gate}
                type="button"
                onClick={() => setSelectedExit(gate)}
                className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#3B1278] dark:bg-[#7C3AED] text-white'
                    : 'bg-[#F3EFFB] dark:bg-[#241840] text-[#4C1D95] dark:text-[#DDD6FE] hover:bg-[#E7DFF7] dark:hover:bg-[#312054]'
                }`}
              >
                {gate}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading Skeleton + Train Progress OR Local Landmark Steps */}
      <div className="mt-3.5">
        {isLoading ? (
          <TrainProgressLoader label={copy.loadingLabel} />
        ) : (
          <div className="space-y-3 mm-screen-enter">
            {/* Conversational Local Narrative Box */}
            <div className="rounded-2xl bg-[#FFF7ED] dark:bg-[#2A1812] border border-[#FED7AA] dark:border-[#EA580C]/35 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#9A3412] dark:text-[#FDBA74] mb-1.5">
                <span>
                  {guide.source === 'gemini' ? copy.geminiBadge : copy.offlineBadge}
                </span>
                <span className="tabular-nums font-semibold">
                  {guide.walkMinutes} {copy.walkTimeUnit}
                </span>
              </div>
              <p className="text-sm font-medium text-[#1A1228] dark:text-[#FFF7ED] leading-relaxed">
                “{guide.summaryParagraph}”
              </p>
            </div>

            {/* Step-by-step Landmark Anchors */}
            <ol className="divide-y divide-[#EFEBF7] dark:divide-purple-300/10">
              {guide.steps.map((step, idx) => (
                <li key={`${step.landmark}-${idx}`} className="py-2.5 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#3B1278] dark:bg-[#5B21B6] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-[#1A1228] dark:text-white">
                        {step.landmark}
                      </span>
                      <span className="text-[11px] tabular-nums text-[#645A73] dark:text-[#B9AED0] whitespace-nowrap">
                        {step.distanceNote}
                      </span>
                    </div>
                    <p className="text-xs text-[#574E66] dark:text-[#CFC6E3] mt-0.5 leading-relaxed">
                      {step.instruction}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Action Row: Read Aloud + Convert with Gemini */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <RippleButton
                type="button"
                onClick={handleToggleReadAloud}
                className={`min-h-[48px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                  isSpeaking
                    ? 'bg-[#3B1278] text-white'
                    : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>{copy.stopReading}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>{copy.readAloud}</span>
                  </>
                )}
              </RippleButton>

              <RippleButton
                type="button"
                onClick={handleConvertWithGemini}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#F3EFFB] dark:bg-[#261942] hover:bg-[#E7DFF7] dark:hover:bg-[#332257] text-[#3B1278] dark:text-[#E9D5FF] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{copy.convertGemini}</span>
              </RippleButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
