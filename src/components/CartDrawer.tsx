import { LogIn, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import type { CartItem, Language, OrderRecord, ProduceItem, UserProfile } from '../types/farmdirect';
import { ProduceImage } from './ProduceImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  cart: CartItem[];
  produceMap: Record<string, ProduceItem>;
  userProfile: UserProfile | null;
  onGoToLogin: () => void;
  onUpdateQty: (produceId: string, qtyKg: number) => void;
  onPlaceOrder: (order: OrderRecord) => Promise<void>;
}

export function CartDrawer({
  isOpen,
  onClose,
  lang,
  cart,
  produceMap,
  userProfile,
  onGoToLogin,
  onUpdateQty,
  onPlaceOrder,
}: CartDrawerProps) {
  const t = TRANSLATIONS[lang];
  const [buyerName, setBuyerName] = useState(userProfile?.displayName || '');
  const [buyerPhone, setBuyerPhone] = useState(userProfile?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');
  const [fulfillmentMode, setFulfillmentMode] = useState<'delivery' | 'hub'>('delivery');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setBuyerName((prev) => prev || userProfile.displayName || '');
      setBuyerPhone((prev) => prev || userProfile.phone || '');
    }
  }, [userProfile]);

  if (!isOpen) return null;

  const resolvedItems = cart
    .map((c) => {
      const item = produceMap[c.produceId];
      if (!item) return null;
      return { item, quantityKg: c.quantityKg, lineTotal: item.pricePerKg * c.quantityKg };
    })
    .filter((x): x is { item: ProduceItem; quantityKg: number; lineTotal: number } => x !== null);

  const subtotal = resolvedItems.reduce((sum, x) => sum + x.lineTotal, 0);
  const logisticsFee =
    resolvedItems.length === 0 || fulfillmentMode === 'hub' || subtotal >= 1500 ? 0 : 90;
  const total = subtotal + logisticsFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (resolvedItems.length === 0 || !userProfile) return;

    setSubmitting(true);
    try {
      const order: OrderRecord = {
        id: `FD-2026-${Math.floor(1050 + Math.random() * 8900)}`,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        buyerName: buyerName.trim(),
        buyerPhone: buyerPhone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        paymentMethod,
        fulfillmentMode,
        items: resolvedItems.map(({ item, quantityKg, lineTotal }) => ({
          produceId: item.id,
          name: item.name,
          farmerName: item.farmerName,
          pricePerKg: item.pricePerKg,
          quantityKg,
          lineTotal,
        })),
        subtotal,
        logisticsFee,
        total,
        status: 'placed',
      };

      await onPlaceOrder(order);
      setDeliveryAddress('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="basket-drawer-title"
    >
      <div className="w-full max-w-md h-full bg-light-surface-container-lowest dark:bg-dark-surface-container border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-light-outline-variant/70 dark:border-dark-outline-variant/70 flex items-center justify-between">
          <h2
            id="basket-drawer-title"
            className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface"
          >
            {t.basketTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Cart + Form Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {resolvedItems.length === 0 ? (
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant py-12 text-center">
              {t.basketEmpty}
            </p>
          ) : (
            <>
              <div className="divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
                {resolvedItems.map(({ item, quantityKg, lineTotal }) => (
                  <div key={item.id} className="py-4 first:pt-0 flex items-start gap-3.5">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-light-surface-container dark:bg-dark-surface-container-high">
                      <ProduceImage
                        src={item.imageUrl}
                        alt={item.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface leading-snug">
                          {item.name[lang]}
                        </div>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 0)}
                          aria-label={`Remove ${item.name[lang]}`}
                          className="text-light-outline hover:text-light-error dark:hover:text-dark-error p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {item.farmerName[lang]} ·{' '}
                        <span className="font-mono tabular-nums">
                          ₹{item.pricePerKg}
                          {t.perKg}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center gap-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(
                                item.id,
                                quantityKg <= item.minOrderKg ? 0 : quantityKg - item.minOrderKg,
                              )
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono tabular-nums text-xs font-semibold px-2">
                            {quantityKg} kg
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(
                                item.id,
                                Math.min(item.availableKg, quantityKg + item.minOrderKg),
                              )
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-mono tabular-nums text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                          ₹{lineTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals Summary */}
              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 space-y-2 border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-sm">
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.subtotal}
                  </span>
                  <span className="font-mono tabular-nums font-semibold">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.logisticsFee}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-light-primary dark:text-dark-primary">
                    {logisticsFee === 0 ? t.freeLabel : `₹${logisticsFee}`}
                  </span>
                </div>
                <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.freeDeliveryNote}
                </p>
                <div className="pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex justify-between text-base font-bold">
                  <span>{t.totalPayable}</span>
                  <span className="font-mono tabular-nums text-light-primary dark:text-dark-primary">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {!userProfile ? (
                <div className="rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 space-y-3 text-center">
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.signInRequiredOrderDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToLogin();
                    }}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    <span>{t.signInNow}</span>
                  </button>
                </div>
              ) : (
                <form id="checkout-form" onSubmit={(e) => void handleCheckout(e)} className="space-y-3.5">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">{t.buyerNameLabel} *</span>
                    <input
                      type="text"
                      required
                      minLength={1}
                      maxLength={80}
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Sri Sai Supermarket"
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">{t.phoneLabel} *</span>
                    <input
                      type="tel"
                      required
                      minLength={5}
                      maxLength={24}
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="+91 98480 00000"
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm focus:outline-2 focus:outline-light-primary"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">{t.deliveryAddressLabel} *</span>
                    <input
                      type="text"
                      required
                      minLength={3}
                      maxLength={200}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street, Mandal / City, PIN"
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
                    />
                  </label>

                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold block">{t.fulfillmentLabel}</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode('delivery')}
                        className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          fulfillmentMode === 'delivery'
                            ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/60 dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                            : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {t.fulfillmentDelivery}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode('hub')}
                        className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          fulfillmentMode === 'hub'
                            ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/60 dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                            : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {t.fulfillmentHub}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold block">{t.paymentMethodLabel}</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          paymentMethod === 'upi'
                            ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/60 dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                            : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {t.paymentUpi}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/60 dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                            : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {t.paymentCod}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Sticky Bottom Confirm Action */}
        {resolvedItems.length > 0 && userProfile ? (
          <div className="p-5 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface-container-lowest dark:bg-dark-surface-container">
            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              {t.placeOrder} · ₹{total.toLocaleString('en-IN')}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
