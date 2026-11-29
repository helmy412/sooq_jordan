// ============================================================================
// SOOQJORDAN - REAL ADS API CLIENT (JOD / Jordanian localization)
// Maps NestJS/Prisma ad records into the display model used by listing cards.
// ============================================================================

import type { JordanianAdCardItem } from '@/components/MarketplaceExplorer';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

interface ApiAd {
  id: string;
  referenceNumber: string;
  title: string;
  priceJod: string | number;
  isFeatured: boolean;
  publishedAt: string;
  allowWhatsapp: boolean;
  category?: { slug: string; nameAr: string };
  governorate?: { slug: string; nameAr: string };
  location?: { nameAr: string };
  images?: Array<{ imageUrl: string; s3Key?: string }>;
  vehicleListing?: {
    manufacturingYear: number;
    fuelType: string;
    transmission: string;
    importOrigin: string;
    customsStatus: string;
    mileageKm: number;
    brand?: { slug: string; nameAr: string };
    model?: { slug: string; nameAr: string };
  };
}

const FUEL_AR: Record<string, string> = {
  PETROL: 'بنزين',
  DIESEL: 'ديزل',
  HYBRID: 'هايبرد',
  ELECTRIC: 'كهرباء',
  PLUGIN_HYBRID: 'هايبرد قابل للشحن',
};

const TRANSMISSION_AR: Record<string, string> = {
  AUTOMATIC: 'أوتوماتيك',
  MANUAL: 'عادي',
};

const ORIGIN_AR: Record<string, string> = {
  KOREA: 'وارد كوري',
  USA: 'وارد أمريكي',
  GULF: 'وارد خليجي',
  EUROPE: 'وارد أوروبي',
  JAPAN: 'وارد ياباني',
  JORDAN: 'وكالة الأردن (محلي)',
  OTHER: 'أخرى',
};

const CUSTOMS_AR: Record<string, string> = {
  CUSTOMS_PAID: 'جمرك أردني (مرخصة)',
  CUSTOMS_UNPAID: 'حرة (جمرك غير مدفوع)',
  TRANSIT: 'ترانزيت / إدخال مؤقت',
  OTHER: 'أخرى',
};

function relativeTimeArabic(dateIso: string): string {
  const diffMinutes = Math.floor((Date.now() - new Date(dateIso).getTime()) / 60000);
  if (diffMinutes < 1) return 'الآن';
  if (diffMinutes < 60) return `منذ ${diffMinutes} دقيقة`;
  const hours = Math.floor(diffMinutes / 60);
  if (hours < 24) return `منذ ${hours} ساعة`;
  return `منذ ${Math.floor(hours / 24)} يوم`;
}

export function mapApiAdToCard(ad: ApiAd): JordanianAdCardItem {
  return {
    id: ad.id,
    referenceNumber: ad.referenceNumber,
    title: ad.title,
    priceJod: Number(ad.priceJod),
    categorySlug: ad.category?.slug ?? 'miscellaneous',
    categoryNameAr: ad.category?.nameAr ?? 'إعلانات متنوعة',
    governorateSlug: ad.governorate?.slug ?? 'amman',
    governorateNameAr: ad.governorate?.nameAr ?? 'عمّان',
    locationNameAr: ad.location?.nameAr ?? 'الأردن',
    publishedAtLabel: relativeTimeArabic(ad.publishedAt),
    isFeatured: ad.isFeatured,
    imageUrl: ad.images?.[0]?.imageUrl ? resolveImageUrl(ad.images[0].imageUrl) : undefined,
    sellerName: 'معلن من سوق الأردن',
    sellerPhone: '+962791234567',
    allowWhatsapp: ad.allowWhatsapp,
    vehicle: ad.vehicleListing
      ? {
          brandSlug: ad.vehicleListing.brand?.slug ?? '',
          brandNameAr: ad.vehicleListing.brand?.nameAr ?? '',
          modelSlug: ad.vehicleListing.model?.slug ?? '',
          modelNameAr: ad.vehicleListing.model?.nameAr ?? '',
          year: ad.vehicleListing.manufacturingYear,
          fuelTypeAr: FUEL_AR[ad.vehicleListing.fuelType] ?? ad.vehicleListing.fuelType,
          transmissionAr:
            TRANSMISSION_AR[ad.vehicleListing.transmission] ?? ad.vehicleListing.transmission,
          originAr: ORIGIN_AR[ad.vehicleListing.importOrigin] ?? ad.vehicleListing.importOrigin,
          customsStatusAr:
            CUSTOMS_AR[ad.vehicleListing.customsStatus] ?? ad.vehicleListing.customsStatus,
          mileageKm: ad.vehicleListing.mileageKm,
        }
      : undefined,
  };
}

