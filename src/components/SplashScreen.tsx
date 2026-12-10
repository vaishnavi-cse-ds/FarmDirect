import { useEffect, useState } from 'react';
import { SPLASH_HERO_IMAGE, TRANSLATIONS } from '../data/translations';
import type { Language } from '../types/farmdirect';
import { ProduceImage } from './ProduceImage';

interface SplashScreenProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onComplete: () => void;
}

export function SplashScreen({ lang, onChangeLang, onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(28);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(65), 250);
    const t2 = window.setTimeout(() => setProgress(94), 900);
    const t3 = window.setTimeout(() => setProgress(100), 1450);
    const t4 = window.setTimeout(() => onComplete(), 1850);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col">
      <main className="min-h-screen w-full max-w-[390px] mx-auto px-4 py-6 flex flex-col justify-between bg-light-surface dark:bg-dark-surface">
        {/* Top Language Toggle — Faithful to design/Splash_Screen.html */}
        <header className="flex items-center justify-end">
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
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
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
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </header>

        {/* Brand & Illustration Centerpiece — Faithful to design/Splash_Screen.html */}
        <section className="flex flex-col items-center text-center gap-4 my-auto py-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                eco
              </span>
            </div>
            <div className="text-left">
              <h1 className="font-headline text-[30px] leading-[36px] tracking-[-0.25px] font-bold text-light-on-surface dark:text-dark-on-surface">
                FarmDirect
              </h1>
            </div>
          </div>

          <p className="font-title text-[15px] leading-[20px] font-semibold text-light-primary dark:text-dark-primary max-w-[280px] text-balance">
            {t.tagline}
          </p>

          <div className="w-full rounded-3xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-2">
            <ProduceImage
              src={SPLASH_HERO_IMAGE}
              alt="Sunlit Indian farmland with a farmer carrying fresh harvest produce"
              fallbackLabel="FarmDirect Fresh Harvest"
              className="w-full h-56 object-cover rounded-2xl"
            />
          </div>
        </section>

        {/* Loading Indicator Footer + Quick Enter */}
        <footer className="flex flex-col items-center gap-3 pb-4">
          <div
            className="w-48 h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden"
            role="progressbar"
            aria-label="Loading FarmDirect"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.loadingMandi}
          </p>
          <button
            type="button"
            onClick={onComplete}
            className="mt-1 px-4 py-2 text-xs font-semibold text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap min-h-[40px] cursor-pointer"
          >
            {t.enterMarket}
          </button>
        </footer>
      </main>
    </div>
  );
}
