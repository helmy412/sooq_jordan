'use client';

import { Suspense, useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type {
  GovernorateWithLocations,
  VehicleBrandWithModels,
  CategoryItem,
} from '@/services/api';
import { fetchLatestAdsFromApi } from '@/services/ads';
import { fetchGovernoratesFromApi, fetchVehicleBrandsFromApi } from '@/services/api';

export interface JordanianAdCardItem {
  id: string;
  referenceNumber: string;
  title: string;
  priceJod: number;
  categorySlug: string;
  categoryNameAr: string;
  governorateSlug: string;
  governorateNameAr: string;
  locationNameAr: string;
  publishedAtLabel: string;
  isFeatured: boolean;
  imageUrl?: string;
  sellerName: string;
  sellerPhone?: string;
  sellerEmail?: string;
  allowWhatsapp: boolean;
  vehicle?: {
    brandSlug: string;
    brandNameAr: string;
    modelSlug: string;
    modelNameAr: string;
    year: number;
    fuelTypeAr: string;
    transmissionAr: string;
    originAr: string;
    customsStatusAr: string;
    mileageKm: number;
  };
}

interface MarketplaceExplorerProps {
  governorates: GovernorateWithLocations[];
  brands: VehicleBrandWithModels[];
  categories: CategoryItem[];
}

const emptySearch = {
  query: '',
  governorate: 'ALL',
  location: 'ALL',
  brand: 'ALL',
  model: 'ALL',
  fuel: 'ALL',
  maxPrice: '',
};

function ListingUrlFilters({ apply }: { apply: (category: string, governorate: string) => void }) {
  const query = useSearchParams();
  const category = query.get('category') ?? 'ALL';
  const governorate = query.get('governorate') ?? 'ALL';
  useEffect(() => apply(category, governorate), [apply, category, governorate]);
  return null;
}

export function MarketplaceExplorer({
  governorates: initialGovernorates,
  brands: initialBrands,
  categories,
}: MarketplaceExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedGovernorateSlug, setSelectedGovernorateSlug] = useState('ALL');
  const [selectedLocationName, setSelectedLocationName] = useState<string>('ALL');
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('ALL');
  const [selectedModelSlug, setSelectedModelSlug] = useState<string>('ALL');
  const [selectedFuelAr, setSelectedFuelAr] = useState<string>('ALL');
  const [maxPriceJod, setMaxPriceJod] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState(emptySearch);

  // Public listings come only from the real ads API.
  const [apiAds, setApiAds] = useState<JordanianAdCardItem[]>([]);
  const [apiSource, setApiSource] = useState<'loading' | 'available' | 'unavailable'>('loading');
  const [governorates, setGovernorates] = useState(initialGovernorates);
  const [brands, setBrands] = useState(initialBrands);

  const applyUrlFilters = useCallback((category: string, governorate: string) => {
    setSelectedCategory(categories.some(item => item.slug === category) ? category : 'ALL');
    const selectedGovernorate = initialGovernorates.some(item => item.slug === governorate) ? governorate : 'ALL';
    setSelectedGovernorateSlug(selectedGovernorate);
    setSelectedLocationName('ALL');
    setAppliedSearch(current => ({ ...current, governorate: selectedGovernorate, location: 'ALL' }));
  }, [categories, initialGovernorates]);

  useEffect(() => {
    let active = true;
    fetchLatestAdsFromApi(24)
      .then((ads) => {
        if (!active) return;
        setApiAds(ads);
        setApiSource('available');
      })
      .catch(() => {
        if (active) setApiSource('unavailable');
      });
    return () => {
      active = false;
    };
  }, []);

  const [loadLocations, setLoadLocations] = useState(false);
  const [loadVehicleModels, setLoadVehicleModels] = useState(false);
  const needsLocations = loadLocations || selectedGovernorateSlug !== 'ALL';

  useEffect(() => {
    if (!needsLocations) return;
    let active = true;
    void fetchGovernoratesFromApi().then(data => { if (active) setGovernorates(data); });
    return () => { active = false; };
  }, [needsLocations]);

  useEffect(() => {
    if (!loadVehicleModels) return;
    let active = true;
    void fetchVehicleBrandsFromApi().then(data => { if (active) setBrands(data); });
    return () => { active = false; };
  }, [loadVehicleModels]);

  const allAds = apiAds;

  // Cascading Governorate -> Cities
  const availableLocations = useMemo(() => {
    if (selectedGovernorateSlug === 'ALL') return [];
    const gov = governorates.find((g) => g.slug === selectedGovernorateSlug);
    return gov ? gov.locations : [];
  }, [governorates, selectedGovernorateSlug]);

  // Cascading Brand -> Models
  const availableModels = useMemo(() => {
    if (selectedBrandSlug === 'ALL') return [];
    const brand = brands.find((b) => b.slug === selectedBrandSlug);
    return brand ? brand.models : [];
  }, [brands, selectedBrandSlug]);

  const filteredAds = useMemo(() => {
    const { query, governorate, location, brand, model, fuel, maxPrice } = appliedSearch;
    const keyword = query.trim().toLowerCase();
    return allAds.filter((ad) => {
      if (selectedCategory !== 'ALL' && ad.categorySlug !== selectedCategory) return false;
      if (governorate !== 'ALL' && ad.governorateSlug !== governorate) return false;
      if (location !== 'ALL' && ad.locationNameAr !== location) return false;
      if (brand !== 'ALL' && ad.vehicle?.brandSlug !== brand) return false;
      if (model !== 'ALL' && ad.vehicle?.modelSlug !== model) return false;
      if (fuel !== 'ALL' && ad.vehicle?.fuelTypeAr !== fuel) return false;
      if (maxPrice && ad.priceJod > Number(maxPrice)) return false;
      return !keyword || ad.title.toLowerCase().includes(keyword) || ad.locationNameAr.toLowerCase().includes(keyword);
    });
  }, [appliedSearch, selectedCategory, allAds]);

  return (
    <div className="space-y-10">
      <Suspense fallback={null}><ListingUrlFilters apply={applyUrlFilters} /></Suspense>
      {/* Advanced Search & Jordanian Filter Bar */}
      <form
        aria-label="البحث في الإعلانات"
        className="card-surface p-6 bg-surface border border-line"
        onSubmit={event => {
          event.preventDefault();
          setAppliedSearch({
            query: searchQuery,
            governorate: selectedGovernorateSlug,
            location: selectedLocationName,
            brand: selectedBrandSlug,
            model: selectedModelSlug,
            fuel: selectedFuelAr,
            maxPrice: maxPriceJod,
          });
          document.getElementById('vehicles')?.scrollIntoView({ block: 'start' });
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-brand-700">
              محرك البحث الأردني المتقدم (حسب المحافظة، المدينة، الماركة والموديل)
            </h2>
            <p className="text-xs text-muted">
              جميع الأسعار بالدينار الأردني (د.أ) · اختر المحافظة أولاً لتظهر المدن والمناطق التابعة لها
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
              setSelectedGovernorateSlug('ALL');
              setSelectedLocationName('ALL');
              setSelectedBrandSlug('ALL');
              setSelectedModelSlug('ALL');
              setSelectedFuelAr('ALL');
              setMaxPriceJod('');
              setAppliedSearch(emptySearch);
            }}
            className="text-xs font-semibold text-brand-500 hover:text-brand-700 self-start md:self-auto"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Keyword Search */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-content mb-1">
              ابحث عن سيارة، عقار، أو منتج في الأردن
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="مثال: كيا نيرو 2022، BYD Atto 3، شقة في الجبيهة..."
              className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Governorate Select (12 Jordanian Governorates) */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              المحافظة الأردنية (12 محافظة)
            </label>
            <select
              value={selectedGovernorateSlug}
              onFocus={() => setLoadLocations(true)}
              onChange={(e) => {
                setSelectedGovernorateSlug(e.target.value);
                setSelectedLocationName('ALL');
              }}
              className="w-full rounded-xl border border-line bg-page px-3 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="ALL">جميع محافظات المملكة</option>
              {governorates.map((gov) => (
                <option key={gov.id} value={gov.slug}>
                  محافظة {gov.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* Dependent City/District Select */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              المدينة / اللواء / المنطقة
            </label>
            <select
              value={selectedLocationName}
              onChange={(e) => setSelectedLocationName(e.target.value)}
              disabled={selectedGovernorateSlug === 'ALL'}
              className="w-full rounded-xl border border-line bg-page px-3 py-2.5 text-sm disabled:opacity-50 focus:outline-none focus:border-brand-500"
            >
              <option value="ALL">
                {selectedGovernorateSlug === 'ALL'
                  ? 'اختر المحافظة أولاً'
                  : 'جميع المدن والمناطق التابعة'}
              </option>
              {availableLocations.map((loc) => (
                <option key={loc.id} value={loc.nameAr}>
                  {loc.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* Vehicle Brand Select */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              ماركة السيارة
            </label>
            <select
              value={selectedBrandSlug}
              onFocus={() => setLoadVehicleModels(true)}
              onChange={(e) => {
                setSelectedBrandSlug(e.target.value);
                setSelectedModelSlug('ALL');
              }}
              className="w-full rounded-xl border border-line bg-page px-3 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="ALL">جميع الماركات (هيونداي، كيا، تويوتا...)</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.slug}>
                  {brand.nameAr} ({brand.nameEn})
                </option>
              ))}
            </select>
          </div>

          {/* Dependent Vehicle Model Select */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              موديل السيارة (مرتبط بالماركة)
            </label>
            <select
              value={selectedModelSlug}
              onChange={(e) => setSelectedModelSlug(e.target.value)}
              disabled={selectedBrandSlug === 'ALL'}
              className="w-full rounded-xl border border-line bg-page px-3 py-2.5 text-sm disabled:opacity-50 focus:outline-none focus:border-brand-500"
            >
              <option value="ALL">
                {selectedBrandSlug === 'ALL' ? 'اختر ماركة السيارة أولاً' : 'جميع الموديلات'}
              </option>
              {availableModels.map((mod) => (
                <option key={mod.id} value={mod.slug}>
                  {mod.nameAr} ({mod.nameEn})
                </option>
              ))}
            </select>
          </div>

          {/* Fuel Type Filter */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              نوع الوقود في السوق الأردني
            </label>
            <select
              value={selectedFuelAr}
              onChange={(e) => setSelectedFuelAr(e.target.value)}
              className="w-full rounded-xl border border-line bg-page px-3 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="ALL">الكل (هايبرد، كهرباء، بنزين، ديزل)</option>
              <option value="هايبرد">هايبرد (Hybrid)</option>
              <option value="كهرباء">كهرباء (Electric)</option>
              <option value="بنزين">بنزين (Petrol)</option>
              <option value="ديزل">ديزل (Diesel)</option>
            </select>
          </div>

          {/* Max Price in JOD */}
          <div>
            <label className="block text-xs font-bold text-content mb-1">
              السعر الأعلى بالدينار الأردني (د.أ)
            </label>
            <input
              type="number"
              value={maxPriceJod}
              onChange={(e) => setMaxPriceJod(e.target.value)}
              placeholder="مثال: 20000 د.أ"
              className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>
        <div className="mt-5">
          <button type="submit" className="w-full rounded-xl bg-brand-700 px-8 py-2.5 text-sm font-extrabold text-white hover:bg-brand-800 sm:w-auto">
            بحث
          </button>
        </div>
      </form>

      {/* 12 Official Categories Strip */}
      <section id="categories" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-content">
            أقسام سوق الأردن الرئيسية (12 قسماً)
          </h2>
          <span className="text-xs font-semibold text-muted">
            اختر القسم لتصفية الإعلانات مباشرة
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCategory(isSelected ? 'ALL' : cat.slug)
                }
                className={`card-surface p-3.5 text-right flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'border-brand-700 bg-brand-50 ring-2 ring-brand-700/20'
                    : 'hover:border-brand-500'
                }`}
              >
                <span className="text-2xl mb-2">{cat.icon}</span>
                <div>
                  <div className="text-sm font-bold text-content">{cat.nameAr}</div>
                  <div className="text-[11px] text-muted">{cat.nameEn}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Listings Grid */}
      <section id="vehicles" className="scroll-mt-32 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-content">
              أحدث الإعلانات في الأردن ({filteredAds.length} إعلان)
            </h2>
            <p className="text-xs text-muted">
              {apiSource === 'loading'
                ? 'جاري تحميل الإعلانات...'
                : apiSource === 'unavailable'
                  ? 'تعذر تحميل الإعلانات حالياً. يرجى المحاولة لاحقاً.'
                  : 'الأسعار بالدينار الأردني (د.أ)'}
            </p>
          </div>
        </div>

        {apiSource === 'available' && filteredAds.length === 0 ? (
          <p className="rounded-xl border border-line bg-surface p-6 text-center text-muted">
            لا توجد إعلانات متاحة حالياً.
          </p>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAds.map((ad) => (
            <article
              key={ad.id}
              className={`card-surface p-5 flex flex-col justify-between ${
                ad.isFeatured ? 'card-premium bg-surface' : 'bg-surface'
              }`}
            >
              <div>
                {/* Listing Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ad.imageUrl ?? '/media/p_276724.jpg'}
                  alt={ad.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 object-cover rounded-xl border border-line mb-3 bg-surface-secondary"
                />

                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-brand-50 text-brand-700">
                    {ad.categoryNameAr}
                  </span>

                  {ad.isFeatured ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-extrabold bg-premium-soft text-premium-dark border border-premium">
                      ★ إعلان مميز
                    </span>
                  ) : (
                    <span className="text-xs text-muted">{ad.referenceNumber}</span>
                  )}
                </div>

                {/* Ad Title */}
                <Link
                  href={`/ads/${ad.id}`}
                  prefetch={false}
                  className="block text-base font-extrabold text-content mb-2 leading-snug hover:text-brand-700 transition-colors"
                >
                  {ad.title}
                </Link>

                {/* Price in JOD (Royal Navy) */}
                <div className="text-2xl font-extrabold text-brand-700 mb-3">
                  {ad.priceJod.toLocaleString('ar-JO')} د.أ
                </div>

                {/* Vehicle Specs Tags if applicable */}
                {ad.vehicle && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">
                      {ad.vehicle.brandNameAr} · {ad.vehicle.modelNameAr}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">
                      سنة {ad.vehicle.year}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">
                      {ad.vehicle.fuelTypeAr}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">
                      {ad.vehicle.originAr}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-50 text-brand-700">
                      {ad.vehicle.customsStatusAr}
                    </span>
                  </div>
                )}
              </div>

              {/* Footer Info: Governorate, City, Date & Contact */}
              <div className="pt-3 border-t border-line space-y-3">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-bold text-content">
                    📍 {ad.governorateNameAr} · {ad.locationNameAr}
                  </span>
                  <span>{ad.publishedAtLabel}</span>
                </div>

                <Link
                  href={`/ads/${ad.id}`}
                  prefetch={false}
                  className="block w-full text-center py-2.5 px-3 rounded-xl text-xs font-extrabold bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-500/30 transition-colors"
                >
                  عرض تفاصيل الإعلان ←
                </Link>

                <div className="flex items-center gap-2">
                  {ad.sellerEmail && (
                    <a
                      href={`mailto:${ad.sellerEmail}`}
                      className="flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
                    >
                      راسل المعلن بالبريد
                    </a>
                  )}
                  {ad.sellerPhone && <a
                    href={`tel:${ad.sellerPhone}`}
                    className="flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
                  >
                    اتصال ({ad.sellerPhone})
                  </a>}
                  {ad.sellerPhone && ad.allowWhatsapp && (
                    <a
                      href={`https://wa.me/${ad.sellerPhone.replace('+', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2 px-3 rounded-xl text-xs font-bold bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-500/30 transition-colors"
                    >
                      واتساب
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