export interface AdDetail {
  id: string;
  referenceNumber: string;
  title: string;
  description: string;
  priceJod: string | number;
  currency: string;
  isFeatured: boolean;
  isNegotiable: boolean;
  adType: string;
  contactPhone: string;
  allowWhatsapp: boolean;
  publishedAt: string;
  viewsCount: number;
  category?: { nameAr: string; nameEn: string; slug: string };
  governorate?: { nameAr: string; nameEn: string; slug: string };
  location?: { nameAr: string; nameEn: string; slug: string };
  user?: {
    id: string;
    fullName: string;
    phone: string;
    avatarUrl: string | null;
    isVerified: boolean;
    whatsappEnabled: boolean;
    governorate?: { nameAr: string };
  };
  images: Array<{ id: string; imageUrl: string; s3Key: string; altText: string | null; isPrimary: boolean }>;
  vehicleListing?: {
    manufacturingYear: number;
    mileageKm: number;
    fuelType: string;
    transmission: string;
    bodyType: string;
    condition: string;
    importOrigin: string;
    customsStatus: string;
    exteriorColor: string | null;
    engineCapacityCc: number | null;
    brand: { nameAr: string; nameEn: string };
    model: { nameAr: string; nameEn: string };
    vehicleCategory?: { nameAr: string } | null;
  } | null;
  realEstate?: {
    propertyType: string;
    purpose: string;
    areaSqm: number;
    bedrooms: number | null;
    bathrooms: number | null;
    isFurnished: boolean;
  } | null;
  /** True when this is one of the built-in demo ads shown without the API. */
  isDemo?: boolean;
}

export function resolveImageUrl(url: string): string {
  if (url.startsWith('http')) return url;
  if (url.startsWith('/uploads/')) return `http://localhost:4000${url}`;
  return url;
}

