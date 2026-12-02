import { useEffect, useState } from 'react';
import { Maximize2, MessageSquareText, Square, Volume2, X } from 'lucide-react';
import type { RickshawSpeakData } from '../types/metro';
import type { TranslationBundle } from '../i18n/translations';
import { RippleButton } from './RippleButton';

interface RickshawSpeakCardProps {
  data: RickshawSpeakData;
  t: TranslationBundle;
}

export function RickshawSpeakCard({ data, t }: RickshawSpeakCardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [fullScreenOpen, setFullScreenOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!fullScreenOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullScreenOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullScreenOpen]);

  const handleTogglePlay = () => {
    setTtsError(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setTtsError(t.rickshaw.ttsUnsupported);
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
    const marathiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('mr'));
    const hindiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi'));
    const indianEnglishVoice = voices.find((v) => v.lang.toLowerCase() === 'en-in');

    const utteranceText =
      marathiVoice || hindiVoice ? data.marathiDevanagari : data.marathiRomanized;
    const utterance = new SpeechSynthesisUtterance(utteranceText);
    if (marathiVoice) {
      utterance.voice = marathiVoice;
      utterance.lang = 'mr-IN';
    } else if (hindiVoice) {
      utterance.voice = hindiVoice;
      utterance.lang = 'hi-IN';
    } else if (indianEnglishVoice) {
      utterance.voice = indianEnglishVoice;
      utterance.lang = 'en-IN';
    } else {
      utterance.lang = 'en-IN';
    }
    utterance.rate = 0.92;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    synth.speak(utterance);
  };

  return (
    <>
      <section className="mm-glass p-5">
        {/* Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EAE5F3] dark:border-purple-300/15">
          <div className="flex items-center gap-2">
            <MessageSquareText
              className="w-4 h-4 text-[#EA580C] shrink-0"
              aria-hidden="true"
            />
            <h3 className="text-base font-bold tracking-tight text-[#1A1228] dark:text-white">
              {t.rickshaw.title}
            </h3>
            <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
              · {t.rickshaw.simulatedTag}
            </span>
          </div>

          <span className="text-sm font-bold tabular-nums text-[#EA580C] whitespace-nowrap">
            ₹{data.fareMinInr}–{data.fareMaxInr}
          </span>
        </div>

        {/* Landmark + Fair Fare Summary */}
        <div className="mt-3.5 space-y-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-xs text-[#645A73] dark:text-[#B9AED0]">
              <span>{t.rickshaw.landmarkLabel}</span>
              <span>{t.rickshaw.fairFareLabel}</span>
            </div>
            <p className="text-sm font-bold text-[#1A1228] dark:text-white mt-0.5">
              {data.landmarkTitle}
            </p>
            <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5">
              {data.landmarkDirections}
            </p>
          </div>

          {/* Ready-made Marathi Phrase */}
          <div className="rounded-2xl mm-glass-subtle px-4 py-3">
            <span className="block text-[11px] font-semibold text-[#5B21B6] dark:text-[#C4B5FD]">
              {t.rickshaw.phraseLabel}
            </span>
            <p className="text-base font-bold text-[#1A1228] dark:text-white mt-1 leading-snug">
              “{data.marathiRomanized}”
            </p>
            <p className="text-xs text-[#574E66] dark:text-[#CFC6E3] mt-1">
              {data.marathiDevanagari}
            </p>
          </div>

          {ttsError && (
            <p className="text-xs text-[#D97706] dark:text-[#FBBF24]">{ttsError}</p>
          )}

          {/* Play TTS + Show Full Screen Controls */}
          <div className="grid grid-cols-2 gap-2.5 pt-0.5">
            <RippleButton
              type="button"
              onClick={handleTogglePlay}
              className={`min-h-[48px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                isSpeaking
                  ? 'bg-[#3B1278] text-white'
                  : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{t.rickshaw.stopBtn}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>{t.rickshaw.playBtn}</span>
                </>
              )}
            </RippleButton>

            <RippleButton
              type="button"
              onClick={() => setFullScreenOpen(true)}
              className="min-h-[48px] px-4 py-2 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] text-[#3B1278] dark:text-[#DDD6FE] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
              <span>{t.rickshaw.fullScreenBtn}</span>
            </RippleButton>
          </div>
        </div>
      </section>

      {/* Full-Screen Driver Display Overlay */}
      {fullScreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-gradient-to-br from-[#240B4D] via-[#3B1278] to-[#5B21B6] text-white flex flex-col justify-between p-5 sm:p-8 mm-screen-enter"
          role="dialog"
          aria-modal="true"
          aria-label={t.rickshaw.fullScreenTitle}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#FDBA74]">
                {t.rickshaw.fullScreenTitle} · {t.rickshaw.simulatedTag}
              </span>
              <p className="text-xs text-[#DDD6FE] mt-0.5">{t.rickshaw.showDriverHint}</p>
            </div>
            <button
              type="button"
              onClick={() => setFullScreenOpen(false)}
              aria-label={t.rickshaw.closeFullScreen}
              className="min-h-[48px] min-w-[48px] rounded-2xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="my-auto py-6 max-w-2xl w-full mx-auto">
            <div className="bg-white text-[#1A1228] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EAE5F3]">
                <span className="text-sm sm:text-base font-bold text-[#3B1278]">
                  {data.landmarkTitle}
                </span>
                <span className="text-2xl sm:text-4xl font-bold tabular-nums text-[#EA580C]">
                  ₹{data.fareMinInr}–{data.fareMaxInr}
                </span>
              </div>

              <p className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1228] leading-tight">
                {data.marathiDevanagari}
              </p>

              <p className="text-lg sm:text-2xl font-semibold text-[#4C1D95] leading-snug">
                “{data.marathiRomanized}”
              </p>

              <p className="text-sm text-[#645A73] pt-2 border-t border-[#F1EEF7]">
                {data.landmarkDirections}
              </p>
            </div>
          </div>

          <div className="max-w-2xl w-full mx-auto grid grid-cols-2 gap-3">
            <RippleButton
              type="button"
              onClick={handleTogglePlay}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-base font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>{t.rickshaw.stopBtn}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5" />
                  <span>{t.rickshaw.playBtn}</span>
                </>
              )}
            </RippleButton>

            <button
              type="button"
              onClick={() => setFullScreenOpen(false)}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-base font-bold transition-colors cursor-pointer"
            >
              {t.rickshaw.closeFullScreen}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
