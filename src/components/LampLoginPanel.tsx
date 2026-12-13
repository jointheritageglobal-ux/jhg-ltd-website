import React, { useState } from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User as UserIcon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { auth, signInWithGooglePopup } from '../lib/firebase';

interface ColorSwatch {
  id: 'gold' | 'blue' | 'rose' | 'green' | 'ivory';
  label: string;
  dot: string;
  accent: string;
  accentHover: string;
  accentText: string;
  glowSoft: string;
  glowBeam: string;
  bulbInner: string;
  backdropTint: string;
}

const LAMP_SWATCHES: ColorSwatch[] = [
  {
    id: 'gold',
    label: 'Harvest Amber',
    dot: '#F59E0B',
    accent: '#F59E0B',
    accentHover: '#FBBF24',
    accentText: '#141105',
    glowSoft: 'rgba(245, 158, 11, 0.24)',
    glowBeam: 'rgba(251, 191, 36, 0.28)',
    bulbInner: '#FDE68A',
    backdropTint: '#16140C',
  },
  {
    id: 'blue',
    label: 'Plateau Azure',
    dot: '#60A5FA',
    accent: '#60A5FA',
    accentHover: '#93C5FD',
    accentText: '#071324',
    glowSoft: 'rgba(96, 165, 250, 0.24)',
    glowBeam: 'rgba(147, 197, 253, 0.26)',
    bulbInner: '#DBEAFE',
    backdropTint: '#0C141D',
  },
  {
    id: 'rose',
    label: 'Crimson Berry',
    dot: '#EC4899',
    accent: '#EC4899',
    accentHover: '#F472B6',
    accentText: '#FFFFFF',
    glowSoft: 'rgba(236, 72, 153, 0.24)',
    glowBeam: 'rgba(244, 114, 182, 0.26)',
    bulbInner: '#FCE7F3',
    backdropTint: '#190E16',
  },
  {
    id: 'green',
    label: 'Heritage Mint',
    dot: '#5CD675',
    accent: '#5CD675',
    accentHover: '#7CE390',
    accentText: '#0A180D',
    glowSoft: 'rgba(92, 214, 117, 0.24)',
    glowBeam: 'rgba(134, 239, 172, 0.28)',
    bulbInner: '#DCFCE7',
    backdropTint: '#0C1712',
  },
  {
    id: 'ivory',
    label: 'Pure Pearl',
    dot: '#E2E8F0',
    accent: '#E2E8F0',
    accentHover: '#F8FAFC',
    accentText: '#0F172A',
    glowSoft: 'rgba(226, 232, 240, 0.2)',
    glowBeam: 'rgba(248, 250, 252, 0.24)',
    bulbInner: '#FFFFFF',
    backdropTint: '#121518',
  },
];

const MOTES = [
  { top: '18%', left: '16%', size: 3, delay: '0s' },
  { top: '28%', left: '41%', size: 4, delay: '1.1s' },
  { top: '42%', left: '24%', size: 2.5, delay: '2.4s' },
  { top: '63%', left: '38%', size: 3.5, delay: '0.7s' },
  { top: '76%', left: '14%', size: 2.5, delay: '1.8s' },
  { top: '22%', left: '78%', size: 3, delay: '2.9s' },
  { top: '82%', left: '66%', size: 3, delay: '1.4s' },
];

function playLampClickChime(turningOn: boolean) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(turningOn ? 620 : 380, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(turningOn ? 880 : 240, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch {
    // Ignore audio context restrictions
  }
}

function formatAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (
    raw.includes('auth/invalid-credential') ||
    raw.includes('auth/wrong-password') ||
    raw.includes('auth/user-not-found')
  ) {
    return 'Incorrect email or password. Please verify your credentials or click Forgot? to reset.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Switch to Sign In above.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Password must be at least 6 characters long.';
  }
  if (raw.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not enabled yet in Firebase Console. Use Continue with Google below or enable Email/Password under Authentication → Sign-in method.';
  }
  if (raw.includes('auth/popup-closed-by-user')) {
    return 'Google sign-in window was closed before completing.';
  }
  return 'Unable to complete authentication right now. Please try again.';
}

