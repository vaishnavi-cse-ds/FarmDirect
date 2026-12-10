import { CheckCircle2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import type { Language, MandiRate, ProduceCategory, ProduceItem, QualityGrade } from '../types/farmdirect';
import { ProduceImage } from './ProduceImage';

interface SellHarvestViewProps {
  lang: Language;
  mandiRates: MandiRate[];
  userListings: ProduceItem[];
  onCreateListing: (item: ProduceItem) => void;
  onRemoveListing: (id: string) => void;
}

const CATEGORY_DEFAULT_IMAGE: Record<ProduceCategory, string> = {
  vegetables: '/src/assets/images/produce_tomatoes_1796881043649.jpg',
  fruits: '/src/assets/images/produce_mangoes_1796881043886.jpg',
  grains: '/src/assets/images/produce_rice_1796881047766.jpg',
  spices: '/src/assets/images/produce_turmeric_1796881046838.jpg',
};

export function SellHarvestView({
  lang,
  mandiRates,
  userListings,
  onCreateListing,
  onRemoveListing,
}: SellHarvestViewProps) {
  const t = TRANSLATIONS[lang];

  const [cropNameEn, setCropNameEn] = useState('');
  const [cropNameTe, setCropNameTe] = useState('');
  const [variety, setVariety] = useState('');
  const [category, setCategory] = useState<ProduceCategory>('vegetables');
  const [grade, setGrade] = useState<QualityGrade>('Grade A');
  const [pricePerKg, setPricePerKg] = useState('32');
  const [availableKg, setAvailableKg] = useState('250');
  const [minOrderKg, setMinOrderKg] = useState('10');
  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [village, setVillage] = useState('');
  const [description, setDescription] = useState('');
  const [publishedBanner, setPublishedBanner] = useState(false);

  const benchmarkRate = mandiRates.find((r) => r.category === category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(pricePerKg) || 25);
    const numericStock = Math.max(1, Number(availableKg) || 100);
    const numericMin = Math.max(1, Math.min(numericStock, Number(minOrderKg) || 5));

    const newLot: ProduceItem = {
      id: `user-lot-${Date.now()}`,
      name: {
        en: cropNameEn.trim(),
        te: cropNameTe.trim() || cropNameEn.trim(),
      },
      variety: {
        en: variety.trim() || 'Farm Fresh Lot',
        te: variety.trim() || 'తాజా పంట',
      },
      category,
      pricePerKg: numericPrice,
      mandiRetailPricePerKg: Math.round(numericPrice * 1.28),
      unitLabel: { en: 'kg', te: 'కిలో' },
      minOrderKg: numericMin,
      availableKg: numericStock,
      farmerName: {
        en: farmerName.trim(),
        te: farmerName.trim(),
      },
      farmerPhone: phone.trim() || '+91 90000 00000',
      district: { en: district.trim() || 'Guntur', te: district.trim() || 'గుంటూరు' },
      village: { en: village.trim() || 'Local Farm', te: village.trim() || 'గ్రామ పొలం' },
      harvestedLabel: { en: 'Listed Today', te: 'ఈ రోజు నమోదైనది' },
      grade,
      description: {
        en:
          description.trim() ||
          'Direct farm-gate harvest lot ready for regional dispatch or hub collection.',
        te:
          description.trim() ||
          'నేరుగా పొలం నుండి రవాణా లేదా మండి హబ్ పికప్‌కు సిద్ధంగా ఉన్న పంట.',
      },
      imageUrl: CATEGORY_DEFAULT_IMAGE[category],
      isUserListing: true,
    };

    onCreateListing(newLot);
    setCropNameEn('');
    setCropNameTe('');
    setVariety('');
    setDescription('');
    setPublishedBanner(true);
    window.setTimeout(() => setPublishedBanner(false), 4500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Publish Form */}
      <section className="lg:col-span-7 rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-6 md:p-8 space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
            {t.sellTitle}
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.sellSubtitle}
          </p>
        </div>

        {publishedBanner ? (
          <div className="flex items-center gap-2.5 rounded-xl border border-success/30 bg-light-surface-variant/70 dark:bg-dark-surface-container-high px-4 py-3 text-sm font-medium text-light-primary dark:text-dark-primary">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.listingPublished}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.cropNameEnLabel} *
              </span>
              <input
                type="text"
                required
                value={cropNameEn}
                onChange={(e) => setCropNameEn(e.target.value)}
                placeholder="e.g. Organic Green Chilies"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.cropNameTeLabel}
              </span>
              <input
                type="text"
                value={cropNameTe}
                onChange={(e) => setCropNameTe(e.target.value)}
                placeholder="ఉదా. సేంద్రీయ పచ్చి మిర్చి"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.categoryLabel}
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProduceCategory)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary cursor-pointer"
              >
                <option value="vegetables">{t.categories.vegetables}</option>
                <option value="fruits">{t.categories.fruits}</option>
                <option value="grains">{t.categories.grains}</option>
                <option value="spices">{t.categories.spices}</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.gradeLabel}
              </span>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value as QualityGrade)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary cursor-pointer"
              >
                <option value="Grade A">{t.grades['Grade A']}</option>
                <option value="Organic">{t.grades.Organic}</option>
                <option value="Export Quality">{t.grades['Export Quality']}</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.varietyLabel}
              </span>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder="e.g. G4 Sannam"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>
          </div>

          {benchmarkRate ? (
            <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.mandiBenchmarkHint}: {benchmarkRate.crop[lang]} ({benchmarkRate.marketYard[lang]})
              </span>
              <span className="font-mono tabular-nums font-semibold text-light-primary dark:text-dark-primary">
                ₹{Math.round(benchmarkRate.modalPriceQuintal / 100)}
                {t.perKg} (₹{benchmarkRate.modalPriceQuintal.toLocaleString('en-IN')}
                {t.quintalUnit})
              </span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.pricePerKgLabel} *
              </span>
              <input
                type="number"
                min={1}
                required
                value={pricePerKg}
                onChange={(e) => setPricePerKg(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono tabular-nums text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.availableKgLabel} *
              </span>
              <input
                type="number"
                min={1}
                required
                value={availableKg}
                onChange={(e) => setAvailableKg(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono tabular-nums text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.minOrderKgLabel}
              </span>
              <input
                type="number"
                min={1}
                value={minOrderKg}
                onChange={(e) => setMinOrderKg(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono tabular-nums text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.farmerNameLabel} *
              </span>
              <input
                type="text"
                required
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                placeholder="e.g. Koteswara Rao"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.phoneLabel} *
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98480 12345"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.districtLabel} *
              </span>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Guntur"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.villageLabel} *
              </span>
              <input
                type="text"
                required
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="e.g. Tenali"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.descriptionLabel}
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Harvest time, moisture level, crate packaging..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
          >
            {t.publishListing}
          </button>
        </form>
      </section>

      {/* Right: Farmer's Active Lots */}
      <aside className="lg:col-span-5 rounded-2xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container p-6 space-y-4">
        <h2 className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {t.myActiveListings}
        </h2>

        {userListings.length === 0 ? (
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant py-6">
            {t.noUserListings}
          </p>
        ) : (
          <div className="divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
            {userListings.map((lot) => (
              <div key={lot.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5">
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-light-surface-container dark:bg-dark-surface-container-high">
                  <ProduceImage
                    src={lot.imageUrl}
                    alt={lot.name[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                    {lot.name[lang]}
                  </div>
                  <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {lot.village[lang]}, {lot.district[lang]} ·{' '}
                    <span className="font-mono tabular-nums font-semibold text-light-primary dark:text-dark-primary">
                      ₹{lot.pricePerKg}
                      {t.perKg}
                    </span>{' '}
                    · <span className="font-mono tabular-nums">{lot.availableKg} kg</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveListing(lot.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-light-error dark:text-dark-error hover:underline pt-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.removeListing}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
