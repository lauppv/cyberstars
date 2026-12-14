import { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { ApiClientError } from '../services/apiClient';
import { forgotPassword, resetPassword } from '../services/authService';
import { LandingNav } from '../components/landing/LandingNav';
import { Reveal } from '../components/landing/Reveal';
import { EyeIcon } from '../components/ui/EyeIcon';
import { TOUR_PATH } from '../constants/tour';
import { clearPlacementScore, readPlacementScore } from '../services/placementScore';
import { isFeatureOff } from '@cyberstars/shared/features';

function getPasswordStrength(pw: string): number {
  if (pw.length === 0) return 0;
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) || /[0-9]/.test(pw) || /[^a-zA-Z0-9]/.test(pw) || pw.length >= 14) s++;
  return s;
}

// What a guest's press on the form's button is counted as (CYB-66).
const SUBMIT_TRACK = {
  login: 'log-in',
  signup: 'sign-up',
  forgot: 'forgot-password',
  reset: 'reset-password',
} as const;

export function AuthPage() {
  const location = useLocation();
  const initial = (location.state ?? null) as {
    mode?: 'login' | 'signup' | 'forgot' | 'reset';
    email?: string;
    // The page a guest was sent here from, to go back to once they log in
    from?: string;
  } | null;
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>(
    initial?.mode ?? 'login',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { login, signup } = useAuth();

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const strengthLabel =
    strength <= 1
      ? t('auth.strength.weak')
      : strength === 2
        ? t('auth.strength.medium')
        : t('auth.strength.strong');
  const strengthClass = strength === 1 ? 'weak' : strength === 2 ? 'medium' : 'strong';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      if (mode === 'login') {
        await login({ email, password });
        navigate(initial?.from ?? '/');
      } else if (mode === 'signup') {
        // The placement test's score, when the visitor took it first
        await signup({ name, email, password, placementScore: readPlacementScore() });
        clearPlacementScore();
        navigate(TOUR_PATH);
      } else if (mode === 'forgot') {
        await forgotPassword(email);
        setSuccess(t('auth.successForgot'));
        setMode('reset');
      } else if (mode === 'reset') {
        await resetPassword(email, code, password);
        setSuccess(t('auth.successReset'));
        setCode('');
        setPassword('');
        setMode('login');
      }
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError(t('auth.serverError'));
      }
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (m: 'login' | 'signup' | 'forgot' | 'reset') => {
    setMode(m);
    setError('');
    setSuccess('');
  };

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .auth-fade-up { animation: fadeUp 0.4s ease; }
        .pw-bar { flex: 1; height: 3px; border-radius: 2px; background: var(--bg3); transition: background 0.3s; }
        .pw-bar.weak { background: var(--error); }
        .pw-bar.medium { background: var(--warning); }
        .pw-bar.strong { background: var(--success); }
      `}</style>

      <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
        <LandingNav signIn={false} />
        <main className="landing-glow flex-1">
          <div className="max-w-[440px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <Reveal>
              <div className="text-center mb-8">
                {(mode === 'forgot' || mode === 'reset') && (
                  <button
                    onClick={() => switchMode('login')}
                    className="text-[13px] text-[var(--accent)] bg-transparent border-none cursor-pointer hover:underline mb-4"
                  >
                    {t('auth.backToLogin')}
                  </button>
                )}
                <h1 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.8px] leading-[1.1] m-0 landing-gradient-text">
                  {mode === 'login' || mode === 'signup'
                    ? t(`auth.heading.${mode}.title`)
                    : mode === 'forgot'
                      ? t('auth.forgotTitle')
                      : t('auth.resetTitle')}
                </h1>
                <p className="text-[15px] text-[var(--text2)] leading-relaxed mt-3 mb-0 text-balance">
                  {mode === 'signup' && !isFeatureOff('forum')
                    ? t('auth.heading.signup.subtitleForum')
                    : mode === 'login' || mode === 'signup'
                      ? t(`auth.heading.${mode}.subtitle`)
                      : mode === 'forgot'
                        ? t('auth.forgotSubtitle')
                        : t('auth.resetSubtitle')}
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="panel p-6 sm:p-8">
                {/* Tabs, only shown for login/signup */}
                {(mode === 'login' || mode === 'signup') && (
                  <div className="flex mb-6 rounded-[var(--radius-sm)] border border-[var(--border)] overflow-hidden">
                    {(['login', 'signup'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => switchMode(tab)}
                        aria-pressed={mode === tab}
                        className={`flex-1 py-2 text-[13px] font-semibold cursor-pointer border-none transition ${
                          mode === tab
                            ? 'bg-[var(--btn-bg)] text-[var(--text)]'
                            : 'bg-transparent text-[var(--text3)] hover:text-[var(--text)]'
                        }`}
                      >
                        {t(`auth.tabs.${tab}`)}
                      </button>
                    ))}
                  </div>
                )}

                {success && (
                  <p className="text-[var(--success)] text-center text-sm font-semibold mb-4">
                    {success}
                  </p>
                )}

                <form onSubmit={handleSubmit}>
                  {mode === 'signup' && (
                    <div className="mb-5">
                      <label className="block text-xs font-semibold text-[var(--text2)] mb-1.5 tracking-[0.5px]">
                        {t('auth.displayName')}
                      </label>
                      <input
                        type="text"
                        placeholder={t('auth.displayNamePlaceholder')}
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full py-[11px] px-[14px] bg-[var(--glass)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--text)] text-sm outline-none transition-all placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--focus-ring)]"
                      />
                    </div>
                  )}

                  {mode !== 'reset' && (
                    <div className="mb-5">
                      <label className="block text-xs font-semibold text-[var(--text2)] mb-1.5 tracking-[0.5px]">
                        {t('auth.email')}
                      </label>
                      <input
                        type="email"
                        placeholder={t('auth.emailPlaceholder')}
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full py-[11px] px-[14px] bg-[var(--glass)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--text)] text-sm outline-none transition-all placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--focus-ring)]"
                      />
                    </div>
                  )}

                  {mode === 'reset' && (
                    <input type="hidden" autoComplete="username" value={email} />
                  )}

                  {mode === 'reset' && (
                    <div className="mb-5">
                      <label className="block text-xs font-semibold text-[var(--text2)] mb-1.5 tracking-[0.5px]">
                        {t('auth.resetCode')}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder={t('auth.resetCodePlaceholder')}
                        required
                        maxLength={6}
                        value={code}
                        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="w-full py-[11px] px-[14px] bg-[var(--glass)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--text)] text-sm outline-none transition-all placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--focus-ring)] text-center tracking-[6px] text-lg font-mono"
                      />
                    </div>
                  )}

                  {mode !== 'forgot' && (
                    <div className="mb-5">
                      <label className="block text-xs font-semibold text-[var(--text2)] mb-1.5 tracking-[0.5px]">
                        {mode === 'reset' ? t('auth.newPassword') : t('auth.password')}
                      </label>
                      <div className="relative">
                        <input
                          type={showPw ? 'text' : 'password'}
                          autoComplete={
                            mode === 'reset'
                              ? 'new-password'
                              : mode === 'signup'
                                ? 'new-password'
                                : 'current-password'
                          }
                          placeholder={
                            mode === 'signup'
                              ? t('auth.passwordPlaceholderSignup')
                              : mode === 'reset'
                                ? t('auth.passwordPlaceholderReset')
                                : t('auth.passwordPlaceholderLogin')
                          }
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full py-[11px] px-[14px] pr-10 bg-[var(--glass)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--text)] text-sm outline-none transition-all placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--focus-ring)]"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer bg-transparent border-none p-0 text-[var(--text3)] hover:text-[var(--text)] transition"
                          onClick={() => setShowPw(!showPw)}
                          aria-label={t(showPw ? 'auth.hidePassword' : 'auth.showPassword')}
                        >
                          <EyeIcon off={showPw} />
                        </button>
                      </div>
                      {(mode === 'signup' || mode === 'reset') && password.length > 0 && (
                        <>
                          <div className="flex gap-1 mt-2">
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                className={`pw-bar ${strength >= i ? strengthClass : ''}`}
                              />
                            ))}
                          </div>
                          <div className="text-[11px] text-[var(--text3)] mt-1">
                            {strengthLabel}
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {mode === 'login' && (
                    <div className="flex items-center justify-between mb-6">
                      <label className="flex items-center gap-2 text-[13px] text-[var(--text2)] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={remember}
                          onChange={(e) => setRemember(e.target.checked)}
                          className="accent-[var(--accent)] w-4 h-4"
                        />
                        {t('auth.rememberMe')}
                      </label>
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="text-[13px] text-[var(--accent)] bg-transparent border-none cursor-pointer hover:underline"
                      >
                        {t('auth.forgotPassword')}
                      </button>
                    </div>
                  )}

                  {error && (
                    <p className="text-[var(--error)] text-center text-sm font-semibold mb-4">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    data-track={SUBMIT_TRACK[mode]}
                    disabled={loading}
                    className="btn btn-primary btn-lg w-full relative overflow-hidden disabled:opacity-80 disabled:pointer-events-none"
                    style={!loading ? { boxShadow: undefined } : undefined}
                  >
                    {loading ? (
                      <span
                        className="inline-block w-[18px] h-[18px] border-2 border-white/25 border-t-white rounded-full align-middle"
                        style={{ animation: 'spin 0.6s linear infinite' }}
                      />
                    ) : mode === 'login' ? (
                      t('auth.submitLogin')
                    ) : mode === 'signup' ? (
                      t('auth.submitSignup')
                    ) : mode === 'forgot' ? (
                      t('auth.submitForgot')
                    ) : (
                      t('auth.submitReset')
                    )}
                  </button>
                </form>

                {(mode === 'login' || mode === 'signup') && (
                  <div className="text-center text-[13px] text-[var(--text3)] mt-5">
                    {mode === 'login' ? (
                      <span>
                        {t('auth.noAccount')}{' '}
                        <button
                          onClick={() => switchMode('signup')}
                          className="text-[var(--accent)] bg-transparent border-none cursor-pointer hover:underline"
                        >
                          {t('auth.signUpFree')}
                        </button>
                      </span>
                    ) : (
                      <span>
                        {t('auth.haveAccount')}{' '}
                        <button
                          onClick={() => switchMode('login')}
                          className="text-[var(--accent)] bg-transparent border-none cursor-pointer hover:underline"
                        >
                          {t('auth.logIn')}
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </main>
      </div>
    </>
  );
}
