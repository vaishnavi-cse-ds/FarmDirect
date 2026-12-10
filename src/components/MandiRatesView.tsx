import { ArrowDownRight, ArrowUpRight, Bell, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import type { Language, MandiRate, PriceAlert } from '../types/farmdirect';

interface MandiRatesViewProps {
  lang: Language;
  rates: MandiRate[];
  alerts: PriceAlert[];
  onSetAlert: (mandiRateId: string, targetPriceQuintal: number) => void;
  onRemoveAlert: (mandiRateId: string) => void;
}

export function MandiRatesView({
  lang,
  rates,
  alerts,
  onSetAlert,
  onRemoveAlert,
}: MandiRatesViewProps) {
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYard, setSelectedYard] = useState('all');
  const [selectedRateId, setSelectedRateId] = useState<string>(rates[0]?.id ?? '');
  const [alertInput, setAlertInput] = useState<string>('');

  const yards = useMemo(() => {
    const map = new Map<string, string>();
    rates.forEach((r) => map.set(r.marketYard.en, r.marketYard[lang]));
    return Array.from(map.entries());
  }, [rates, lang]);

  const filteredRates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rates.filter((r) => {
      if (selectedYard !== 'all' && r.marketYard.en !== selectedYard) return false;
      if (!q) return true;
      return (
        r.crop.en.toLowerCase().includes(q) ||
        r.crop.te.toLowerCase().includes(q) ||
        r.marketYard.en.toLowerCase().includes(q) ||
        r.district.en.toLowerCase().includes(q)
      );
    });
  }, [rates, searchQuery, selectedYard]);

  const activeRate = useMemo(
    () => rates.find((r) => r.id === selectedRateId) ?? filteredRates[0] ?? rates[0],
    [rates, filteredRates, selectedRateId],
  );

  const activeAlert = alerts.find((a) => a.mandiRateId === activeRate?.id);

  // Build clean SVG 7-day trend chart geometry
  const chartData = useMemo(() => {
    if (!activeRate) return null;
    const pts = activeRate.history7d;
    const minVal = Math.min(...pts);
    const maxVal = Math.max(...pts);
    const pad = Math.max(50, Math.round((maxVal - minVal) * 0.25));
    const low = minVal - pad;
    const high = maxVal + pad;
    const width = 440;
    const height = 132;
    const coords = pts.map((val, i) => {
      const x = 18 + (i / (pts.length - 1)) * (width - 36);
      const y = height - 20 - ((val - low) / (high - low || 1)) * (height - 38);
      return { x, y, val };
    });
    const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
    const areaPath = `M ${coords[0].x},${height - 16} L ${coords
      .map((c) => `${c.x},${c.y}`)
      .join(' L ')} L ${coords[coords.length - 1].x},${height - 16} Z`;
    return { coords, polyline, areaPath, width, height };
  }, [activeRate]);

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRate) return;
    const parsed = Number(alertInput);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    onSetAlert(activeRate.id, Math.round(parsed));
    setAlertInput('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
            {t.mandiTitle}
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.mandiSubtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative sm:w-60">
            <Search
              className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.mandiSearchPlaceholder}
              aria-label={t.mandiSearchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-2 focus:outline-light-primary"
            />
          </div>

          <select
            value={selectedYard}
            onChange={(e) => setSelectedYard(e.target.value)}
            aria-label={t.allMarkets}
            className="min-h-[44px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-sm font-medium text-light-on-surface dark:text-dark-on-surface focus:outline-2 focus:outline-light-primary cursor-pointer"
          >
            <option value="all">{t.allMarkets}</option>
            {yards.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Layout: Table + Selected Crop 7-Day Trend Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface-container-low dark:bg-dark-surface-container-low text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <th className="py-3.5 px-4">{t.cropCol}</th>
                  <th className="py-3.5 px-4">{t.yardCol}</th>
                  <th className="py-3.5 px-4 text-right">{t.modalCol}</th>
                  <th className="py-3.5 px-4 text-right hidden sm:table-cell">{t.rangeCol}</th>
                  <th className="py-3.5 px-4 text-right">{t.farmDirectCol}</th>
                  <th className="py-3.5 px-4 text-right">{t.trend24hCol}</th>
                  <th className="py-3.5 px-4 text-right hidden md:table-cell">{t.arrivalsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 text-sm">
                {filteredRates.map((rate) => {
                  const isSelected = activeRate?.id === rate.id;
                  const isUp = rate.changePct24h >= 0;
                  return (
                    <tr
                      key={rate.id}
                      onClick={() => setSelectedRateId(rate.id)}
                      className={`cursor-pointer transition-colors duration-150 ${
                        isSelected
                          ? 'bg-light-surface-variant/60 dark:bg-dark-surface-container-high'
                          : 'hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                      }`}
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {rate.crop[lang]}
                        </div>
                        <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {rate.variety[lang]}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-light-on-surface dark:text-dark-on-surface">
                          {rate.marketYard[lang]}
                        </div>
                        <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {rate.updatedAt}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                        ₹{rate.modalPriceQuintal.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {t.quintalUnit}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hidden sm:table-cell whitespace-nowrap">
                        ₹{rate.minPriceQuintal.toLocaleString('en-IN')}–₹
                        {rate.maxPriceQuintal.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-light-primary dark:text-dark-primary whitespace-nowrap">
                        ₹{rate.farmDirectAvgKg}
                        {t.perKg}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                        <span
                          className={`inline-flex items-center justify-end gap-0.5 text-xs font-semibold ${
                            isUp
                              ? 'text-success dark:text-dark-primary'
                              : 'text-light-error dark:text-dark-error'
                          }`}
                        >
                          {isUp ? (
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {isUp ? '+' : ''}
                          {rate.changePct24h.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hidden md:table-cell whitespace-nowrap">
                        {rate.arrivalsTonnes} {t.tonnesUnit}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 7-Day Trend & Price Alert Inspector */}
        {activeRate && chartData ? (
          <aside className="lg:col-span-4 rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-5 space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-light-primary dark:text-dark-primary">
                {t.sevenDayTrend}
              </p>
              <h2 className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
                {activeRate.crop[lang]}
              </h2>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {activeRate.marketYard[lang]} · {activeRate.district[lang]}
              </p>
            </div>

            {/* Clean SVG Sparkline Chart */}
            <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-3 border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
              <svg
                viewBox={`0 0 ${chartData.width} ${chartData.height}`}
                className="w-full h-36 overflow-visible"
                role="img"
                aria-label={`${activeRate.crop[lang]} 7 day price chart`}
              >
                <defs>
                  <linearGradient id="mandiGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#11562A" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#11562A" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                <path d={chartData.areaPath} fill="url(#mandiGradient)" />
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-light-primary dark:text-dark-primary"
                  points={chartData.polyline}
                />
                {chartData.coords.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={idx === chartData.coords.length - 1 ? 4.5 : 3}
                      className="fill-light-primary dark:fill-dark-primary"
                    />
                  </g>
                ))}
              </svg>
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                <span>D-6: ₹{activeRate.history7d[0].toLocaleString('en-IN')}</span>
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Today: ₹{activeRate.modalPriceQuintal.toLocaleString('en-IN')}
                  {t.quintalUnit}
                </span>
              </div>
            </div>

            {/* Working Price Alert Setter */}
            <div className="pt-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                <Bell className="w-4 h-4 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
                <span>{t.priceAlertLabel}</span>
              </div>

              {activeAlert ? (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-light-surface-variant/60 dark:bg-dark-surface-container-high px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-light-primary dark:text-dark-primary font-mono tabular-nums">
                    {t.alertSaved}: ₹{activeAlert.targetPriceQuintal.toLocaleString('en-IN')}
                    {t.quintalUnit}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveAlert(activeRate.id)}
                    className="font-semibold text-light-error dark:text-dark-error hover:underline cursor-pointer"
                  >
                    {t.removeAlert}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAlertSubmit} className="flex items-center gap-2">
                  <input
                    type="number"
                    min={100}
                    step={50}
                    value={alertInput}
                    onChange={(e) => setAlertInput(e.target.value)}
                    placeholder={String(activeRate.modalPriceQuintal - 100)}
                    aria-label={t.priceAlertLabel}
                    className="flex-1 min-h-[42px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono tabular-nums text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-2 focus:outline-light-primary"
                  />
                  <button
                    type="submit"
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {t.setAlertBtn}
                  </button>
                </form>
              )}
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
