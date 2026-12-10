import { CheckCircle2, LogOut, ShoppingBag, Sprout, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { SPLASH_HERO_IMAGE, TRANSLATIONS } from '../data/translations';
import type { Language, UserProfile, UserRole } from '../types/farmdirect';
import { ProduceImage } from './ProduceImage';

interface LoginPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  userProfile: UserProfile | null;
  selectedRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onGoogleSignIn: () => Promise<void>;
  onContinueAsGuest?: () => void;
  onSaveProfile: (updates: {
    displayName: string;
    role: UserRole;
    phone: string;
    district: string;
    village: string;
  }) => Promise<void>;
  onSignOut: () => Promise<void>;
  authBusy: boolean;
  authError: string | null;
  standalone?: boolean;
}

export function LoginPage({
  lang,
  onChangeLang,
  userProfile,
  selectedRole,
  onSelectRole,
  onGoogleSignIn,
  onContinueAsGuest,
  onSaveProfile,
  onSignOut,
  authBusy,
  authError,
  standalone = false,
}: LoginPageProps) {
  const t = TRANSLATIONS[lang];

  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [role, setRole] = useState<UserRole>(userProfile?.role || selectedRole);
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [district, setDistrict] = useState(userProfile?.district || '');
  const [village, setVillage] = useState(userProfile?.village || '');
  const [savedNotice, setSavedNotice] = useState(false);

  // Authenticated Account View
  if (userProfile) {
    const handleProfileSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      await onSaveProfile({
        displayName: displayName || userProfile.displayName,
        role,
        phone,
        district,
        village,
      });
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3500);
    };

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-3xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <UserCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
                  {t.accountTitle}
                </h1>
                <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.accountSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void onSignOut()}
              disabled={authBusy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-xs md:text-sm font-semibold text-light-error dark:text-dark-error hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{t.signOut}</span>
            </button>
          </div>

          {savedNotice ? (
            <div className="flex items-center gap-2 rounded-xl border border-success/30 bg-light-surface-variant/70 dark:bg-dark-surface-container-high px-4 py-3 text-sm font-medium text-light-primary dark:text-dark-primary">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.profileSaved}</span>
            </div>
          ) : null}

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low px-4 py-3 border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.accountEmailLabel}
              </span>
              <span className="font-mono font-medium text-light-on-surface dark:text-dark-on-surface">
                {userProfile.email}
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold block text-light-on-surface dark:text-dark-on-surface">
                {t.accountRoleLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    role === 'buyer'
                      ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/50 dark:bg-dark-surface-container-high'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.roleBuyer}
                  </div>
                  <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {t.roleBuyerDesc}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    role === 'farmer'
                      ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/50 dark:bg-dark-surface-container-high'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.roleFarmer}
                  </div>
                  <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {t.roleFarmerDesc}
                  </div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">{t.displayNameLabel}</span>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">{t.phoneLabel}</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98480 00000"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm focus:outline-2 focus:outline-light-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">{t.districtLabel}</span>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. Guntur"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">{t.villageLabel}</span>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="e.g. Tenali"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
                />
              </label>
            </div>

            <button
              type="submit"
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              {t.saveProfile}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Unauthenticated Login Page
  return (
    <div
      className={
        standalone
          ? 'min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between px-4 py-6 md:px-8 md:py-8'
          : 'py-2'
      }
    >
      {standalone ? (
        <header className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                eco
              </span>
            </span>
            <span className="font-headline text-2xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
              {t.brand}
            </span>
          </div>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 min-h-[34px] whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('te')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 min-h-[34px] whitespace-nowrap cursor-pointer ${
                lang === 'te'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </header>
      ) : null}

      <div className="max-w-5xl w-full mx-auto my-auto">
        <div className="rounded-3xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-5 bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 md:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <div className="space-y-4">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface-container-lowest dark:bg-dark-surface-container p-1.5">
                <ProduceImage
                  src={SPLASH_HERO_IMAGE}
                  alt="Sunlit Indian farmland with a farmer carrying fresh harvest produce"
                  fallbackLabel="FarmDirect"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <p className="font-title text-sm font-semibold text-light-primary dark:text-dark-primary">
                {t.tagline}
              </p>
            </div>

            <ul className="space-y-2.5 text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <li>· {t.loginHighlight1}</li>
              <li>· {t.loginHighlight2}</li>
              <li>· {t.loginHighlight3}</li>
            </ul>
          </div>

          {/* Right Sign-In Card */}
          <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.loginTitle}
              </h1>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                {t.loginSubtitle}
              </p>
            </div>

            {/* Role Selector */}
            <div className="space-y-2.5">
              <span className="text-xs font-semibold block text-light-on-surface dark:text-dark-on-surface">
                {t.chooseRoleLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectRole('buyer')}
                  className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${
                    selectedRole === 'buyer'
                      ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/50 dark:bg-dark-surface-container-high'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                  }`}
                >
                  <ShoppingBag
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      selectedRole === 'buyer'
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {t.roleBuyer}
                    </div>
                    <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      {t.roleBuyerDesc}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectRole('farmer')}
                  className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${
                    selectedRole === 'farmer'
                      ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/50 dark:bg-dark-surface-container-high'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                  }`}
                >
                  <Sprout
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      selectedRole === 'farmer'
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {t.roleFarmer}
                    </div>
                    <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      {t.roleFarmerDesc}
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {authError ? (
              <div
                role="alert"
                className="rounded-xl border border-light-error/30 bg-light-error-container/60 dark:bg-dark-surface-container-high px-4 py-3 text-xs md:text-sm text-light-on-error-container dark:text-dark-error"
              >
                {authError}
              </div>
            ) : null}

            {/* Primary Google Sign-In CTA */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => void onGoogleSignIn()}
                disabled={authBusy}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold flex items-center justify-center gap-3 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
              >
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                </span>
                <span>{authBusy ? t.signingIn : t.continueWithGoogle}</span>
              </button>

              {onContinueAsGuest ? (
                <button
                  type="button"
                  onClick={onContinueAsGuest}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-sm font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors cursor-pointer"
                >
                  {t.continueAsGuest}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {standalone ? (
        <footer className="max-w-5xl w-full mx-auto pt-6 text-center text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.footerTagline}
        </footer>
      ) : null}
    </div>
  );
}
