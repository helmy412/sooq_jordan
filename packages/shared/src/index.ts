// ============================================================================
// SOOQJORDAN - SHARED CONSTANTS, TYPES & JORDAN LOCALIZATION DEFINITIONS
// ============================================================================

export const JORDAN_CONFIG = {
  COUNTRY_NAME_AR: 'المملكة الأردنية الهاشمية',
  COUNTRY_NAME_EN: 'Jordan',
  COUNTRY_CODE: 'JO',
  CURRENCY_CODE: 'JOD',
  CURRENCY_NAME_AR: 'دينار أردني',
  CURRENCY_SYMBOL_AR: 'د.أ',
  PHONE_COUNTRY_CODE: '+962',
  LOCALE: 'ar-JO',
  DIRECTION: 'rtl' as const,
  TIMEZONE: 'Asia/Amman',
  DISTANCE_UNIT: 'KM',
  WEIGHT_UNIT: 'KG',
} as const;

export type LocationType = 'COUNTRY' | 'GOVERNORATE' | 'DISTRICT_CITY' | 'TOWN_AREA';

export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC' | 'PLUGIN_HYBRID';

export type TransmissionType = 'AUTOMATIC' | 'MANUAL';

export type VehicleCondition = 'NEW' | 'USED';

export type ImportOrigin = 'USA' | 'KOREA' | 'JAPAN' | 'EUROPE' | 'GULF' | 'JORDAN' | 'OTHER';

export type CustomsStatus = 'CUSTOMS_PAID' | 'CUSTOMS_UNPAID' | 'TRANSIT' | 'OTHER';

export type VehicleBodyType =
  | 'PASSENGER_CAR'
  | 'SEDAN'
  | 'SUV'
  | 'HATCHBACK'
  | 'COUPE'
  | 'PICKUP'
  | 'VAN'
  | 'MINIVAN'
  | 'BUS'
  | 'TRUCK'
  | 'TRAILER'
  | 'MOTORCYCLE'
  | 'HEAVY_EQUIPMENT';

export type AdStatus = 'DRAFT' | 'PENDING_REVIEW' | 'ACTIVE' | 'SOLD' | 'EXPIRED' | 'REJECTED';

export interface GovernorateDTO {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  sortOrder: number;
  isActive: boolean;
}

export interface LocationDTO {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  parentId: string | null;
  governorateId: string;
  locationType: LocationType;
  isActive: boolean;
}

export interface CategoryDTO {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  icon: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface VehicleBrandDTO {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  isPopular: boolean;
  isActive: boolean;
}

export interface VehicleModelDTO {
  id: string;
  brandId: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  bodyType?: VehicleBodyType;
  isActive: boolean;
}

export interface VehicleFilterQuery {
  query?: string;
  categorySlug?: string;
  governorateId?: string;
  locationId?: string;
  brandId?: string;
  modelId?: string;
  yearFrom?: number;
  yearTo?: number;
  priceFrom?: number;
  priceTo?: number;
  mileageMax?: number;
  fuelType?: FuelType;
  transmission?: TransmissionType;
  bodyType?: VehicleBodyType;
  condition?: VehicleCondition;
  importOrigin?: ImportOrigin;
  customsStatus?: CustomsStatus;
  isFeatured?: boolean;
  page?: number;
  limit?: number;
  sortBy?: 'NEWEST' | 'PRICE_ASC' | 'PRICE_DESC';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function formatJodCurrency(amount: number): string {
  return `${new Intl.NumberFormat('ar-JO', {
    maximumFractionDigits: 0,
  }).format(amount)} ${JORDAN_CONFIG.CURRENCY_SYMBOL_AR}`;
}
