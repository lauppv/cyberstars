import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { Segmented } from '../components/ui/Segmented';
import { SUPPORTED_LANGS, switchLanguage } from '../i18n';
import * as profileService from '../services/profileService';
import * as authService from '../services/authService';
import { ApiClientError } from '../services/apiClient';
import { INPUT_CLS } from '../constants/styles';
import { EyeIcon } from '../components/ui/EyeIcon';
import { BlockedPeople } from '../components/messages/BlockedPeople';

type PrivacyFlag = 'showBio' | 'showStats' | 'showProgress' | 'showConnections';

function Toggle({
  checked,
  disabled,
  onChange,
  label,
  hint,
  error,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint: string;
  error?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--text)]">{label}</div>
        <div className="text-[11px] text-[var(--text3)] mt-0.5">{hint}</div>
        {error && (
          <div role="alert" className="text-[11px] text-[var(--error)] mt-1">
            {error}
          </div>
        )}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-[22px] rounded-full flex-shrink-0 transition cursor-pointer border-none disabled:opacity-50 ${
          checked ? 'bg-[var(--accent)]' : 'bg-[var(--surface2)]'
        }`}
      >
        <span
          className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full transition-transform ${
            checked ? 'translate-x-[18px] bg-[var(--on-accent)]' : 'bg-white'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPage() {
  const { t, i18n } = useTranslation();
  const { user, isLoading, refreshUser } = useAuth();
  const currentLang = i18n.language === 'ro' ? 'ro' : 'en';
  const { hash } = useLocation();
  // The banner's Change email opens the page on its email section
  const loaded = !!user;
  useEffect(() => {
    if (loaded && hash === '#email') {
      document.getElementById('email')?.scrollIntoView({ block: 'center' });
    }
  }, [loaded, hash]);

  const [linkMessage, setLinkMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [linkSending, setLinkSending] = useState(false);
  const sendConfirmLink = async () => {
    setLinkMessage(null);
    setLinkSending(true);
    try {
      await authService.resendConfirmation();
      setLinkMessage({ type: 'ok', text: t('emailConfirm.sent', { email: user?.email }) });
      refreshUser();
    } catch (err) {
      // Confirmed elsewhere: reading the account again shows it confirmed
      if (err instanceof ApiClientError && err.status === 409) refreshUser();
      setLinkMessage({
        type: 'err',
        text: err instanceof Error && err.message ? err.message : t('emailConfirm.sendFailed'),
      });
    } finally {
      setLinkSending(false);
    }
  };

  const [privacy, setPrivacy] = useState<Record<PrivacyFlag, boolean>>({
    showBio: true,
    showStats: true,
    showProgress: true,
    showConnections: true,
  });
  const [savingFlag, setSavingFlag] = useState<PrivacyFlag | null>(null);
  // Why the last switch the student flipped didn't save
  const [flagError, setFlagError] = useState<{ key: PrivacyFlag; text: string } | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdMessage, setPwdMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [emailPw, setEmailPw] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [showEmailPw, setShowEmailPw] = useState(false);
  const [emailCode, setEmailCode] = useState('');
  const [emailSaving, setEmailSaving] = useState(false);
  const [emailMessage, setEmailMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPrivacy({
        showBio: user.showBio,
        showStats: user.showStats,
        showProgress: user.showProgress,
        showConnections: user.showConnections,
      });
    }
  }, [user]);

  const toggleFlag = async (key: PrivacyFlag, value: boolean) => {
    setPrivacy((p) => ({ ...p, [key]: value }));
    setSavingFlag(key);
    setFlagError(null);
    try {
      await profileService.updateProfile({ [key]: value });
      refreshUser();
    } catch (err) {
      setPrivacy((p) => ({ ...p, [key]: !value })); // revert on failure
      setFlagError({
        key,
        text: err instanceof Error ? err.message : t('common.somethingWrong'),
      });
    } finally {
      setSavingFlag(null);
    }
  };

  const submitPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMessage(null);
    if (newPassword.length < 6) {
      setPwdMessage({ type: 'err', text: t('profile.passwordMinLength') });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwdMessage({ type: 'err', text: t('profile.passwordMismatch') });
      return;
    }
    setPwdSaving(true);
    try {
      await profileService.changePassword({ currentPassword, newPassword });
      setPwdMessage({ type: 'ok', text: t('profile.passwordUpdated') });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPwdMessage({
        type: 'err',
        text: err instanceof Error ? err.message : t('common.somethingWrong'),
      });
    } finally {
      setPwdSaving(false);
    }
  };

  const submitEmailRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailMessage(null);
    setEmailSaving(true);
    try {
      await profileService.requestEmailChange({
        currentPassword: emailPw,
        newEmail: newEmail.trim(),
      });
      setEmailMessage({ type: 'ok', text: t('profile.emailCodeSent', { email: newEmail.trim() }) });
      setEmailPw('');
      refreshUser();
    } catch (err) {
      setEmailMessage({
        type: 'err',
        text: err instanceof Error ? err.message : t('common.somethingWrong'),
      });
    } finally {
      setEmailSaving(false);
    }
  };

  const submitEmailConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailMessage(null);
    setEmailSaving(true);
    try {
      const res = await profileService.confirmEmailChange({ code: emailCode.trim() });
      setEmailMessage({ type: 'ok', text: t('profile.emailUpdated', { email: res.email }) });
      setEmailCode('');
      setNewEmail('');
      refreshUser();
    } catch (err) {
      setEmailMessage({
        type: 'err',
        text: err instanceof Error ? err.message : t('common.somethingWrong'),
      });
    } finally {
      setEmailSaving(false);
    }
  };

  const cancelEmailChange = async () => {
    setEmailMessage(null);
    try {
      await profileService.cancelEmailChange();
      setEmailCode('');
      setNewEmail('');
      refreshUser();
    } catch (err) {
      setEmailMessage({
        type: 'err',
        text: err instanceof Error ? err.message : t('common.somethingWrong'),
      });
    }
  };

  if (isLoading || !user) {
    return <PageLoading />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar />
      <PageContainer width="narrow">
        <div className="flex flex-col gap-5">
          {/* Preferences */}
          <section className="rounded-[var(--radius)] panel px-6 py-5">
            <h2 className="section-label mb-4">{t('settings.preferences')}</h2>
            <div className="flex items-center justify-between gap-4 py-2">
              <span className="text-[13px] text-[var(--text)]">{t('settings.language')}</span>
              <Segmented
                value={currentLang}
                options={SUPPORTED_LANGS}
                onChange={switchLanguage}
                optionLabel={(lng) => t(`lang.${lng}`)}
                ariaLabel={t('lang.switch')}
              />
            </div>
          </section>

          {/* Privacy */}
          <section className="rounded-[var(--radius)] panel px-6 py-5">
            <h2 className="section-label mb-1">{t('settings.privacy')}</h2>
            <p className="text-[11px] text-[var(--text3)] mb-2">{t('settings.privacyHint')}</p>
            <div className="divide-y divide-[var(--border)]">
              <Toggle
                checked={privacy.showBio}
                disabled={savingFlag === 'showBio'}
                onChange={(v) => toggleFlag('showBio', v)}
                label={t('settings.showBio')}
                hint={t('settings.showBioHint')}
                error={flagError?.key === 'showBio' ? flagError.text : undefined}
              />
              <Toggle
                checked={privacy.showStats}
                disabled={savingFlag === 'showStats'}
                onChange={(v) => toggleFlag('showStats', v)}
                label={t('settings.showStats')}
                hint={t('settings.showStatsHint')}
                error={flagError?.key === 'showStats' ? flagError.text : undefined}
              />
              <Toggle
                checked={privacy.showProgress}
                disabled={savingFlag === 'showProgress'}
                onChange={(v) => toggleFlag('showProgress', v)}
                label={t('settings.showProgress')}
                hint={t('settings.showProgressHint')}
                error={flagError?.key === 'showProgress' ? flagError.text : undefined}
              />
              <Toggle
                checked={privacy.showConnections}
                disabled={savingFlag === 'showConnections'}
                onChange={(v) => toggleFlag('showConnections', v)}
                label={t('settings.showConnections')}
                hint={t('settings.showConnectionsHint')}
                error={flagError?.key === 'showConnections' ? flagError.text : undefined}
              />
            </div>
          </section>

          {/* Blocked people */}
          <BlockedPeople />

          {/* Account */}
          <section className="rounded-[var(--radius)] panel px-6 py-5">
            <h2 className="section-label mb-4">{t('settings.account')}</h2>

            {/* Email change */}
            <div id="email" className="pb-5 border-b border-[var(--border)]">
              <h3 className="text-[12px] font-semibold text-[var(--text2)] mb-3">
                {t('profile.emailSection')}
              </h3>
              <p className="text-[12px] text-[var(--text2)] mb-3 break-all">
                {user.email}
                {' · '}
                {user.emailConfirmed ? (
                  <span className="text-[var(--success)]">{t('emailConfirm.confirmedShort')}</span>
                ) : (
                  <>
                    <span className="text-[var(--error)]">
                      {t('emailConfirm.unconfirmedShort')}
                    </span>
                    {' · '}
                    <button
                      type="button"
                      onClick={sendConfirmLink}
                      disabled={linkSending}
                      className="p-0 bg-transparent border-none text-[12px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      {linkSending
                        ? '...'
                        : user.confirmLinkSent
                          ? t('emailConfirm.resend')
                          : t('emailConfirm.send')}
                    </button>
                  </>
                )}
              </p>
              {linkMessage && (
                <p
                  className={`text-[12px] mb-3 ${
                    linkMessage.type === 'ok' ? 'text-[var(--success)]' : 'text-[var(--error)]'
                  }`}
                >
                  {linkMessage.text}
                </p>
              )}
              {user.pendingEmail ? (
                <form onSubmit={submitEmailConfirm} className="flex flex-col gap-3">
                  <p className="text-[12px] text-[var(--text2)]">
                    {t('profile.emailPendingHint', { email: user.pendingEmail })}
                  </p>
                  <div>
                    <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                      {t('profile.emailCode')}
                    </label>
                    <input
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      value={emailCode}
                      onChange={(e) => setEmailCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className={INPUT_CLS + ' tracking-[6px] text-center'}
                      maxLength={6}
                      required
                    />
                  </div>
                  {emailMessage && (
                    <p
                      className={`text-[12px] ${
                        emailMessage.type === 'ok' ? 'text-[var(--success)]' : 'text-[var(--error)]'
                      }`}
                    >
                      {emailMessage.text}
                    </p>
                  )}
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={emailSaving || emailCode.length !== 6}
                      className="btn btn-primary btn-sm"
                    >
                      {emailSaving ? '...' : t('profile.emailConfirm')}
                    </button>
                    <button
                      type="button"
                      onClick={cancelEmailChange}
                      className="text-[12px] text-[var(--text3)] hover:text-[var(--error)] bg-transparent border-none cursor-pointer transition"
                    >
                      {t('profile.emailCancel')}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={submitEmailRequest} className="flex flex-col gap-3">
                  <div>
                    <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                      {t('profile.newEmail')}
                    </label>
                    <input
                      type="email"
                      autoComplete="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                      {t('profile.currentPassword')}
                    </label>
                    <div className="relative">
                      <input
                        type={showEmailPw ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={emailPw}
                        onChange={(e) => setEmailPw(e.target.value)}
                        className={INPUT_CLS + ' pr-9'}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowEmailPw((v) => !v)}
                        aria-label={
                          showEmailPw ? t('profile.hidePassword') : t('profile.showPassword')
                        }
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition leading-none p-1 flex items-center"
                      >
                        <EyeIcon off={showEmailPw} />
                      </button>
                    </div>
                  </div>
                  {emailMessage && (
                    <p
                      className={`text-[12px] ${
                        emailMessage.type === 'ok' ? 'text-[var(--success)]' : 'text-[var(--error)]'
                      }`}
                    >
                      {emailMessage.text}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={emailSaving || !emailPw || !newEmail}
                    className="btn btn-primary btn-sm self-start"
                  >
                    {emailSaving ? '...' : t('profile.emailSendCode')}
                  </button>
                </form>
              )}
            </div>

            {/* Password change */}
            <div className="pt-5">
              <h3 className="text-[12px] font-semibold text-[var(--text2)] mb-3">
                {t('profile.security')}
              </h3>
              <form onSubmit={submitPasswordChange} className="flex flex-col gap-3">
                <div>
                  <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                    {t('profile.currentPassword')}
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPw ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className={INPUT_CLS + ' pr-9'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPw((v) => !v)}
                      aria-label={
                        showCurrentPw ? t('profile.hidePassword') : t('profile.showPassword')
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition leading-none p-1 flex items-center"
                    >
                      <EyeIcon off={showCurrentPw} />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                    {t('profile.newPassword')}
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPw ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className={INPUT_CLS + ' pr-9'}
                      minLength={6}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPw((v) => !v)}
                      aria-label={showNewPw ? t('profile.hidePassword') : t('profile.showPassword')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition leading-none p-1 flex items-center"
                    >
                      <EyeIcon off={showNewPw} />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-[var(--text3)] tracking-[0.5px] mb-1 block">
                    {t('profile.confirmNewPassword')}
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPw ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={INPUT_CLS + ' pr-9'}
                      minLength={6}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPw((v) => !v)}
                      aria-label={
                        showConfirmPw ? t('profile.hidePassword') : t('profile.showPassword')
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition leading-none p-1 flex items-center"
                    >
                      <EyeIcon off={showConfirmPw} />
                    </button>
                  </div>
                </div>
                {pwdMessage && (
                  <p
                    className={`text-[12px] ${
                      pwdMessage.type === 'ok' ? 'text-[var(--success)]' : 'text-[var(--error)]'
                    }`}
                  >
                    {pwdMessage.text}
                  </p>
                )}
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={pwdSaving || !currentPassword || !newPassword || !confirmPassword}
                    className="btn btn-primary btn-sm"
                  >
                    {pwdSaving ? '...' : t('profile.changePassword')}
                  </button>
                  <Link
                    to="/getstarted"
                    state={{ mode: 'forgot', email: user.email }}
                    className="text-[12px] text-[var(--accent)] hover:underline"
                  >
                    {t('auth.forgotPassword')}
                  </Link>
                </div>
              </form>
            </div>
          </section>
        </div>
      </PageContainer>
    </div>
  );
}
