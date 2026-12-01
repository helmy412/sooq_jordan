// ============================================================================
// SOOQJORDAN - REAL ADS API CLIENT (JOD / Jordanian localization)
// Maps NestJS/Prisma ad records into the display model used by listing cards.
// ============================================================================

import type { JordanianAdCardItem } from '@/components/MarketplaceExplorer';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production' ? '/api/v1' : 'http://localhost:4000/api/v1');

interface ApiAd {
  id: string;
  referenceNumber: string;
  title: string;
  priceJod: string | number;
  isFeatured: boolean;
  publishedAt: string;
  allowWhatsapp: boolean;
  contactPhone?: string | null;
  contactEmail?: string | null;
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
    sellerPhone: ad.contactPhone ?? undefined,
    sellerEmail: ad.contactEmail ?? undefined,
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
  contactPhone: string | null;
  contactEmail?: string | null;
  allowWhatsapp: boolean;
  publishedAt: string;
  viewsCount: number;
  category?: { nameAr: string; nameEn: string; slug: string };
  governorate?: { nameAr: string; nameEn: string; slug: string };
  location?: { nameAr: string; nameEn: string; slug: string };
  user?: {
    id: string;
    fullName: string;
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
}

export function resolveImageUrl(url: string): string {
  if (url.startsWith('http')) return url;
  if (url.startsWith('/uploads/')) return `http://localhost:4000${url}`;
  return url;
}

export async function fetchAdByIdFromApi(id: string): Promise<AdDetail> {
  try {
    const res = await fetch(`${API_BASE_URL}/ads/${id}`, { cache: 'no-store' });
    if (res.ok) return (await res.json()) as AdDetail;
  } catch {
    throw new Error('تعذر تحميل الإعلان. يرجى المحاولة لاحقاً.');
  }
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
