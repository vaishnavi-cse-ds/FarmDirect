import { Check, ChevronRight, LogIn } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Language, OrderRecord, OrderStatus, UserProfile } from '../types/farmdirect';

interface OrdersViewProps {
  lang: Language;
  orders: OrderRecord[];
  userProfile: UserProfile | null;
  onGoToLogin: () => void;
  onAdvanceOrderStatus: (orderId: string) => Promise<void>;
  onBrowseMarket: () => void;
}

const STATUS_SEQUENCE: OrderStatus[] = ['placed', 'packed', 'transit', 'delivered'];

export function OrdersView({
  lang,
  orders,
  userProfile,
  onGoToLogin,
  onAdvanceOrderStatus,
  onBrowseMarket,
}: OrdersViewProps) {
  const t = TRANSLATIONS[lang];

  if (!userProfile) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-8 text-center space-y-4">
        <h1 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {t.signInRequiredTitle}
        </h1>
        <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.signInRequiredOrderDesc}
        </p>
        <button
          type="button"
          onClick={onGoToLogin}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
        >
          <LogIn className="w-4 h-4" aria-hidden="true" />
          <span>{t.signInNow}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {t.ordersTitle}
        </h1>
        <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.ordersSubtitle}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-10 text-center space-y-4">
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.noOrders}
          </p>
          <button
            type="button"
            onClick={onBrowseMarket}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold cursor-pointer"
          >
            {t.browseMarket}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const currentIdx = STATUS_SEQUENCE.indexOf(order.status);
            const isDelivered = order.status === 'delivered';

            return (
              <article
                key={order.id}
                className="rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-5 md:p-6 space-y-5"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span className="font-mono font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {t.orderNumber} #{order.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{order.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {order.paymentMethod === 'upi' ? t.paymentUpi : t.paymentCod}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                      {order.buyerName} — {order.deliveryAddress}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <div className="text-right">
                      <div className="font-mono tabular-nums text-lg font-bold text-light-primary dark:text-dark-primary">
                        ₹{order.total.toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.orderStatuses[order.status]}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Stage Fulfillment Stepper */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STATUS_SEQUENCE.map((step, idx) => {
                    const completed = idx <= currentIdx;
                    return (
                      <div
                        key={step}
                        className={`rounded-xl px-3 py-2.5 border text-xs flex items-center gap-2 ${
                          completed
                            ? 'border-light-primary/40 dark:border-dark-primary/40 bg-light-surface-variant/50 dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-semibold'
                            : 'border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[11px] font-mono ${
                            completed
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'bg-light-surface-container dark:bg-dark-surface-container-low'
                          }`}
                        >
                          {completed ? <Check className="w-3 h-3" /> : idx + 1}
                        </span>
                        <span className="truncate">{t.orderStatuses[step]}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Itemized Receipt Lines */}
                <div className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 text-sm">
                  {order.items.map((item, index) => (
                    <div
                      key={`${item.produceId}-${index}`}
                      className="py-2.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                          {item.name[lang]}
                        </span>
                        <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant ml-2">
                          ({item.farmerName[lang]})
                        </span>
                      </div>
                      <div className="font-mono tabular-nums text-xs md:text-sm whitespace-nowrap">
                        {item.quantityKg} kg × ₹{item.pricePerKg} ={' '}
                        <span className="font-semibold">
                          ₹{item.lineTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {!isDelivered ? (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => void onAdvanceOrderStatus(order.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-xs font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors cursor-pointer"
                    >
                      <span>{t.advanceStatus}</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