export const LampLoginPanel: React.FC = () => {
  const [lampOn, setLampOn] = useState(true);
  const [cordPulled, setCordPulled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSwatch, setActiveSwatch] = useState<ColorSwatch>(LAMP_SWATCHES[3]);

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleToggleLamp = () => {
    setCordPulled(true);
    setTimeout(() => setCordPulled(false), 220);
    setLampOn((prev) => {
      const next = !prev;
      if (soundEnabled) playLampClickChime(next);
      return next;
    });
  };

  const handleSwatchSelect = (swatch: ColorSwatch) => {
    setActiveSwatch(swatch);
    if (!lampOn) {
      setLampOn(true);
      if (soundEnabled) playLampClickChime(true);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );

      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
        try {
          await sendEmailVerification(cred.user);
          setInfoMsg(
            'Account created. A verification link has been sent to your email address.'
          );
        } catch {
          setInfoMsg('Account created successfully.');
        }
      }
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim()) {
      setErrorMsg('Enter your email address first, then click Forgot? to receive a reset link.');
      return;
    }
    setSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setInfoMsg(`Password reset email sent to ${email.trim()}. Check your inbox or spam folder.`);
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setGoogleBusy(true);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );
      await signInWithGooglePopup();
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setGoogleBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div
        className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl transition-colors duration-500"
        style={{
          backgroundColor: lampOn ? activeSwatch.backdropTint : '#0B0D0C',
          backgroundImage: lampOn
            ? `radial-gradient(circle at 26% 42%, ${activeSwatch.glowSoft} 0%, transparent 58%)`
            : 'none',
        }}
      >
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            lampOn ? 'opacity-100' : 'opacity-15'
          }`}
          aria-hidden="true"
        >
          {MOTES.map((mote, i) => (
            <span
              key={i}
              className="jhg-mote absolute rounded-full"
              style={{
                top: mote.top,
                left: mote.left,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                backgroundColor: activeSwatch.bulbInner,
                animationDelay: mote.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-6 pt-5 sm:px-8 sm:pt-6">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: lampOn ? activeSwatch.accent : '#4B5563',
                boxShadow: lampOn ? `0 0 12px ${activeSwatch.accent}` : 'none',
              }}
            />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/75">
              Joint Heritage Global Ltd · Member Portal
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
              role="group"
              aria-label="Lamp illumination theme swatches"
            >
              {LAMP_SWATCHES.map((swatch) => {
                const isSelected = activeSwatch.id === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => handleSwatchSelect(swatch)}
                    title={swatch.label}
                    aria-label={`Select ${swatch.label} theme`}
                    aria-pressed={isSelected}
                    className={`w-3.5 h-3.5 rounded-full transition-transform duration-200 ${
                      isSelected
                        ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-[#121614]'
                        : 'opacity-80 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{ backgroundColor: swatch.dot }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              title={soundEnabled ? 'Mute lamp switch chime' : 'Enable lamp switch chime'}
              aria-label={soundEnabled ? 'Mute lamp switch chime' : 'Enable lamp switch chime'}
              className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 text-white/65 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 pb-10 pt-4 sm:px-10 sm:pb-12">
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4 lg:py-8 select-none">
            <div className="relative w-full max-w-[300px] h-[310px] sm:h-[360px] flex items-end justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{ opacity: lampOn ? 1 : 0 }}
              >
                <svg
                  viewBox="0 0 360 360"
                  className="w-[155%] h-full -left-4 relative overflow-visible"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="jhgLampBeam" x1="150" y1="115" x2="355" y2="270" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={activeSwatch.bulbInner} stopOpacity="0.46" />
                      <stop offset="45%" stopColor={activeSwatch.accent} stopOpacity="0.16" />
                      <stop offset="100%" stopColor={activeSwatch.accent} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points="134,116 208,108 395,295 148,340" fill="url(#jhgLampBeam)" />
                </svg>
              </div>

              <div className="relative z-10 w-[235px] h-[310px]">
                <svg viewBox="0 0 240 310" className="w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="lampShadeGrad" x1="90" y1="44" x2="188" y2="112" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#323835" />
                      <stop offset="55%" stopColor="#1A1E1C" />
                      <stop offset="100%" stopColor="#0E1110" />
                    </linearGradient>
                    <linearGradient id="lampBaseGrad" x1="50" y1="286" x2="165" y2="300" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#313633" />
                      <stop offset="50%" stopColor="#1B1F1D" />
                      <stop offset="100%" stopColor="#0E1110" />
                    </linearGradient>
                    <linearGradient id="brassAccent" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#E6C374" />
                      <stop offset="50%" stopColor="#B98E3B" />
                      <stop offset="100%" stopColor="#8B6824" />
                    </linearGradient>
                  </defs>

                  <ellipse cx="106" cy="296" rx="64" ry="8" fill="#000000" fillOpacity="0.55" />

                  <path
                    d="M58 292 C58 282, 154 282, 154 292 L156 296 C156 300, 56 300, 56 296 Z"
                    fill="url(#lampBaseGrad)"
                    stroke="#3E4440"
                    strokeWidth="1"
                  />
                  <rect x="97" y="278" width="18" height="9" rx="3" fill="url(#brassAccent)" />

                  <line x1="106" y1="278" x2="78" y2="184" stroke="#1E2321" strokeWidth="7" strokeLinecap="round" />
                  <line x1="106" y1="278" x2="78" y2="184" stroke="#454D49" strokeWidth="1.5" strokeLinecap="round" />

                  <circle cx="78" cy="184" r="7" fill="url(#brassAccent)" />
                  <circle cx="78" cy="184" r="2.5" fill="#1B1F1D" />

                  <line x1="78" y1="184" x2="128" y2="62" stroke="#1E2321" strokeWidth="6.5" strokeLinecap="round" />
                  <line x1="78" y1="184" x2="128" y2="62" stroke="#454D49" strokeWidth="1.5" strokeLinecap="round" />

                  <circle cx="129" cy="60" r="6" fill="url(#brassAccent)" />

                  <ellipse
                    cx="154"
                    cy="112"
                    rx="42"
                    ry="13"
                    transform="rotate(-11 154 112)"
                    fill={lampOn ? activeSwatch.bulbInner : '#141716'}
                    fillOpacity={lampOn ? 0.92 : 1}
                    style={{ transition: 'fill 300ms ease, fill-opacity 300ms ease' }}
                  />
                  <circle
                    cx="152"
                    cy="110"
                    r="11"
                    fill={lampOn ? '#FFFFFF' : '#262B29'}
                    fillOpacity={lampOn ? 0.96 : 0.7}
                  />

                  <path
                    d="M110 116 C106 72, 134 45, 162 49 C188 53, 198 81, 196 105 C182 103, 126 111, 110 116 Z"
                    fill="url(#lampShadeGrad)"
                    stroke="#3C433F"
                    strokeWidth="1.2"
                  />
                  <path d="M126 57 C130 50, 141 48, 144 54 Z" fill="url(#brassAccent)" />
                </svg>

                <button
                  type="button"
                  onClick={handleToggleLamp}
                  aria-label={lampOn ? 'Pull lamp cord to turn light off' : 'Pull lamp cord to turn light on'}
                  title={lampOn ? 'Click cord to dim lamp' : 'Click cord to turn lamp on'}
                  className="group absolute left-[146px] top-[112px] flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-[2px] bg-gradient-to-b from-white/75 to-white/35 transition-all duration-200 ${
                      cordPulled ? 'h-16' : 'h-12 group-hover:h-14'
                    }`}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/60 transition-all duration-200 group-hover:scale-110"
                    style={{
                      backgroundColor: lampOn ? activeSwatch.accent : '#374151',
                      boxShadow: lampOn ? `0 0 12px ${activeSwatch.accent}` : 'none',
                    }}
                  />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleLamp}
              className="mt-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-medium text-white/65 hover:text-white transition-colors"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: lampOn ? activeSwatch.accent : '#6B7280' }}
              />
              <span>{lampOn ? 'Lamp On · Pull cord to dim' : 'Lamp Off · Pull cord to illuminate'}</span>
            </button>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div
              className="w-full max-w-[430px] rounded-2xl bg-[#111514]/92 backdrop-blur-xl border p-6 sm:p-8 transition-all duration-500"
              style={{
                borderColor: lampOn ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)',
                boxShadow: lampOn
                  ? `0 24px 60px -15px rgba(0,0,0,0.75), 0 0 40px -12px ${activeSwatch.glowSoft}`
                  : '0 20px 50px -15px rgba(0,0,0,0.85)',
              }}
            >
              <div className="mb-5">
                <h1 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-tight">
                  Welcome
                </h1>
                <p className="text-xs text-neutral-400 mt-1">
                  {mode === 'signin'
                    ? 'Sign in to continue to your JHG Ltd account'
                    : 'Create your Joint Heritage Global Ltd member account'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0A0D0C] border border-white/[0.06] mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    mode === 'signin'
                      ? 'bg-[#1E2422] text-white shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    mode === 'signup'
                      ? 'bg-[#1E2422] text-white shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-400/25 flex items-start gap-2 text-xs text-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {infoMsg && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-start gap-2 text-xs text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{infoMsg}</span>
                </div>
              )}

              <form onSubmit={handleEmailAuth} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="jhg-auth-name"
                      className="block text-[11px] font-medium text-neutral-300 mb-1.5"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="jhg-auth-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#161B1A] border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="jhg-auth-email"
                    className="block text-[11px] font-medium text-neutral-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="jhg-auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      autoComplete="email"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#161B1A] border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="jhg-auth-password"
                      className="text-[11px] font-medium text-neutral-300"
                    >
                      Password
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => void handleForgotPassword()}
                        disabled={submitting}
                        className="text-[11px] font-medium text-neutral-400 hover:text-white transition-colors"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="jhg-auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#161B1A] border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={rememberMe}
                    onClick={() => setRememberMe((prev) => !prev)}
                    className="w-4 h-4 rounded flex items-center justify-center border transition-colors"
                    style={{
                      backgroundColor: rememberMe ? activeSwatch.accent : 'transparent',
                      borderColor: rememberMe ? activeSwatch.accent : 'rgba(255,255,255,0.25)',
                      color: activeSwatch.accentText,
                    }}
                  >
                    {rememberMe && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                  <span className="text-xs text-neutral-300">Remember me</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-60 cursor-pointer"
                  style={{
                    backgroundColor: activeSwatch.accent,
                    color: activeSwatch.accentText,
                    boxShadow: lampOn ? `0 8px 24px -6px ${activeSwatch.glowSoft}` : 'none',
                  }}
                >
                  <span>
                    {submitting
                      ? mode === 'signin'
                        ? 'Signing In...'
                        : 'Creating Account...'
                      : mode === 'signin'
                      ? 'Sign In'
                      : 'Create Account'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="relative my-5 flex items-center justify-center">
                <div className="h-px w-full bg-white/10" />
                <span className="px-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-neutral-500 bg-[#111514] whitespace-nowrap">
                  OR CONTINUE WITH
                </span>
                <div className="h-px w-full bg-white/10" />
              </div>

              <button
                type="button"
                onClick={() => void handleGoogleLogin()}
                disabled={googleBusy}
                className="w-full py-2.5 px-4 rounded-xl bg-[#161B1A] hover:bg-[#1E2523] border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.2-1.5 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.3-.2-2H12z"
                  />
                  <path
                    fill="#34A853"
                    d="M3.2 7.4l3.2 2.4C7.3 7.8 9.5 6.4 12 6.4c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2 12 2 8.1 2 4.8 4.2 3.2 7.4z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M12 22c2.6 0 4.8-.9 6.4-2.4l-3-2.4c-.8.5-1.9.9-3.4.9-3.8 0-5.1-2.5-5.4-3.7l-3.2 2.5C4.9 20 8.2 22 12 22z"
                  />
                  <path
                    fill="#4285F4"
                    d="M21.6 12.2c0-.7-.1-1.3-.2-2H12v3.9h5.4c-.3 1.3-1.1 2.4-2.1 3.1l3 2.4c1.8-1.6 2.8-4 2.8-7.4z"
                  />
                </svg>
                <span>{googleBusy ? 'Connecting Google...' : 'Continue with Google'}</span>
              </button>

              <p className="mt-4 text-[11px] text-center text-neutral-500 leading-relaxed">
                Authorized Joint Heritage Global Ltd Administrators unlock site-wide controls automatically upon verified sign-in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};