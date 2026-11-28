'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import type {
  GovernorateWithLocations,
  VehicleBrandWithModels,
  CategoryItem,
} from '@/services/api';
import { fetchLatestAdsFromApi } from '@/services/ads';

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
  sellerPhone: string;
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

const SAMPLE_IMAGES: Record<string, string> = {
  'ad-jo-101': '/media/p_170811.jpg',
  'ad-jo-102': '/media/p_3802510.jpg',
  'ad-jo-103': '/media/p_210019.jpg',
  'ad-jo-104': '/media/p_170811.jpg',
  'ad-jo-105': '/media/p_6588599.jpg',
  'ad-jo-106': '/media/p_3802510.jpg',
};

export const SAMPLE_JORDANIAN_ADS: JordanianAdCardItem[] = [
  {
    id: 'ad-jo-101',
    referenceNumber: 'SJ-2026-101',
    title: 'كيا نيرو 2022 هايبرد فحص كامل 7 جيد جمرك جديد',
    priceJod: 15000,
    categorySlug: 'cars-vehicles',
    categoryNameAr: 'السيارات والمركبات',
    governorateSlug: 'irbid',
    governorateNameAr: 'إربد',
    locationNameAr: 'إربد (المدينة)',
    publishedAtLabel: 'منذ ساعتين',
    isFeatured: true,
    sellerName: 'معرض الشمال للسيارات',
    sellerPhone: '+962795551234',
    allowWhatsapp: true,
    vehicle: {
      brandSlug: 'kia',
      brandNameAr: 'كيا',
      modelSlug: 'kia-niro',
      modelNameAr: 'نيرو',
      year: 2022,
      fuelTypeAr: 'هايبرد',
      transmissionAr: 'أوتوماتيك',
      originAr: 'وارد كوري',
      customsStatusAr: 'جمرك أردني (مرخصة)',
      mileageKm: 42000,
    },
  },
  {
    id: 'ad-jo-102',
    referenceNumber: 'SJ-2026-102',
    title: 'بي واي دي أتو 3 (BYD Atto 3) 2024 كهرباء كاملة الإضافات',
    priceJod: 18500,
    categorySlug: 'cars-vehicles',
    categoryNameAr: 'السيارات والمركبات',
    governorateSlug: 'amman',
    governorateNameAr: 'عمّان',
    locationNameAr: 'خلدا',
    publishedAtLabel: 'منذ 3 ساعات',
    isFeatured: true,
    sellerName: 'أبو زيد للسيارات الكهربائية',
    sellerPhone: '+962798887766',
    allowWhatsapp: true,
    vehicle: {
      brandSlug: 'byd',
      brandNameAr: 'بي واي دي',
      modelSlug: 'byd-atto-3',
      modelNameAr: 'أتو 3 (Atto 3)',
      year: 2024,
      fuelTypeAr: 'كهرباء',
      transmissionAr: 'أوتوماتيك',
      originAr: 'وكالة الأردن (محلي)',
      customsStatusAr: 'جمرك أردني (مرخصة)',
      mileageKm: 11000,
    },
  },
  {
    id: 'ad-jo-103',
    referenceNumber: 'SJ-2026-103',
    title: 'هيونداي أفانتي 2020 وارد كوري المنطقة الحرة الزرقاء',
    priceJod: 11800,
    categorySlug: 'cars-vehicles',
    categoryNameAr: 'السيارات والمركبات',
    governorateSlug: 'zarqa',
    governorateNameAr: 'الزرقاء',
    locationNameAr: 'المنطقة الحرة - الزرقاء',
    publishedAtLabel: 'منذ 5 ساعات',
    isFeatured: false,
    sellerName: 'شركة الحرة لتجارة السيارات',
    sellerPhone: '+962786665544',
    allowWhatsapp: true,
    vehicle: {
      brandSlug: 'hyundai',
      brandNameAr: 'هيونداي',
      modelSlug: 'hyundai-avante',
      modelNameAr: 'أفانتي',
      year: 2020,
      fuelTypeAr: 'بنزين',
      transmissionAr: 'أوتوماتيك',
      originAr: 'وارد كوري',
      customsStatusAr: 'حرة (جمرك غير مدفوع)',
      mileageKm: 68000,
    },
  },
  {
    id: 'ad-jo-104',
    referenceNumber: 'SJ-2026-104',
    title: 'تويوتا كامري 2021 هايبرد وارد أمريكي فحص كامل',
    priceJod: 17200,
    categorySlug: 'cars-vehicles',
    categoryNameAr: 'السيارات والمركبات',
    governorateSlug: 'amman',
    governorateNameAr: 'عمّان',
    locationNameAr: 'تلاع العلي',
    publishedAtLabel: 'منذ يوم',
    isFeatured: false,
    sellerName: 'محمد العجارمة',
    sellerPhone: '+962779998877',
    allowWhatsapp: true,
    vehicle: {
      brandSlug: 'toyota',
      brandNameAr: 'تويوتا',
      modelSlug: 'toyota-camry',
      modelNameAr: 'كامري',
      year: 2021,
      fuelTypeAr: 'هايبرد',
      transmissionAr: 'أوتوماتيك',
      originAr: 'وارد أمريكي',
      customsStatusAr: 'جمرك أردني (مرخصة)',
      mileageKm: 54000,
    },
  },
  {
    id: 'ad-jo-105',
    referenceNumber: 'SJ-2026-105',
    title: 'شقة طابقية للبيع 185 متر في الجبيهة إطلالة مميزة',
    priceJod: 78000,
    categorySlug: 'real-estate',
    categoryNameAr: 'العقارات والأراضي',
    governorateSlug: 'amman',
    governorateNameAr: 'عمّان',
    locationNameAr: 'الجبيهة',
    publishedAtLabel: 'منذ يوم',
    isFeatured: true,
    sellerName: 'المهندس طارق العقاري',
    sellerPhone: '+962791112233',
    allowWhatsapp: true,
  },
  {
    id: 'ad-jo-106',
    referenceNumber: 'SJ-2026-106',
    title: 'فولكسفاغن ID.4 Crozz موديل 2023 بطارية كبيرة',
    priceJod: 19900,
    categorySlug: 'cars-vehicles',
    categoryNameAr: 'السيارات والمركبات',
    governorateSlug: 'balqa',
    governorateNameAr: 'البلقاء',
    locationNameAr: 'السلط',
    publishedAtLabel: 'منذ يومين',
    isFeatured: false,
    sellerName: 'عمر النسور',
    sellerPhone: '+962793334455',
    allowWhatsapp: true,
    vehicle: {
      brandSlug: 'volkswagen',
      brandNameAr: 'فولكسفاغن',
      modelSlug: 'vw-id4',
      modelNameAr: 'ID.4',
      year: 2023,
      fuelTypeAr: 'كهرباء',
      transmissionAr: 'أوتوماتيك',
      originAr: 'أخرى',
      customsStatusAr: 'جمرك أردني (مرخصة)',
      mileageKm: 19000,
    },
  },
];

