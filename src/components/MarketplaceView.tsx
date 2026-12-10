import { Minus, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SPLASH_HERO_IMAGE, TRANSLATIONS } from '../data/translations';
import type { Language, ProduceCategory, ProduceItem } from '../types/farmdirect';
import { ProduceImage } from './ProduceImage';

interface MarketplaceViewProps {
  lang: Language;
  produce: ProduceItem[];
  cartQuantities: Record<string, number>;
  onAddToCart: (produceId: string, qtyKg: number) => void;
  onUpdateCartQty: (produceId: string, qtyKg: number) => void;
  onGoToMandi: () => void;
}

type SortOption = 'price_asc' | 'stock_desc' | 'name_asc';

export function MarketplaceView({
  lang,
  produce,
  cartQuantities,
  onAddToCart,
  onUpdateCartQty,
  onGoToMandi,
}: MarketplaceViewProps) {
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProduceCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('price_asc');
  const [inspectedItem, setInspectedItem] = useState<ProduceItem | null>(null);
  const [modalQty, setModalQty] = useState<number>(5);

  const categories: { id: ProduceCategory | 'all'; label: string }[] = [
    { id: 'all', label: t.allCategories },
    { id: 'vegetables', label: t.categories.vegetables },
    { id: 'fruits', label: t.categories.fruits },
    { id: 'grains', label: t.categories.grains },
    { id: 'spices', label: t.categories.spices },
  ];

  const filteredProduce = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = produce.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.te.toLowerCase().includes(q) ||
        item.variety.en.toLowerCase().includes(q) ||
        item.district.en.toLowerCase().includes(q) ||
        item.village.en.toLowerCase().includes(q) ||
        item.farmerName.en.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.pricePerKg - b.pricePerKg;
      if (sortBy === 'stock_desc') return b.availableKg - a.availableKg;
      return a.name[lang].localeCompare(b.name[lang]);
    });
  }, [produce, searchQuery, selectedCategory, sortBy, lang]);

  const openDetailModal = (item: ProduceItem) => {
    setInspectedItem(item);
    setModalQty(cartQuantities[item.id] || item.minOrderKg);
  };

  return (
    <div className="space-y-8">
      {/* Storefront Hero — Balanced 2-Column Split + Full-Width Trust Strip */}
      <section className="rounded-3xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center gap-5">
            <p className="text-xs md:text-sm font-semibold text-light-primary dark:text-dark-primary">
              {t.heroEyebrow}
            </p>
            <h1 className="font-headline text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface text-balance max-w-xl">
              {t.heroTitle}
            </h1>
            <p className="font-body text-sm md:text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#harvest-catalog"
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                {t.heroPrimaryCta}
              </a>
              <button
                type="button"
                onClick={onGoToMandi}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-sm font-semibold hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[220px] lg:min-h-full bg-light-surface-container dark:bg-dark-surface-container p-3 md:p-4 flex">
            <ProduceImage
              src={SPLASH_HERO_IMAGE}
              alt="Sunlit Indian farmland with a farmer carrying fresh harvest produce"
              fallbackLabel="FarmDirect Regional Harvest"
              className="w-full h-56 lg:h-full object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Full-Width Quantitative Trust Row Below Split */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface-container-lowest dark:bg-dark-surface-container">
          <div className="px-6 py-4 text-sm font-medium text-light-on-surface dark:text-dark-on-surface sm:border-r border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            {t.statFarmers}
          </div>
          <div className="px-6 py-4 text-sm font-medium text-light-primary dark:text-dark-primary border-t sm:border-t-0 sm:border-r border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            {t.statAvgSavings}
          </div>
          <div className="px-6 py-4 text-sm font-medium text-light-on-surface dark:text-dark-on-surface border-t sm:border-t-0 border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            {t.statHarvestWindow}
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section id="harvest-catalog" className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Produce categories"
            className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-xs'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-2 focus:outline-light-primary dark:focus:outline-dark-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="produce-sort"
                className="text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap"
              >
                {t.sortLabel}:
              </label>
              <select
                id="produce-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-sm font-medium text-light-on-surface dark:text-dark-on-surface focus:outline-2 focus:outline-light-primary cursor-pointer"
              >
                <option value="price_asc">{t.sortLowestPrice}</option>
                <option value="stock_desc">{t.sortHighestStock}</option>
                <option value="name_asc">{t.sortName}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Produce Catalog Grid */}
        {filteredProduce.length === 0 ? (
          <div className="rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-10 text-center space-y-3">
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.noProduceMatch}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 min-h-[44px] rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold cursor-pointer"
            >
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProduce.map((item) => {
              const inCartQty = cartQuantities[item.id] || 0;
              const savingsPct = Math.max(
                0,
                Math.round(((item.mandiRetailPricePerKg - item.pricePerKg) / item.mandiRetailPricePerKg) * 100),
              );

              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
                >
                  {/* 4:3 Produce Photography */}
                  <button
                    type="button"
                    onClick={() => openDetailModal(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container dark:bg-dark-surface-container-high text-left cursor-pointer"
                    aria-label={`${t.viewDetails}: ${item.name[lang]}`}
                  >
                    <ProduceImage
                      src={item.imageUrl}
                      alt={item.name[lang]}
                      fallbackLabel={item.name[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      {/* Clean unboxed metadata kicker — Zero-Pill Discipline */}
                      <div className="flex items-center gap-1.5 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        <span>{item.village[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.district[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-light-primary dark:text-dark-primary">
                          {t.grades[item.grade]}
                        </span>
                      </div>

                      {/* Title & Variety */}
                      <div>
                        <button
                          type="button"
                          onClick={() => openDetailModal(item)}
                          className="text-left font-headline text-lg font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
                        >
                          {item.name[lang]}
                        </button>
                        <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                          {item.variety[lang]}
                        </p>
                      </div>

                      {/* Farmer & Stock line */}
                      <div className="pt-1 flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                        <span className="truncate pr-2">
                          {t.farmerLabel}: {item.farmerName[lang]}
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {item.availableKg} kg {t.inStock}
                        </span>
                      </div>
                    </div>

                    {/* Price Baseline & Basket Controls */}
                    <div className="space-y-3 pt-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono tabular-nums text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
                            ₹{item.pricePerKg}
                            <span className="text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {t.perKg}
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-xs line-through text-light-outline dark:text-dark-outline">
                            ₹{item.mandiRetailPricePerKg}
                          </span>
                        </div>
                        {savingsPct > 0 ? (
                          <span className="text-xs font-semibold text-success dark:text-dark-primary font-mono tabular-nums">
                            {t.saveDirect} {savingsPct}%
                          </span>
                        ) : null}
                      </div>

                      {inCartQty > 0 ? (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-light-primary dark:border-dark-primary bg-light-surface-variant/50 dark:bg-dark-surface-container-high p-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCartQty(
                                item.id,
                                inCartQty <= item.minOrderKg ? 0 : inCartQty - item.minOrderKg,
                              )
                            }
                            aria-label="Decrease quantity"
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container text-light-primary dark:text-dark-primary cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-mono tabular-nums text-sm font-semibold text-light-primary dark:text-dark-primary">
                            {inCartQty} kg · {t.addedToBasket}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCartQty(
                                item.id,
                                Math.min(item.availableKg, inCartQty + item.minOrderKg),
                              )
                            }
                            aria-label="Increase quantity"
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container text-light-primary dark:text-dark-primary cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item.id, item.minOrderKg)}
                          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition-all duration-150 cursor-pointer"
                        >
                          {t.addToBasket} ({item.minOrderKg} kg+)
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Produce Detail Modal */}
      {inspectedItem ? (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-xs p-0 md:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <div className="w-full max-w-2xl rounded-t-3xl md:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
              <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {inspectedItem.harvestedLabel[lang]} · {t.grades[inspectedItem.grade]}
              </div>
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                aria-label={t.close}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-light-surface-container dark:bg-dark-surface-container-high">
                  <ProduceImage
                    src={inspectedItem.imageUrl}
                    alt={inspectedItem.name[lang]}
                    fallbackLabel={inspectedItem.name[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h2
                    id="detail-modal-title"
                    className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface"
                  >
                    {inspectedItem.name[lang]}
                  </h2>
                  <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {inspectedItem.variety[lang]}
                  </p>

                  <div className="pt-2 flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-2xl font-bold text-light-primary dark:text-dark-primary">
                      ₹{inspectedItem.pricePerKg}
                      {t.perKg}
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono tabular-nums">
                      {t.mandiRetail}: ₹{inspectedItem.mandiRetailPricePerKg}
                      {t.perKg}
                    </span>
                  </div>

                  <div className="pt-2 space-y-1.5 text-sm border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                    <div className="flex justify-between gap-2">
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.farmerLabel}
                      </span>
                      <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                        {inspectedItem.farmerName[lang]}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.harvestOrigin}
                      </span>
                      <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                        {inspectedItem.village[lang]}, {inspectedItem.district[lang]}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.inStock}
                      </span>
                      <span className="font-mono tabular-nums font-medium text-light-on-surface dark:text-dark-on-surface">
                        {inspectedItem.availableKg} kg ({t.minOrder}: {inspectedItem.minOrderKg} kg)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 space-y-1">
                <p className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.qualityNotes}
                </p>
                <p className="text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                  {inspectedItem.description[lang]}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.quantityKg}
                </span>
                <div className="flex items-center gap-1 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-1">
                  <button
                    type="button"
                    onClick={() =>
                      setModalQty((q) => Math.max(inspectedItem.minOrderKg, q - inspectedItem.minOrderKg))
                    }
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
                    aria-label="Decrease lot quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono tabular-nums text-sm font-semibold px-3">
                    {modalQty} kg
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setModalQty((q) => Math.min(inspectedItem.availableKg, q + inspectedItem.minOrderKg))
                    }
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
                    aria-label="Increase lot quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onUpdateCartQty(inspectedItem.id, modalQty);
                  setInspectedItem(null);
                }}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                {t.addToBasket} · ₹{(modalQty * inspectedItem.pricePerKg).toLocaleString('en-IN')}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
