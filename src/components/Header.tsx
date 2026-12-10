import { BarChart3, ClipboardList, LogIn, ShoppingBasket, Sprout, Store, UserCheck } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { ActiveTab, Language } from '../types/farmdirect';

interface HeaderProps {
  lang: Language;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  isSignedIn: boolean;
}

export function Header({
  lang,
  activeTab,
  onSelectTab,
  cartCount,
  onOpenCart,
  isSignedIn,
}: HeaderProps) {
  const t = TRANSLATIONS[lang];

  const navItems: { id: ActiveTab; label: string; icon: typeof Store }[] = [
    { id: 'marketplace', label: t.navMarketplace, icon: Store },
    { id: 'mandi', label: t.navMandi, icon: BarChart3 },
    { id: 'sell', label: t.navSell, icon: Sprout },
    { id: 'orders', label: t.navOrders, icon: ClipboardList },
    {
      id: 'account',
      label: isSignedIn ? t.navAccount : t.navLogin,
      icon: isSignedIn ? UserCheck : LogIn,
    },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Header — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-b border-light-outline-variant/70 dark:border-dark-outline-variant/70">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark only */}
          <button
            type="button"
            onClick={() => onSelectTab('marketplace')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                eco
              </span>
            </span>
            <span className="font-headline text-lg md:text-xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              {t.brand}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                    isActive
                      ? 'text-light-primary dark:text-dark-primary font-semibold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-light-primary dark:bg-dark-primary" />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs md:text-sm font-semibold hover:opacity-95 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.basket}</span>
              <span className="font-mono tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation (5 items, <= 15% viewport height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-t border-light-outline-variant/80 dark:border-dark-outline-variant/80"
      >
        <div className="grid grid-cols-5 h-full max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-light-primary dark:text-dark-primary font-semibold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} aria-hidden="true" />
                <span className="text-[10px] leading-tight truncate max-w-full whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