interface MarketplaceExplorerProps {
  governorates: GovernorateWithLocations[];
  brands: VehicleBrandWithModels[];
  categories: CategoryItem[];
}

export function MarketplaceExplorer({
  governorates,
  brands,
  categories,
}: MarketplaceExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedGovernorateSlug, setSelectedGovernorateSlug] = useState<string>('ALL');
  const [selectedLocationName, setSelectedLocationName] = useState<string>('ALL');
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('ALL');
  const [selectedModelSlug, setSelectedModelSlug] = useState<string>('ALL');
  const [selectedFuelAr, setSelectedFuelAr] = useState<string>('ALL');
  const [maxPriceJod, setMaxPriceJod] = useState<string>('');

  // Real ads from PostgreSQL via NestJS REST API; sample data is only a fallback.
  const [apiAds, setApiAds] = useState<JordanianAdCardItem[]>([]);
  const [apiSource, setApiSource] = useState<'loading' | 'database' | 'sample'>('loading');

  useEffect(() => {
    let active = true;
    fetchLatestAdsFromApi(24)
      .then((ads) => {
        if (!active) return;
        if (ads.length > 0) {
          setApiAds(ads);
          setApiSource('database');
        } else {
          setApiSource('sample');
        }
      })
      .catch(() => {
        if (active) setApiSource('sample');
      });
    return () => {
      active = false;
    };
  }, []);

  const allAds = apiSource === 'database' ? apiAds : SAMPLE_JORDANIAN_ADS;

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

  // Instant Client-Side + DB Criteria Filtering
  const filteredAds = useMemo(() => {
    return allAds.filter((ad) => {
      if (selectedCategory !== 'ALL' && ad.categorySlug !== selectedCategory) return false;
      if (selectedGovernorateSlug !== 'ALL' && ad.governorateSlug !== selectedGovernorateSlug)
        return false;
      if (selectedLocationName !== 'ALL' && ad.locationNameAr !== selectedLocationName)
        return false;
      if (selectedBrandSlug !== 'ALL' && ad.vehicle?.brandSlug !== selectedBrandSlug)
        return false;
      if (selectedModelSlug !== 'ALL' && ad.vehicle?.modelSlug !== selectedModelSlug)
        return false;
      if (selectedFuelAr !== 'ALL' && ad.vehicle?.fuelTypeAr !== selectedFuelAr) return false;
      if (maxPriceJod && ad.priceJod > Number(maxPriceJod)) return false;
      if (
        searchQuery.trim() &&
        !ad.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
        !ad.locationNameAr.includes(searchQuery.trim())
      ) {
        return false;
      }
      return true;
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedGovernorateSlug,
    selectedLocationName,
    selectedBrandSlug,
    selectedModelSlug,
    selectedFuelAr,
    maxPriceJod,
    allAds,
  ]);

  return (
    <div className="space-y-10">
      {/* Advanced Search & Jordanian Filter Bar */}
      <section className="card-surface p-6 bg-surface border border-line">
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
      </section>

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
      <section id="vehicles" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-content">
              أحدث الإعلانات في الأردن ({filteredAds.length} إعلان)
            </h2>
            <p className="text-xs text-muted">
              {apiSource === 'database'
                ? '✅ بيانات مباشرة من PostgreSQL عبر NestJS API · الأسعار بالدينار الأردني (د.أ)'
                : apiSource === 'loading'
                  ? 'جاري جلب الإعلانات من قاعدة بيانات سوق الأردن...'
                  : 'إعلانات تجريبية للعرض · شغّل PostgreSQL و NestJS لعرض البيانات الحقيقية'}
            </p>
          </div>
        </div>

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
                  src={ad.imageUrl ?? SAMPLE_IMAGES[ad.id] ?? '/media/p_276724.jpg'}
                  alt={ad.title}
                  loading="lazy"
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
                  className="block w-full text-center py-2.5 px-3 rounded-xl text-xs font-extrabold bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-500/30 transition-colors"
                >
                  عرض تفاصيل الإعلان ←
                </Link>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${ad.sellerPhone}`}
                    className="flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
                  >
                    اتصال ({ad.sellerPhone})
                  </a>
                  {ad.allowWhatsapp && (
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