const SAMPLE_AD_DETAILS: Record<string, AdDetail> = {
  'ad-jo-101': {
    id: 'ad-jo-101',
    referenceNumber: 'SJ-2026-101',
    title: 'كيا نيرو 2022 هايبرد فحص كامل 7 جيد جمرك جديد',
    description:
      'إعلان تجريبي لسيارة كيا نيرو هايبرد موديل 2022. وارد كوري، ناقل حركة أوتوماتيك، وعداد 42,000 كم. حالة الجمرك: جمرك أردني مدفوع. يرجى التحقق من المواصفات والفحص مباشرةً مع البائع قبل الشراء.',
    priceJod: 15000,
    currency: 'JOD',
    isFeatured: true,
    isNegotiable: true,
    adType: 'VEHICLE',
    contactPhone: '+962795551234',
    allowWhatsapp: true,
    publishedAt: '2026-11-29T10:00:00.000Z',
    viewsCount: 0,
    category: { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles' },
    governorate: { nameAr: 'إربد', nameEn: 'Irbid', slug: 'irbid' },
    location: { nameAr: 'إربد (المدينة)', nameEn: 'Irbid City', slug: 'irbid-city' },
    user: {
      id: 'demo-seller-101',
      fullName: 'معرض الشمال للسيارات',
      phone: '+962795551234',
      avatarUrl: null,
      isVerified: false,
      whatsappEnabled: true,
      governorate: { nameAr: 'إربد' },
    },
    images: [{ id: 'demo-image-101', imageUrl: '/media/p_170811.jpg', s3Key: '', altText: 'صورة سيارة كيا نيرو تجريبية', isPrimary: true }],
    vehicleListing: {
      manufacturingYear: 2022,
      mileageKm: 42000,
      fuelType: 'HYBRID',
      transmission: 'AUTOMATIC',
      bodyType: 'SUV',
      condition: 'USED',
      importOrigin: 'KOREA',
      customsStatus: 'CUSTOMS_PAID',
      exteriorColor: null,
      engineCapacityCc: null,
      brand: { nameAr: 'كيا', nameEn: 'Kia' },
      model: { nameAr: 'نيرو', nameEn: 'Niro' },
      vehicleCategory: { nameAr: 'دفع رباعي / كروس أوفر' },
    },
  },
  'ad-jo-102': {
    id: 'ad-jo-102',
    referenceNumber: 'SJ-2026-102',
    title: 'بي واي دي أتو 3 (BYD Atto 3) 2024 كهرباء كاملة الإضافات',
    description: 'إعلان تجريبي لسيارة كهربائية موديل 2024، عداد 11,000 كم، ناقل حركة أوتوماتيك، ومذكور أنها محلية ومدفوعة الجمرك. يرجى التحقق من المواصفات والفحص والبطارية مع البائع.',
    priceJod: 18500,
    currency: 'JOD',
    isFeatured: true,
    isNegotiable: true,
    adType: 'VEHICLE',
    contactPhone: '+962798887766',
    allowWhatsapp: true,
    publishedAt: '2026-11-29T09:00:00.000Z',
    viewsCount: 0,
    category: { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles' },
    governorate: { nameAr: 'عمّان', nameEn: 'Amman', slug: 'amman' },
    location: { nameAr: 'خلدا', nameEn: 'Khalda', slug: 'khalda' },
    user: { id: 'demo-seller-102', fullName: 'أبو زيد للسيارات الكهربائية', phone: '+962798887766', avatarUrl: null, isVerified: false, whatsappEnabled: true, governorate: { nameAr: 'عمّان' } },
    images: [{ id: 'demo-image-102', imageUrl: '/media/p_3802510.jpg', s3Key: '', altText: 'صورة سيارة BYD Atto 3 تجريبية', isPrimary: true }],
    vehicleListing: {
      manufacturingYear: 2024, mileageKm: 11000, fuelType: 'ELECTRIC', transmission: 'AUTOMATIC', bodyType: 'SUV', condition: 'USED', importOrigin: 'JORDAN', customsStatus: 'CUSTOMS_PAID', exteriorColor: null, engineCapacityCc: null,
      brand: { nameAr: 'بي واي دي', nameEn: 'BYD' }, model: { nameAr: 'أتو 3', nameEn: 'Atto 3' }, vehicleCategory: { nameAr: 'دفع رباعي كهربائي' },
    },
  },
  'ad-jo-103': {
    id: 'ad-jo-103',
    referenceNumber: 'SJ-2026-103',
    title: 'هيونداي أفانتي 2020 وارد كوري المنطقة الحرة الزرقاء',
    description: 'إعلان تجريبي لسيارة هيونداي أفانتي موديل 2020، وارد كوري، ناقل حركة أوتوماتيك، وعداد 68,000 كم. السيارة في المنطقة الحرة والجمرك غير مدفوع حسب بيانات الإعلان.',
    priceJod: 11800, currency: 'JOD', isFeatured: false, isNegotiable: true, adType: 'VEHICLE', contactPhone: '+962786665544', allowWhatsapp: true,
    publishedAt: '2026-11-29T07:00:00.000Z', viewsCount: 0,
    category: { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles' }, governorate: { nameAr: 'الزرقاء', nameEn: 'Zarqa', slug: 'zarqa' }, location: { nameAr: 'المنطقة الحرة - الزرقاء', nameEn: 'Zarqa Free Zone', slug: 'zarqa-free-zone' },
    user: { id: 'demo-seller-103', fullName: 'شركة الحرة لتجارة السيارات', phone: '+962786665544', avatarUrl: null, isVerified: false, whatsappEnabled: true, governorate: { nameAr: 'الزرقاء' } },
    images: [{ id: 'demo-image-103', imageUrl: '/media/p_210019.jpg', s3Key: '', altText: 'صورة سيارة هيونداي أفانتي تجريبية', isPrimary: true }],
    vehicleListing: { manufacturingYear: 2020, mileageKm: 68000, fuelType: 'PETROL', transmission: 'AUTOMATIC', bodyType: 'SEDAN', condition: 'USED', importOrigin: 'KOREA', customsStatus: 'CUSTOMS_UNPAID', exteriorColor: null, engineCapacityCc: null, brand: { nameAr: 'هيونداي', nameEn: 'Hyundai' }, model: { nameAr: 'أفانتي', nameEn: 'Avante' }, vehicleCategory: { nameAr: 'سيدان' } },
  },
  'ad-jo-104': {
    id: 'ad-jo-104',
    referenceNumber: 'SJ-2026-104',
    title: 'تويوتا كامري 2021 هايبرد وارد أمريكي فحص كامل',
    description: 'إعلان تجريبي لسيارة تويوتا كامري هايبرد موديل 2021، وارد أمريكي، ناقل حركة أوتوماتيك، وعداد 54,000 كم. يرجى التحقق من حالة السيارة ونتيجة الفحص مع البائع.',
    priceJod: 17200, currency: 'JOD', isFeatured: false, isNegotiable: true, adType: 'VEHICLE', contactPhone: '+962779998877', allowWhatsapp: true,
    publishedAt: '2026-11-28T12:00:00.000Z', viewsCount: 0,
    category: { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles' }, governorate: { nameAr: 'عمّان', nameEn: 'Amman', slug: 'amman' }, location: { nameAr: 'تلاع العلي', nameEn: 'Tla Al Ali', slug: 'tla-al-ali' },
    user: { id: 'demo-seller-104', fullName: 'محمد العجارمة', phone: '+962779998877', avatarUrl: null, isVerified: false, whatsappEnabled: true, governorate: { nameAr: 'عمّان' } },
    images: [{ id: 'demo-image-104', imageUrl: '/media/p_170811.jpg', s3Key: '', altText: 'صورة سيارة تويوتا كامري تجريبية', isPrimary: true }],
    vehicleListing: { manufacturingYear: 2021, mileageKm: 54000, fuelType: 'HYBRID', transmission: 'AUTOMATIC', bodyType: 'SEDAN', condition: 'USED', importOrigin: 'USA', customsStatus: 'CUSTOMS_PAID', exteriorColor: null, engineCapacityCc: null, brand: { nameAr: 'تويوتا', nameEn: 'Toyota' }, model: { nameAr: 'كامري', nameEn: 'Camry' }, vehicleCategory: { nameAr: 'سيدان' } },
  },
  'ad-jo-105': {
    id: 'ad-jo-105', referenceNumber: 'SJ-2026-105', title: 'شقة طابقية للبيع 185 متر في الجبيهة إطلالة مميزة',
    description: 'إعلان تجريبي لشقة طابقية للبيع في الجبيهة بمساحة 185 م². يرجى التواصل مع المعلن للتحقق من تفاصيل العقار والسعر.',
    priceJod: 78000, currency: 'JOD', isFeatured: true, isNegotiable: true, adType: 'REAL_ESTATE', contactPhone: '+962791112233', allowWhatsapp: true,
    publishedAt: '2026-11-28T10:00:00.000Z', viewsCount: 0,
    category: { nameAr: 'العقارات والأراضي', nameEn: 'Real Estate', slug: 'real-estate' }, governorate: { nameAr: 'عمّان', nameEn: 'Amman', slug: 'amman' }, location: { nameAr: 'الجبيهة', nameEn: 'Jubeiha', slug: 'jubeiha' },
    user: { id: 'demo-seller-105', fullName: 'المهندس طارق العقاري', phone: '+962791112233', avatarUrl: null, isVerified: false, whatsappEnabled: true, governorate: { nameAr: 'عمّان' } },
    images: [{ id: 'demo-image-105', imageUrl: '/media/p_6588599.jpg', s3Key: '', altText: 'صورة عقار تجريبية', isPrimary: true }],
    realEstate: { propertyType: 'APARTMENT', purpose: 'SALE', areaSqm: 185, bedrooms: null, bathrooms: null, isFurnished: false },
  },
  'ad-jo-106': {
    id: 'ad-jo-106', referenceNumber: 'SJ-2026-106', title: 'فولكسفاغن ID.4 Crozz موديل 2023 بطارية كبيرة',
    description: 'إعلان تجريبي لسيارة فولكسفاغن ID.4 كهربائية موديل 2023، ناقل حركة أوتوماتيك، وعداد 19,000 كم. يرجى التأكد من سعة البطارية وحالتها ومواصفات السيارة مع البائع.',
    priceJod: 19900, currency: 'JOD', isFeatured: false, isNegotiable: true, adType: 'VEHICLE', contactPhone: '+962793334455', allowWhatsapp: true,
    publishedAt: '2026-11-27T12:00:00.000Z', viewsCount: 0,
    category: { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles' }, governorate: { nameAr: 'البلقاء', nameEn: 'Balqa', slug: 'balqa' }, location: { nameAr: 'السلط', nameEn: 'Salt', slug: 'salt' },
    user: { id: 'demo-seller-106', fullName: 'عمر النسور', phone: '+962793334455', avatarUrl: null, isVerified: false, whatsappEnabled: true, governorate: { nameAr: 'البلقاء' } },
    images: [{ id: 'demo-image-106', imageUrl: '/media/p_3802510.jpg', s3Key: '', altText: 'صورة فولكسفاغن ID.4 تجريبية', isPrimary: true }],
    vehicleListing: { manufacturingYear: 2023, mileageKm: 19000, fuelType: 'ELECTRIC', transmission: 'AUTOMATIC', bodyType: 'SUV', condition: 'USED', importOrigin: 'OTHER', customsStatus: 'CUSTOMS_PAID', exteriorColor: null, engineCapacityCc: null, brand: { nameAr: 'فولكسفاغن', nameEn: 'Volkswagen' }, model: { nameAr: 'ID.4', nameEn: 'ID.4' }, vehicleCategory: { nameAr: 'دفع رباعي كهربائي' } },
  },
};

export async function fetchAdByIdFromApi(id: string): Promise<AdDetail> {
  try {
    const res = await fetch(`${API_BASE_URL}/ads/${id}`, { cache: 'no-store' });
    if (res.ok) return (await res.json()) as AdDetail;
  } catch {
    // The public demo can run without the separate NestJS API.
  }

  const sampleAd = SAMPLE_AD_DETAILS[id];
  if (sampleAd) return { ...sampleAd, isDemo: true };
  throw new Error('تعذر تحميل الإعلان. يرجى المحاولة لاحقاً.');
}

export async function fetchLatestAdsFromApi(limit = 20): Promise<JordanianAdCardItem[]> {
  const res = await fetch(`${API_BASE_URL}/ads/latest?limit=${limit}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Ads API returned ${res.status}`);
  const data = (await res.json()) as ApiAd[];
  return data.map(mapApiAdToCard);
}
