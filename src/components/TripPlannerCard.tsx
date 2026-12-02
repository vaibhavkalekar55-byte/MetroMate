import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  LogOut,
  MapPin,
  Mic,
  MicOff,
  Moon,
  Navigation,
  Play,
  Sun,
  UserCircle2,
} from 'lucide-react';
import type { AuthUser, DayType, Language } from '../types/metro';
import { PUNE_METRO_STATIONS } from '../data/puneMetro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';
import { RippleButton } from './RippleButton';
import { TrainProgressLoader } from './FeedbackUI';

interface TripPlannerCardProps {
  user: AuthUser;
  onOpenAccount: () => void;
  onSignOut: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onStartPriyaStory: () => void;
  query: string;
  onQueryChange: (val: string) => void;
  originStationId: string;
  onOriginChange: (stationId: string) => void;
  arrivalTime: string;
  onArrivalTimeChange: (time: string) => void;
  onPreviewLastTrain: () => void;
  dayType: DayType;
  onDayTypeChange: (day: DayType) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationBundle;
  isParsing: boolean;
  aiSummary: string | null;
  parseError: string | null;
  highlighted?: boolean;
  onSubmitQuery: (overrideQuery?: string) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function TripPlannerCard({
  user,
  onOpenAccount,
  onSignOut,
  theme,
  onToggleTheme,
  onStartPriyaStory,
  query,
  onQueryChange,
  originStationId,
  onOriginChange,
  arrivalTime,
  onArrivalTimeChange,
  onPreviewLastTrain,
  dayType,
  onDayTypeChange,
  language,
  onLanguageChange,
  t,
  isParsing,
  aiSummary,
  parseError,
  highlighted = false,
  onSubmitQuery,
}: TripPlannerCardProps) {
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const ext = EXTENDED_COPY[language];

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const toggleVoiceInput = () => {
    setVoiceMessage(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) {
      setVoiceMessage(t.planner.voiceUnsupported);
      return;
    }

    const recognition = new SpeechCtor();
    recognition.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript?.trim();
      if (spoken) {
        onQueryChange(spoken);
        onSubmitQuery(spoken);
      }
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitQuery();
  };

  return (
    <section
      id="plan-section"
      className={`mm-glass p-5 ${highlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Signed-in Commuter + Theme Toggle + Priya's Story Utility Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#EAE5F3] dark:border-purple-300/15 text-xs">
        <button
          type="button"
          onClick={onOpenAccount}
          className="min-h-[44px] flex items-center gap-2 min-w-0 text-left hover:opacity-85 transition-opacity cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-[#3B1278] dark:bg-[#7C3AED] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
            {user.initials}
          </span>
          <span className="text-[#645A73] dark:text-[#B9AED0] truncate">
            <strong className="text-[#1A1228] dark:text-white font-semibold">{user.name}</strong>
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <RippleButton
            type="button"
            onClick={onStartPriyaStory}
            className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#FFF7ED] dark:bg-[#2F1A11] hover:bg-[#FFEDD5] dark:hover:bg-[#3F2318] text-[#C2410C] dark:text-[#FDBA74] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{ext.demo.playBtn}</span>
          </RippleButton>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={ext.theme.toggleAria}
            title={ext.theme.toggleAria}
            className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] text-[#3B1278] dark:text-[#FDBA74] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label={t.account.buttonLabel}
            className="min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#EFEBF7] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserCircle2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.account.buttonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            aria-label={t.auth.signOut}
            title={t.auth.signOut}
            className="min-h-[44px] min-w-[44px] rounded-xl text-[#645A73] dark:text-[#B9AED0] hover:text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#3B151B] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Top row: Title + Multilingual Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE5F3] dark:border-purple-300/15">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1228] dark:text-white [text-wrap:balance]">
            {t.planner.heading}
          </h1>
          <p className="text-sm text-[#645A73] dark:text-[#B9AED0] mt-1">
            {t.planner.subheading}
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 bg-[#EFEBF7] dark:bg-[#241840] rounded-xl shrink-0"
          role="group"
          aria-label="Language selector"
        >
          {(
            [
              { code: 'en', label: 'EN' },
              { code: 'hi', label: 'हिंदी' },
              { code: 'mr', label: 'मराठी' },
            ] as const
          ).map((item) => {
            const active = language === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => onLanguageChange(item.code)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#3B1278] dark:text-[#DDD6FE] hover:bg-white/70 dark:hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Search Form */}
      <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="destination-input"
            className="block text-xs font-semibold text-[#3B1278] dark:text-[#DDD6FE] mb-1.5"
          >
            {t.planner.destinationLabel}
          </label>
          <div className="flex items-stretch gap-2">
            <div className="relative flex-1 min-w-0">
              <MapPin
                className="w-4 h-4 text-[#EA580C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="destination-input"
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={t.planner.destinationPlaceholder}
                className="w-full min-h-[48px] pl-10 pr-12 py-2.5 rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm text-[#1A1228] dark:text-white placeholder:text-[#8E849E] focus:outline-none focus:border-[#EA580C] transition-colors"
              />
              <button
                type="button"
                onClick={toggleVoiceInput}
                aria-label={isListening ? t.planner.voiceListening : t.planner.voiceStart}
                title={isListening ? t.planner.voiceListening : t.planner.voiceStart}
                className={`absolute right-1 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  isListening
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#5B21B6] dark:text-[#C4B5FD] hover:bg-[#EDE8F8] dark:hover:bg-white/10'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>

            <RippleButton
              type="submit"
              disabled={isParsing || !query.trim()}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isParsing ? t.planner.parsing : t.planner.searchCta}</span>
              {!isParsing && <ArrowRight className="w-4 h-4" />}
            </RippleButton>
          </div>

          {isListening && (
            <p className="text-xs font-medium text-[#EA580C] mt-1.5">
              {t.planner.voiceListening}
            </p>
          )}
          {voiceMessage && (
            <p className="text-xs text-[#D97706] dark:text-[#FBBF24] mt-1.5">{voiceMessage}</p>
          )}
        </div>

        {/* Train-moving progress loader + skeleton shimmer during Gemini parsing */}
        {isParsing && <TrainProgressLoader label={t.planner.parsing} />}

        {/* One-tap multilingual prompt examples */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
            {t.planner.tryExamples}
          </span>
          {t.samples.map((sample) => (
            <button
              key={sample.query}
              type="button"
              onClick={() => {
                onQueryChange(sample.query);
                onSubmitQuery(sample.query);
              }}
              className="min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-medium bg-[#F3EFFB] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] hover:bg-[#E7DFF7] dark:hover:bg-[#312054] transition-colors text-left cursor-pointer"
            >
              “{sample.label}”
            </button>
          ))}
        </div>

        {/* AI Parse Confirmation or Error */}
        {aiSummary && !parseError && !isParsing && (
          <div className="text-xs text-[#3B1278] dark:text-[#E9D5FF] mm-glass-subtle rounded-xl px-3.5 py-2.5 flex items-baseline gap-2 mm-screen-enter">
            <span className="font-semibold text-[#EA580C] shrink-0">
              {t.planner.aiUnderstood}:
            </span>
            <span>{aiSummary}</span>
          </div>
        )}
        {parseError && (
          <div
            role="alert"
            className="text-xs text-[#991B1B] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#3B151B] border border-[#FECACA] dark:border-[#991B1B] rounded-xl px-3.5 py-2.5"
          >
            {parseError}
          </div>
        )}

        {/* Secondary Trip Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div>
            <label
              htmlFor="origin-select"
              className="block text-xs font-medium text-[#645A73] dark:text-[#B9AED0] mb-1.5"
            >
              {t.planner.originLabel}
            </label>
            <div className="relative">
              <Navigation
                className="w-3.5 h-3.5 text-[#EA580C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="origin-select"
                value={originStationId}
                onChange={(e) => onOriginChange(e.target.value)}
                className="w-full min-h-[48px] pl-9 pr-3 py-2 rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm font-medium text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C] cursor-pointer"
              >
                {PUNE_METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {getStationDisplayName(s, language)} ({s.lines.join('/')})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-1 mb-1.5">
              <label
                htmlFor="arrival-time"
                className="block text-xs font-medium text-[#645A73] dark:text-[#B9AED0]"
              >
                {t.planner.arrivalLabel}
              </label>
              <button
                type="button"
                onClick={onPreviewLastTrain}
                className="text-[11px] font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap cursor-pointer"
              >
                {t.rescue.testLastTrainBtn}
              </button>
            </div>
            <div className="relative">
              <Clock
                className="w-3.5 h-3.5 text-[#EA580C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="arrival-time"
                type="time"
                value={arrivalTime}
                onChange={(e) => onArrivalTimeChange(e.target.value)}
                className="w-full min-h-[48px] pl-9 pr-3 py-2 rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm font-medium tabular-nums text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#645A73] dark:text-[#B9AED0] mb-1.5">
              {t.crowd.estimateTag}
            </span>
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] min-h-[48px]">
              <button
                type="button"
                onClick={() => onDayTypeChange('weekday')}
                className={`rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  dayType === 'weekday'
                    ? 'bg-white dark:bg-[#3B1278] text-[#1A1228] dark:text-white shadow-xs'
                    : 'text-[#645A73] dark:text-[#B9AED0]'
                }`}
              >
                {t.planner.weekday}
              </button>
              <button
                type="button"
                onClick={() => onDayTypeChange('weekend')}
                className={`rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  dayType === 'weekend'
                    ? 'bg-white dark:bg-[#3B1278] text-[#1A1228] dark:text-white shadow-xs'
                    : 'text-[#645A73] dark:text-[#B9AED0]'
                }`}
              >
                {t.planner.weekend}
              </button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
