import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Header } from './components/Header';
import { LoginPage } from './components/LoginPage';
import { MandiRatesView } from './components/MandiRatesView';
import { MarketplaceView } from './components/MarketplaceView';
import { OrdersView } from './components/OrdersView';
import { SellHarvestView } from './components/SellHarvestView';
import { SplashScreen } from './components/SplashScreen';
import { INITIAL_MANDI_RATES, INITIAL_PRODUCE } from './data/initialData';
import { TRANSLATIONS } from './data/translations';
import { auth, googleProvider } from './lib/firebase';
import {
  advanceOrderStatusInDb,
  createOrderInDb,
  createProduceLot,
  deletePriceAlertInDb,
  deleteProduceLot,
  fetchActiveProduceLots,
  fetchUserOrders,
  fetchUserPriceAlerts,
  loadOrCreateUserProfile,
  saveUserProfile,
  upsertPriceAlertInDb,
} from './lib/firestoreService';
import type {
  ActiveTab,
  CartItem,
  Language,
  OrderRecord,
  OrderStatus,
  PriceAlert,
  ProduceItem,
  UserProfile,
  UserRole,
} from './types/farmdirect';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [guestMode, setGuestMode] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>('buyer');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [lang, setLang] = useState<Language>(() => readStored<Language>('fd_lang', 'en'));
  const [isDark, setIsDark] = useState<boolean>(() => readStored<boolean>('fd_dark', false));
  const [activeTab, setActiveTab] = useState<ActiveTab>('marketplace');

  const [cloudListings, setCloudListings] = useState<ProduceItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => readStored<CartItem[]>('fd_cart', []));
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [alerts, setAlerts] = useState<PriceAlert[]>(() =>
    readStored<PriceAlert[]>('fd_alerts', []),
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('fd_lang', JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    window.localStorage.setItem('fd_dark', JSON.stringify(isDark));
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem('fd_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem('fd_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setUserProfile(null);
        setOrders([]);
      }
    });
    return unsubscribe;
  }, []);

  // Load active marketplace produce lots from Firestore once auth initializes
  useEffect(() => {
    if (!authReady) return;
    let active = true;
    void fetchActiveProduceLots()
      .then((lots) => {
        if (active) setCloudListings(lots);
      })
      .catch((err) => {
        console.error('Failed to load produce lots:', err);
      });
    return () => {
      active = false;
    };
  }, [authReady]);

  // Hydrate authenticated user's profile, orders, and price alerts
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    let active = true;
    void (async () => {
      const profile = await loadOrCreateUserProfile(firebaseUser, selectedRole, lang);
      if (!active) return;
      setUserProfile(profile);
      setGuestMode(false);

      const [userOrders, userAlerts] = await Promise.all([
        fetchUserOrders(firebaseUser.uid),
        fetchUserPriceAlerts(firebaseUser.uid),
      ]);
      if (!active) return;
      setOrders(userOrders);
      if (userAlerts.length > 0) {
        setAlerts(userAlerts);
      }
    })();
    return () => {
      active = false;
    };
  }, [authReady, firebaseUser]);

  const allProduce = useMemo(() => [...cloudListings, ...INITIAL_PRODUCE], [cloudListings]);

  const userOwnedListings = useMemo(() => {
    if (!userProfile) return [];
    return cloudListings.filter((lot) => lot.ownerId === userProfile.uid);
  }, [cloudListings, userProfile]);

  const produceMap = useMemo(() => {
    const map: Record<string, ProduceItem> = {};
    allProduce.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [allProduce]);

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    cart.forEach((c) => {
      map[c.produceId] = c.quantityKg;
    });
    return map;
  }, [cart]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setActiveTab((prev) => (prev === 'account' ? 'marketplace' : prev));
    } catch {
      setAuthError(t.loginPopupBlocked);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
      setGuestMode(false);
      setActiveTab('marketplace');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (updates: {
    displayName: string;
    role: UserRole;
    phone: string;
    district: string;
    village: string;
  }) => {
    if (!userProfile) return;
    await saveUserProfile(userProfile.uid, { ...updates, preferredLang: lang });
    setUserProfile({ ...userProfile, ...updates, preferredLang: lang });
  };

  const handleAddToCart = (produceId: string, qtyKg: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.produceId === produceId);
      if (existing) {
        return prev.map((c) =>
          c.produceId === produceId ? { ...c, quantityKg: c.quantityKg + qtyKg } : c,
        );
      }
      return [...prev, { produceId, quantityKg: qtyKg }];
    });
  };

  const handleUpdateCartQty = (produceId: string, qtyKg: number) => {
    setCart((prev) => {
      if (qtyKg <= 0) {
        return prev.filter((c) => c.produceId !== produceId);
      }
      const existing = prev.find((c) => c.produceId === produceId);
      if (existing) {
        return prev.map((c) => (c.produceId === produceId ? { ...c, quantityKg: qtyKg } : c));
      }
      return [...prev, { produceId, quantityKg: qtyKg }];
    });
  };

  const handlePlaceOrder = async (order: OrderRecord) => {
    if (!userProfile) return;
    const saved = await createOrderInDb(order, userProfile.uid);
    setOrders((prev) => [saved, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    setActiveTab('orders');
    setToastMessage(t.orderConfirmedMsg);
    window.setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAdvanceOrderStatus = async (orderId: string) => {
    const sequence: OrderStatus[] = ['placed', 'packed', 'transit', 'delivered'];
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;
    const idx = sequence.indexOf(target.status);
    if (idx === -1 || idx >= sequence.length - 1) return;
    const nextStatus = sequence[idx + 1];
    await advanceOrderStatusInDb(orderId, nextStatus);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)),
    );
  };

  const handleCreateListing = async (item: ProduceItem) => {
    if (!userProfile) return;
    const saved = await createProduceLot(item, userProfile.uid);
    setCloudListings((prev) => [saved, ...prev]);
  };

  const handleRemoveListing = async (id: string) => {
    await deleteProduceLot(id);
    setCloudListings((prev) => prev.filter((x) => x.id !== id));
    setCart((prev) => prev.filter((c) => c.produceId !== id));
  };

  const handleSetAlert = (mandiRateId: string, targetPriceQuintal: number) => {
    setAlerts((prev) => [
      ...prev.filter((a) => a.mandiRateId !== mandiRateId),
      { mandiRateId, targetPriceQuintal },
    ]);
    if (userProfile) {
      void upsertPriceAlertInDb(userProfile.uid, mandiRateId, targetPriceQuintal);
    }
  };

  const handleRemoveAlert = (mandiRateId: string) => {
    setAlerts((prev) => prev.filter((a) => a.mandiRateId !== mandiRateId));
    if (userProfile) {
      void deletePriceAlertInDb(userProfile.uid, mandiRateId);
    }
  };

  if (showSplash) {
    return (
      <SplashScreen
        lang={lang}
        onChangeLang={setLang}
        onComplete={() => setShowSplash(false)}
      />
    );
  }

  // Dedicated Login Page Gate right after Splash Screen when not signed in and not browsing as guest
  if (authReady && !firebaseUser && !guestMode) {
    return (
      <LoginPage
        standalone
        lang={lang}
        onChangeLang={setLang}
        userProfile={null}
        selectedRole={selectedRole}
        onSelectRole={setSelectedRole}
        onGoogleSignIn={handleGoogleSignIn}
        onContinueAsGuest={() => {
          setGuestMode(true);
          setActiveTab('marketplace');
        }}
        onSaveProfile={handleSaveProfile}
        onSignOut={handleSignOut}
        authBusy={authBusy}
        authError={authError}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface pb-16 md:pb-0">
      <Header
        lang={lang}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        isSignedIn={Boolean(userProfile)}
      />

      {/* Workspace Utility Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-6 pt-4 flex items-center justify-between gap-4">
        <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {userProfile
            ? `${userProfile.displayName} · ${userProfile.role === 'farmer' ? t.roleFarmer : t.roleBuyer}`
            : t.tagline}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('te')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'te'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              తెలుగు
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            aria-label={isDark ? t.themeLight : t.themeDark}
            className="min-w-[36px] min-h-[34px] px-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Confirmation Toast */}
      {toastMessage ? (
        <div className="max-w-7xl w-full mx-auto px-4 md:px-6 pt-3">
          <div className="rounded-xl border border-success/30 bg-light-surface-variant/80 dark:bg-dark-surface-container-high px-4 py-3 text-sm font-medium text-light-primary dark:text-dark-primary">
            {toastMessage}
          </div>
        </div>
      ) : null}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-8">
        {activeTab === 'marketplace' ? (
          <MarketplaceView
            lang={lang}
            produce={allProduce}
            cartQuantities={cartQuantities}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={handleUpdateCartQty}
            onGoToMandi={() => setActiveTab('mandi')}
          />
        ) : null}

        {activeTab === 'mandi' ? (
          <MandiRatesView
            lang={lang}
            rates={INITIAL_MANDI_RATES}
            alerts={alerts}
            onSetAlert={handleSetAlert}
            onRemoveAlert={handleRemoveAlert}
          />
        ) : null}

        {activeTab === 'sell' ? (
          <SellHarvestView
            lang={lang}
            mandiRates={INITIAL_MANDI_RATES}
            userListings={userOwnedListings}
            userProfile={userProfile}
            onGoToLogin={() => setActiveTab('account')}
            onCreateListing={handleCreateListing}
            onRemoveListing={handleRemoveListing}
          />
        ) : null}

        {activeTab === 'orders' ? (
          <OrdersView
            lang={lang}
            orders={orders}
            userProfile={userProfile}
            onGoToLogin={() => setActiveTab('account')}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onBrowseMarket={() => setActiveTab('marketplace')}
          />
        ) : null}

        {activeTab === 'account' ? (
          <LoginPage
            lang={lang}
            onChangeLang={setLang}
            userProfile={userProfile}
            selectedRole={selectedRole}
            onSelectRole={setSelectedRole}
            onGoogleSignIn={handleGoogleSignIn}
            onSaveProfile={handleSaveProfile}
            onSignOut={handleSignOut}
            authBusy={authBusy}
            authError={authError}
          />
        ) : null}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 mt-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span>{t.footerTagline}</span>
          <button
            type="button"
            onClick={() => setShowSplash(true)}
            className="font-semibold text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
          >
            {t.replaySplash}
          </button>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        cart={cart}
        produceMap={produceMap}
        userProfile={userProfile}
        onGoToLogin={() => setActiveTab('account')}
        onUpdateQty={handleUpdateCartQty}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
