import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Moon,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import type { AuthUser, Language } from '../types/metro';
import type { TranslationBundle } from '../i18n/translations';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { MetroMateLogo } from './MetroMateLogo';
import { RippleButton } from './RippleButton';

interface LoginPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: TranslationBundle;
  onLoginSuccess: (user: AuthUser) => void;
}

function generateSixDigitOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LoginPage({
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  t,
  onLoginSuccess,
}: LoginPageProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [name, setName] = useState<string>('');
  const [phoneDigits, setPhoneDigits] = useState<string>('');
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [resendSeconds, setResendSeconds] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const ext = EXTENDED_COPY[language];

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setResendSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendSeconds]);

  const formattedPhone =
    phoneDigits.length > 5
      ? `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`
      : `+91 ${phoneDigits}`;

  const handlePhoneInputChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 10);
    setPhoneDigits(cleaned);
    if (error) setError(null);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      setError(t.auth.phoneError);
      return;
    }
    const freshOtp = generateSixDigitOtp();
    setGeneratedOtp(freshOtp);
    setOtpDigits(['', '', '', '', '', '']);
    setResendSeconds(30);
    setError(null);
    setStep('otp');
    window.setTimeout(() => {
      otpInputRefs.current[0]?.focus();
    }, 60);
  };

  const handleResendOtp = () => {
    if (resendSeconds > 0) return;
    const freshOtp = generateSixDigitOtp();
    setGeneratedOtp(freshOtp);
    setOtpDigits(['', '', '', '', '', '']);
    setResendSeconds(30);
    setError(null);
    otpInputRefs.current[0]?.focus();
  };

  const handleOtpDigitChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (error) setError(null);
    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    setError(null);
    const focusIdx = Math.min(5, pasted.length);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleAutoFillOtp = () => {
    if (!generatedOtp) return;
    setOtpDigits(generatedOtp.split(''));
    setError(null);
    otpInputRefs.current[5]?.focus();
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length < 6) {
      setError(t.auth.otpLengthError);
      return;
    }
    if (entered !== generatedOtp) {
      setError(t.auth.invalidOtpError);
      return;
    }

    const finalName = name.trim() || 'Priya Deshmukh';
    onLoginSuccess({
      name: finalName,
      phone: phoneDigits,
      initials: computeInitials(finalName),
      verifiedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen mm-canvas text-[#1A1228] dark:text-[#F4F0FA] flex flex-col mm-screen-enter">
      {/* Dark Purple Gradient Top Bar */}
      <header className="w-full bg-gradient-to-r from-[#240B4D] via-[#3B1278] to-[#5B21B6] text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <MetroMateLogo size="sm" inverted />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={ext.theme.toggleAria}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div
              className="inline-flex items-center p-1 bg-white/12 rounded-xl shrink-0"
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
                    className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#EA580C] text-white'
                        : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Centered Split Layout */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel */}
          <div className="lg:col-span-6 rounded-[24px] bg-gradient-to-br from-[#240B4D] via-[#3B1278] to-[#5B21B6] text-white p-6 sm:p-9 flex flex-col justify-between gap-8 shadow-xl">
            <div className="space-y-6">
              <MetroMateLogo size="lg" inverted />

              <div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                  {t.auth.heroHeadline}
                </h1>
                <p className="text-sm text-[#DDD6FE] mt-3 max-w-md leading-relaxed">
                  Swargate · Mandai · Budhwar Peth · Civil Court · PCMC · Vanaz · Garware College · Ramwadi
                </p>
              </div>

              <ul className="space-y-3 pt-1">
                {t.auth.heroPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#F5F3FF]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FDBA74] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#DDD6FE]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-1.5 rounded-full bg-[#C4B5FD]" aria-hidden="true" />
                  {t.route.purpleLine}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  {t.route.aquaLine}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[#FDBA74] font-medium">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                OTP Verified Pools
              </span>
            </div>
          </div>

          {/* Right Panel: Glassmorphic Mobile + OTP Login Card */}
          <div className="lg:col-span-6 mm-glass p-6 sm:p-9 flex flex-col justify-center">
            {step === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#1A1228] dark:text-white">
                    {t.auth.welcomeTitle}
                  </h2>
                  <p className="text-sm text-[#645A73] dark:text-[#B9AED0] mt-1.5 leading-relaxed">
                    {t.auth.welcomeSubtitle}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="login-name"
                    className="block text-xs font-semibold text-[#3B1278] dark:text-[#DDD6FE] mb-1.5"
                  >
                    {t.auth.nameLabel}
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#645A73] dark:text-[#B9AED0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="login-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.auth.namePlaceholder}
                      autoComplete="name"
                      className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm text-[#1A1228] dark:text-white placeholder:text-[#8E849E] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="login-phone"
                      className="block text-xs font-semibold text-[#3B1278] dark:text-[#DDD6FE]"
                    >
                      {t.auth.phoneLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setName('Priya Deshmukh');
                        setPhoneDigits('9822041209');
                        setError(null);
                      }}
                      className="text-xs font-semibold text-[#EA580C] hover:text-[#C2410C] cursor-pointer"
                    >
                      {t.auth.useDemoNumber}
                    </button>
                  </div>

                  <div className="flex items-stretch gap-2">
                    <span className="min-h-[48px] px-3.5 rounded-xl bg-[#EFEBF7] dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-sm font-semibold text-[#3B1278] dark:text-[#DDD6FE] inline-flex items-center gap-1.5 shrink-0">
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      +91
                    </span>
                    <input
                      id="login-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={phoneDigits}
                      onChange={(e) => handlePhoneInputChange(e.target.value)}
                      placeholder={t.auth.phonePlaceholder}
                      className="flex-1 min-w-0 min-h-[48px] px-4 py-2.5 rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-base font-medium tabular-nums tracking-wider text-[#1A1228] dark:text-white placeholder:text-[#8E849E] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-xs text-[#991B1B] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#3B151B] border border-[#FECACA] dark:border-[#991B1B] rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </div>
                )}

                <RippleButton
                  type="submit"
                  className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.auth.sendOtpBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </RippleButton>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5 mm-screen-enter">
                <div>
                  <div className="flex items-center gap-2 text-[#EA580C] mb-1">
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                    <span className="text-xs font-semibold">OTP Verification</span>
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#1A1228] dark:text-white">
                    {t.auth.otpHeading}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-[#645A73] dark:text-[#B9AED0] mt-1">
                    <span>{t.auth.otpSentTo}</span>
                    <strong className="text-[#1A1228] dark:text-white tabular-nums">
                      {formattedPhone}
                    </strong>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('phone');
                        setError(null);
                      }}
                      className="text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                    >
                      {t.auth.changeNumber}
                    </button>
                  </div>
                </div>

                {/* Demo SMS OTP Preview Box */}
                <div className="rounded-2xl bg-[#FFF7ED] dark:bg-[#2B1810] border border-[#FED7AA] dark:border-[#EA580C]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block text-[11px] font-semibold text-[#9A3412] dark:text-[#FDBA74]">
                      {t.auth.demoSmsLabel}
                    </span>
                    <span className="block text-lg font-bold tracking-[0.22em] tabular-nums text-[#C2410C] dark:text-[#FDBA74] mt-0.5">
                      {generatedOtp}
                    </span>
                  </div>
                  <RippleButton
                    type="button"
                    onClick={handleAutoFillOtp}
                    className="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#3B2216] border border-[#FDBA74] dark:border-[#EA580C]/50 text-xs font-semibold text-[#9A3412] dark:text-[#FFEDD5] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.auth.autoFillOtp}
                  </RippleButton>
                </div>

                {/* 6-Digit OTP Boxes */}
                <div className="grid grid-cols-6 gap-2 sm:gap-2.5" aria-label="6-digit OTP code">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      onPaste={handleOtpPaste}
                      aria-label={`OTP digit ${idx + 1}`}
                      className="w-full h-14 text-center rounded-xl bg-white/85 dark:bg-[#241840] border border-[#DDD5EC] dark:border-purple-300/20 text-xl font-bold tabular-nums text-[#1A1228] dark:text-white focus:outline-none focus:border-[#EA580C]"
                    />
                  ))}
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-xs text-[#991B1B] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#3B151B] border border-[#FECACA] dark:border-[#991B1B] rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </div>
                )}

                <RippleButton
                  type="submit"
                  className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.auth.verifyBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </RippleButton>

                <div className="flex items-center justify-between pt-1 text-xs text-[#645A73] dark:text-[#B9AED0]">
                  <span className="tabular-nums">
                    {resendSeconds > 0
                      ? `${t.auth.resendIn} 0:${String(resendSeconds).padStart(2, '0')}`
                      : ''}
                  </span>
                  <button
                    type="button"
                    disabled={resendSeconds > 0}
                    onClick={handleResendOtp}
                    className={`min-h-[44px] px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 font-semibold transition-colors ${
                      resendSeconds > 0
                        ? 'text-[#A39AB2] cursor-not-allowed'
                        : 'text-[#EA580C] hover:bg-[#FFF7ED] dark:hover:bg-[#2E1A11] cursor-pointer'
                    }`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.auth.resendOtp}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
