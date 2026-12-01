// ============================================================================
// SOOQJORDAN - CENTRALIZED API CLIENT & JORDAN REFERENCE FALLBACKS
// Connects to NestJS REST API (/api/v1) with type-safe responses
// ============================================================================

export interface LocationItem {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  governorateId: string;
}

export interface GovernorateWithLocations {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  sortOrder: number;
  locations: LocationItem[];
}

export interface VehicleModelItem {
  id: string;
  brandId: string;
  nameAr: string;
  nameEn: string;
  slug: string;
}

export interface VehicleBrandWithModels {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  isPopular: boolean;
  models: VehicleModelItem[];
}

export interface CategoryItem {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  icon: string;
  sortOrder: number;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production'
    ? (typeof window === 'undefined' ? 'https://www.sooqjordan.com/api/v1' : '/api/v1')
    : 'http://localhost:4000/api/v1');

// Jordanian Reference Data aligned 1:1 with PostgreSQL Prisma Seed
export const INITIAL_JORDAN_GOVERNORATES: GovernorateWithLocations[] = [
  {
    id: 'gov-amman',
    nameAr: 'عمّان',
    nameEn: 'Amman',
    slug: 'amman',
    sortOrder: 1,
    locations: [
      { id: 'loc-amman-city', nameAr: 'عمّان (العاصمة)', nameEn: 'Amman City', slug: 'amman-city', governorateId: 'gov-amman' },
      { id: 'loc-amman-khalda', nameAr: 'خلدا', nameEn: 'Khalda', slug: 'amman-khalda', governorateId: 'gov-amman' },
      { id: 'loc-amman-tla', nameAr: 'تلاع العلي', nameEn: 'Tla Al-Ali', slug: 'amman-tla-al-ali', governorateId: 'gov-amman' },
      { id: 'loc-amman-abdoun', nameAr: 'عبدون', nameEn: 'Abdoun', slug: 'amman-abdoun', governorateId: 'gov-amman' },
      { id: 'loc-amman-sweileh', nameAr: 'صويلح', nameEn: 'Sweileh', slug: 'amman-sweileh', governorateId: 'gov-amman' },
      { id: 'loc-amman-jubeiha', nameAr: 'الجبيهة', nameEn: 'Al-Jubeiha', slug: 'amman-jubeiha', governorateId: 'gov-amman' },
      { id: 'loc-amman-tabarbour', nameAr: 'طبربور', nameEn: 'Tabarbour', slug: 'amman-tabarbour', governorateId: 'gov-amman' },
      { id: 'loc-amman-sahab', nameAr: 'سحاب', nameEn: 'Sahab', slug: 'amman-sahab', governorateId: 'gov-amman' },
    ],
  },
  {
    id: 'gov-irbid',
    nameAr: 'إربد',
    nameEn: 'Irbid',
    slug: 'irbid',
    sortOrder: 2,
    locations: [
      { id: 'loc-irbid-city', nameAr: 'إربد (المدينة)', nameEn: 'Irbid City', slug: 'irbid-city', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-ramtha', nameAr: 'الرمثا', nameEn: 'Ar-Ramtha', slug: 'irbid-ramtha', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-husun', nameAr: 'الحصن', nameEn: 'Al-Husun', slug: 'irbid-husun', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-bani-kinanah', nameAr: 'بني كنانة', nameEn: 'Bani Kinanah', slug: 'irbid-bani-kinanah', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-taybeh', nameAr: 'الطيبة', nameEn: 'At-Taybeh', slug: 'irbid-taybeh', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-kourah', nameAr: 'الكورة', nameEn: 'Al-Kourah', slug: 'irbid-kourah', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-agwar', nameAr: 'الأغوار الشمالية', nameEn: 'Northern Jordan Valley', slug: 'irbid-northern-agwar', governorateId: 'gov-irbid' },
      { id: 'loc-irbid-mazar', nameAr: 'المزار الشمالي', nameEn: 'Northern Mazar', slug: 'irbid-northern-mazar', governorateId: 'gov-irbid' },
    ],
  },
  {
    id: 'gov-zarqa',
    nameAr: 'الزرقاء',
    nameEn: 'Zarqa',
    slug: 'zarqa',
    sortOrder: 3,
    locations: [
      { id: 'loc-zarqa-city', nameAr: 'الزرقاء (المدينة)', nameEn: 'Zarqa City', slug: 'zarqa-city', governorateId: 'gov-zarqa' },
      { id: 'loc-zarqa-freezone', nameAr: 'المنطقة الحرة - الزرقاء', nameEn: 'Zarqa Free Zone', slug: 'zarqa-free-zone', governorateId: 'gov-zarqa' },
      { id: 'loc-zarqa-russeifa', nameAr: 'الرصيفة', nameEn: 'Russeifa', slug: 'zarqa-russeifa', governorateId: 'gov-zarqa' },
      { id: 'loc-zarqa-hashimiyyah', nameAr: 'الهاشمية', nameEn: 'Al-Hashimiyyah', slug: 'zarqa-hashimiyyah', governorateId: 'gov-zarqa' },
      { id: 'loc-zarqa-birayn', nameAr: 'بيرين', nameEn: 'Birayn', slug: 'zarqa-birayn', governorateId: 'gov-zarqa' },
      { id: 'loc-zarqa-azraq', nameAr: 'الأزرق', nameEn: 'Al-Azraq', slug: 'zarqa-azraq', governorateId: 'gov-zarqa' },
    ],
  },
  {
    id: 'gov-balqa',
    nameAr: 'البلقاء',
    nameEn: 'Balqa',
    slug: 'balqa',
    sortOrder: 4,
    locations: [
      { id: 'loc-balqa-salt', nameAr: 'السلط', nameEn: 'As-Salt', slug: 'balqa-salt', governorateId: 'gov-balqa' },
      { id: 'loc-balqa-fuheis', nameAr: 'الفحيص', nameEn: 'Fuheis', slug: 'balqa-fuheis', governorateId: 'gov-balqa' },
      { id: 'loc-balqa-mahis', nameAr: 'ماحص', nameEn: 'Mahis', slug: 'balqa-mahis', governorateId: 'gov-balqa' },
      { id: 'loc-balqa-ain-basha', nameAr: 'عين الباشا', nameEn: 'Ain Al-Basha', slug: 'balqa-ain-al-basha', governorateId: 'gov-balqa' },
      { id: 'loc-balqa-deir-alla', nameAr: 'دير علا', nameEn: 'Deir Alla', slug: 'balqa-deir-alla', governorateId: 'gov-balqa' },
      { id: 'loc-balqa-shuna', nameAr: 'الشونة الجنوبية', nameEn: 'South Shuna', slug: 'balqa-south-shuna', governorateId: 'gov-balqa' },
    ],
  },
  {
    id: 'gov-madaba',
    nameAr: 'مادبا',
    nameEn: 'Madaba',
    slug: 'madaba',
    sortOrder: 5,
    locations: [
      { id: 'loc-madaba-city', nameAr: 'مادبا (المدينة)', nameEn: 'Madaba City', slug: 'madaba-city', governorateId: 'gov-madaba' },
      { id: 'loc-madaba-dhiban', nameAr: 'ذيبان', nameEn: 'Dhiban', slug: 'madaba-dhiban', governorateId: 'gov-madaba' },
    ],
  },
  {
    id: 'gov-jerash',
    nameAr: 'جرش',
    nameEn: 'Jerash',
    slug: 'jerash',
    sortOrder: 6,
    locations: [
      { id: 'loc-jerash-city', nameAr: 'جرش (المدينة)', nameEn: 'Jerash City', slug: 'jerash-city', governorateId: 'gov-jerash' },
      { id: 'loc-jerash-souf', nameAr: 'سوف', nameEn: 'Souf', slug: 'jerash-souf', governorateId: 'gov-jerash' },
      { id: 'loc-jerash-sakib', nameAr: 'ساكب', nameEn: 'Sakib', slug: 'jerash-sakib', governorateId: 'gov-jerash' },
      { id: 'loc-jerash-burma', nameAr: 'برما', nameEn: 'Burma', slug: 'jerash-burma', governorateId: 'gov-jerash' },
      { id: 'loc-jerash-mastabah', nameAr: 'المصطبة', nameEn: 'Al-Mastabah', slug: 'jerash-mastabah', governorateId: 'gov-jerash' },
    ],
  },
  {
    id: 'gov-ajloun',
    nameAr: 'عجلون',
    nameEn: 'Ajloun',
    slug: 'ajloun',
    sortOrder: 7,
    locations: [
      { id: 'loc-ajloun-city', nameAr: 'عجلون (المدينة)', nameEn: 'Ajloun City', slug: 'ajloun-city', governorateId: 'gov-ajloun' },
      { id: 'loc-ajloun-anjara', nameAr: 'عنجرة', nameEn: 'Anjara', slug: 'ajloun-anjara', governorateId: 'gov-ajloun' },
      { id: 'loc-ajloun-kufranjah', nameAr: 'كفرنجة', nameEn: 'Kufranjah', slug: 'ajloun-kufranjah', governorateId: 'gov-ajloun' },
      { id: 'loc-ajloun-sakhrah', nameAr: 'صخرة', nameEn: 'Sakhrah', slug: 'ajloun-sakhrah', governorateId: 'gov-ajloun' },
      { id: 'loc-ajloun-ebbin', nameAr: 'عبين', nameEn: 'Ebbin', slug: 'ajloun-ebbin', governorateId: 'gov-ajloun' },
    ],
  },
  {
    id: 'gov-mafraq',
    nameAr: 'المفرق',
    nameEn: 'Mafraq',
    slug: 'mafraq',
    sortOrder: 8,
    locations: [
      { id: 'loc-mafraq-city', nameAr: 'المفرق (المدينة)', nameEn: 'Mafraq City', slug: 'mafraq-city', governorateId: 'gov-mafraq' },
      { id: 'loc-mafraq-rihab', nameAr: 'رحاب', nameEn: 'Rihab', slug: 'mafraq-rihab', governorateId: 'gov-mafraq' },
      { id: 'loc-mafraq-balama', nameAr: 'بلعما', nameEn: 'Balama', slug: 'mafraq-balama', governorateId: 'gov-mafraq' },
      { id: 'loc-mafraq-safawi', nameAr: 'الصفاوي', nameEn: 'As-Safawi', slug: 'mafraq-safawi', governorateId: 'gov-mafraq' },
      { id: 'loc-mafraq-ruwaished', nameAr: 'الرويشد', nameEn: 'Ar-Ruwaished', slug: 'mafraq-ruwaished', governorateId: 'gov-mafraq' },
    ],
  },
  {
    id: 'gov-karak',
    nameAr: 'الكرك',
    nameEn: 'Karak',
    slug: 'karak',
    sortOrder: 9,
    locations: [
      { id: 'loc-karak-city', nameAr: 'الكرك (المدينة)', nameEn: 'Karak City', slug: 'karak-city', governorateId: 'gov-karak' },
      { id: 'loc-karak-mazar', nameAr: 'المزار الجنوبي', nameEn: 'Southern Mazar', slug: 'karak-southern-mazar', governorateId: 'gov-karak' },
      { id: 'loc-karak-mutah', nameAr: 'مؤتة', nameEn: 'Mutah', slug: 'karak-mutah', governorateId: 'gov-karak' },
      { id: 'loc-karak-qasr', nameAr: 'القصر', nameEn: 'Al-Qasr', slug: 'karak-qasr', governorateId: 'gov-karak' },
      { id: 'loc-karak-ayy', nameAr: 'عي', nameEn: 'Ayy', slug: 'karak-ayy', governorateId: 'gov-karak' },
      { id: 'loc-karak-safi', nameAr: 'غور الصافي', nameEn: 'Ghor Al-Safi', slug: 'karak-ghor-al-safi', governorateId: 'gov-karak' },
    ],
  },
  {
    id: 'gov-tafilah',
    nameAr: 'الطفيلة',
    nameEn: 'Tafilah',
    slug: 'tafilah',
    sortOrder: 10,
    locations: [
      { id: 'loc-tafilah-city', nameAr: 'الطفيلة (المدينة)', nameEn: 'Tafilah City', slug: 'tafilah-city', governorateId: 'gov-tafilah' },
      { id: 'loc-tafilah-buseira', nameAr: 'بصيرا', nameEn: 'Buseira', slug: 'tafilah-buseira', governorateId: 'gov-tafilah' },
      { id: 'loc-tafilah-hasa', nameAr: 'الحسا', nameEn: 'Al-Hasa', slug: 'tafilah-hasa', governorateId: 'gov-tafilah' },
      { id: 'loc-tafilah-qadisiyyah', nameAr: 'القادسية', nameEn: 'Al-Qadisiyyah', slug: 'tafilah-qadisiyyah', governorateId: 'gov-tafilah' },
    ],
  },
  {
    id: 'gov-maan',
    nameAr: 'معان',
    nameEn: 'Maan',
    slug: 'maan',
    sortOrder: 11,
    locations: [
      { id: 'loc-maan-city', nameAr: 'معان (المدينة)', nameEn: 'Maan City', slug: 'maan-city', governorateId: 'gov-maan' },
      { id: 'loc-maan-wadi-musa', nameAr: 'وادي موسى (البتراء)', nameEn: 'Wadi Musa', slug: 'maan-wadi-musa', governorateId: 'gov-maan' },
      { id: 'loc-maan-shoubak', nameAr: 'الشوبك', nameEn: 'Shoubak', slug: 'maan-shoubak', governorateId: 'gov-maan' },
      { id: 'loc-maan-husseiniyah', nameAr: 'الحسينية', nameEn: 'Al-Husseiniyah', slug: 'maan-husseiniyah', governorateId: 'gov-maan' },
      { id: 'loc-maan-jafr', nameAr: 'الجفر', nameEn: 'Al-Jafr', slug: 'maan-jafr', governorateId: 'gov-maan' },
    ],
  },
  {
    id: 'gov-aqaba',
    nameAr: 'العقبة',
    nameEn: 'Aqaba',
    slug: 'aqaba',
    sortOrder: 12,
    locations: [
      { id: 'loc-aqaba-city', nameAr: 'العقبة (المدينة)', nameEn: 'Aqaba City', slug: 'aqaba-city', governorateId: 'gov-aqaba' },
      { id: 'loc-aqaba-quwayrah', nameAr: 'القويرة', nameEn: 'Al-Quwayrah', slug: 'aqaba-quwayrah', governorateId: 'gov-aqaba' },
      { id: 'loc-aqaba-disah', nameAr: 'الديسة', nameEn: 'Ad-Disah', slug: 'aqaba-disah', governorateId: 'gov-aqaba' },
      { id: 'loc-aqaba-wadi-rum', nameAr: 'وادي رم', nameEn: 'Wadi Rum', slug: 'aqaba-wadi-rum', governorateId: 'gov-aqaba' },
    ],
  },
];

export const INITIAL_VEHICLE_BRANDS: VehicleBrandWithModels[] = [
  {
    id: 'brand-kia',
    nameAr: 'كيا',
    nameEn: 'Kia',
    slug: 'kia',
    isPopular: true,
    models: [
      { id: 'mod-kia-niro', brandId: 'brand-kia', nameAr: 'نيرو', nameEn: 'Niro', slug: 'kia-niro' },
      { id: 'mod-kia-sportage', brandId: 'brand-kia', nameAr: 'سبورتاج', nameEn: 'Sportage', slug: 'kia-sportage' },
      { id: 'mod-kia-cerato', brandId: 'brand-kia', nameAr: 'سيراتو', nameEn: 'Cerato', slug: 'kia-cerato' },
      { id: 'mod-kia-forte', brandId: 'brand-kia', nameAr: 'فورتي', nameEn: 'Forte', slug: 'kia-forte' },
      { id: 'mod-kia-k5', brandId: 'brand-kia', nameAr: 'K5', nameEn: 'K5', slug: 'kia-k5' },
      { id: 'mod-kia-optima', brandId: 'brand-kia', nameAr: 'أوبتيما', nameEn: 'Optima', slug: 'kia-optima' },
      { id: 'mod-kia-sephia', brandId: 'brand-kia', nameAr: 'سيفيا', nameEn: 'Sephia', slug: 'kia-sephia' },
      { id: 'mod-kia-picanto', brandId: 'brand-kia', nameAr: 'بيكانتو', nameEn: 'Picanto', slug: 'kia-picanto' },
      { id: 'mod-kia-rio', brandId: 'brand-kia', nameAr: 'ريو', nameEn: 'Rio', slug: 'kia-rio' },
      { id: 'mod-kia-sorento', brandId: 'brand-kia', nameAr: 'سورينتو', nameEn: 'Sorento', slug: 'kia-sorento' },
      { id: 'mod-kia-carnival', brandId: 'brand-kia', nameAr: 'كارنفال', nameEn: 'Carnival', slug: 'kia-carnival' },
    ],
  },
  {
    id: 'brand-hyundai',
    nameAr: 'هيونداي',
    nameEn: 'Hyundai',
    slug: 'hyundai',
    isPopular: true,
    models: [
      { id: 'mod-hy-avante', brandId: 'brand-hyundai', nameAr: 'أفانتي', nameEn: 'Avante', slug: 'hyundai-avante' },
      { id: 'mod-hy-elantra', brandId: 'brand-hyundai', nameAr: 'إلنترا', nameEn: 'Elantra', slug: 'hyundai-elantra' },
      { id: 'mod-hy-sonata', brandId: 'brand-hyundai', nameAr: 'سوناتا', nameEn: 'Sonata', slug: 'hyundai-sonata' },
      { id: 'mod-hy-tucson', brandId: 'brand-hyundai', nameAr: 'توسان', nameEn: 'Tucson', slug: 'hyundai-tucson' },
      { id: 'mod-hy-santafe', brandId: 'brand-hyundai', nameAr: 'سنتافي', nameEn: 'Santa Fe', slug: 'hyundai-santa-fe' },
      { id: 'mod-hy-ioniq', brandId: 'brand-hyundai', nameAr: 'أيونيك', nameEn: 'Ioniq', slug: 'hyundai-ioniq' },
      { id: 'mod-hy-accent', brandId: 'brand-hyundai', nameAr: 'أكسنت', nameEn: 'Accent', slug: 'hyundai-accent' },
      { id: 'mod-hy-getz', brandId: 'brand-hyundai', nameAr: 'جيتز', nameEn: 'Getz', slug: 'hyundai-getz' },
      { id: 'mod-hy-i10', brandId: 'brand-hyundai', nameAr: 'i10', nameEn: 'i10', slug: 'hyundai-i10' },
      { id: 'mod-hy-i20', brandId: 'brand-hyundai', nameAr: 'i20', nameEn: 'i20', slug: 'hyundai-i20' },
      { id: 'mod-hy-h1', brandId: 'brand-hyundai', nameAr: 'H1', nameEn: 'H1', slug: 'hyundai-h1' },
    ],
  },
  {
    id: 'brand-toyota',
    nameAr: 'تويوتا',
    nameEn: 'Toyota',
    slug: 'toyota',
    isPopular: true,
    models: [
      { id: 'mod-ty-camry', brandId: 'brand-toyota', nameAr: 'كامري', nameEn: 'Camry', slug: 'toyota-camry' },
      { id: 'mod-ty-corolla', brandId: 'brand-toyota', nameAr: 'كورولا', nameEn: 'Corolla', slug: 'toyota-corolla' },
      { id: 'mod-ty-prius', brandId: 'brand-toyota', nameAr: 'بريوس', nameEn: 'Prius', slug: 'toyota-prius' },
      { id: 'mod-ty-rav4', brandId: 'brand-toyota', nameAr: 'راف فور', nameEn: 'RAV4', slug: 'toyota-rav4' },
      { id: 'mod-ty-yaris', brandId: 'brand-toyota', nameAr: 'يارس', nameEn: 'Yaris', slug: 'toyota-yaris' },
      { id: 'mod-ty-landcruiser', brandId: 'brand-toyota', nameAr: 'لاند كروزر', nameEn: 'Land Cruiser', slug: 'toyota-land-cruiser' },
      { id: 'mod-ty-hilux', brandId: 'brand-toyota', nameAr: 'هايلكس', nameEn: 'Hilux', slug: 'toyota-hilux' },
      { id: 'mod-ty-prado', brandId: 'brand-toyota', nameAr: 'برادو', nameEn: 'Prado', slug: 'toyota-prado' },
    ],
  },
  {
    id: 'brand-byd',
    nameAr: 'بي واي دي',
    nameEn: 'BYD',
    slug: 'byd',
    isPopular: true,
    models: [
      { id: 'mod-byd-atto3', brandId: 'brand-byd', nameAr: 'أتو 3 (Atto 3)', nameEn: 'Atto 3', slug: 'byd-atto-3' },
      { id: 'mod-byd-dolphin', brandId: 'brand-byd', nameAr: 'دولفين (Dolphin)', nameEn: 'Dolphin', slug: 'byd-dolphin' },
      { id: 'mod-byd-seal', brandId: 'brand-byd', nameAr: 'سيل (Seal)', nameEn: 'Seal', slug: 'byd-seal' },
      { id: 'mod-byd-e2', brandId: 'brand-byd', nameAr: 'E2', nameEn: 'E2', slug: 'byd-e2' },
      { id: 'mod-byd-e3', brandId: 'brand-byd', nameAr: 'E3', nameEn: 'E3', slug: 'byd-e3' },
      { id: 'mod-byd-f3', brandId: 'brand-byd', nameAr: 'F3', nameEn: 'F3', slug: 'byd-f3' },
    ],
  },
  {
    id: 'brand-mercedes',
    nameAr: 'مرسيدس بنز',
    nameEn: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    isPopular: true,
    models: [
      { id: 'mod-mb-e', brandId: 'brand-mercedes', nameAr: 'E-Class', nameEn: 'E-Class', slug: 'mercedes-e-class' },
      { id: 'mod-mb-c', brandId: 'brand-mercedes', nameAr: 'C-Class', nameEn: 'C-Class', slug: 'mercedes-c-class' },
      { id: 'mod-mb-s', brandId: 'brand-mercedes', nameAr: 'S-Class', nameEn: 'S-Class', slug: 'mercedes-s-class' },
      { id: 'mod-mb-a', brandId: 'brand-mercedes', nameAr: 'A-Class', nameEn: 'A-Class', slug: 'mercedes-a-class' },
      { id: 'mod-mb-glc', brandId: 'brand-mercedes', nameAr: 'GLC', nameEn: 'GLC', slug: 'mercedes-glc' },
      { id: 'mod-mb-gle', brandId: 'brand-mercedes', nameAr: 'GLE', nameEn: 'GLE', slug: 'mercedes-gle' },
    ],
  },
  {
    id: 'brand-vw',
    nameAr: 'فولكسفاغن',
    nameEn: 'Volkswagen',
    slug: 'volkswagen',
    isPopular: true,
    models: [
      { id: 'mod-vw-id4', brandId: 'brand-vw', nameAr: 'ID.4', nameEn: 'ID.4', slug: 'vw-id4' },
      { id: 'mod-vw-id6', brandId: 'brand-vw', nameAr: 'ID.6', nameEn: 'ID.6', slug: 'vw-id6' },
      { id: 'mod-vw-golf', brandId: 'brand-vw', nameAr: 'جولف', nameEn: 'Golf', slug: 'vw-golf' },
      { id: 'mod-vw-passat', brandId: 'brand-vw', nameAr: 'باسات', nameEn: 'Passat', slug: 'vw-passat' },
      { id: 'mod-vw-tiguan', brandId: 'brand-vw', nameAr: 'تيجوان', nameEn: 'Tiguan', slug: 'vw-tiguan' },
    ],
  },
  {
    id: 'brand-ford',
    nameAr: 'فورد',
    nameEn: 'Ford',
    slug: 'ford',
    isPopular: true,
    models: [
      { id: 'mod-ford-fusion', brandId: 'brand-ford', nameAr: 'فيوجن', nameEn: 'Fusion', slug: 'ford-fusion' },
      { id: 'mod-ford-focus', brandId: 'brand-ford', nameAr: 'فوكس', nameEn: 'Focus', slug: 'ford-focus' },
      { id: 'mod-ford-explorer', brandId: 'brand-ford', nameAr: 'إكسبلورر', nameEn: 'Explorer', slug: 'ford-explorer' },
      { id: 'mod-ford-escape', brandId: 'brand-ford', nameAr: 'إسكايب', nameEn: 'Escape', slug: 'ford-escape' },
      { id: 'mod-ford-f150', brandId: 'brand-ford', nameAr: 'F-150', nameEn: 'F-150', slug: 'ford-f-150' },
    ],
  },
  {
    id: 'brand-mitsubishi',
    nameAr: 'ميتسوبيشي',
    nameEn: 'Mitsubishi',
    slug: 'mitsubishi',
    isPopular: true,
    models: [
      { id: 'mod-mit-lancer', brandId: 'brand-mitsubishi', nameAr: 'لانسر', nameEn: 'Lancer', slug: 'mitsubishi-lancer' },
      { id: 'mod-mit-pajero', brandId: 'brand-mitsubishi', nameAr: 'باجيرو', nameEn: 'Pajero', slug: 'mitsubishi-pajero' },
      { id: 'mod-mit-l200', brandId: 'brand-mitsubishi', nameAr: 'L200', nameEn: 'L200', slug: 'mitsubishi-l200' },
      { id: 'mod-mit-outlander', brandId: 'brand-mitsubishi', nameAr: 'أوتلاندر', nameEn: 'Outlander', slug: 'mitsubishi-outlander' },
    ],
  },
  {
    id: 'brand-nissan',
    nameAr: 'نيسان',
    nameEn: 'Nissan',
    slug: 'nissan',
    isPopular: true,
    models: [
      { id: 'mod-nis-sunny', brandId: 'brand-nissan', nameAr: 'صني', nameEn: 'Sunny', slug: 'nissan-sunny' },
      { id: 'mod-nis-altima', brandId: 'brand-nissan', nameAr: 'ألتيما', nameEn: 'Altima', slug: 'nissan-altima' },
      { id: 'mod-nis-sentra', brandId: 'brand-nissan', nameAr: 'سنترا', nameEn: 'Sentra', slug: 'nissan-sentra' },
      { id: 'mod-nis-patrol', brandId: 'brand-nissan', nameAr: 'باترول', nameEn: 'Patrol', slug: 'nissan-patrol' },
    ],
  },
  {
    id: 'brand-changan',
    nameAr: 'شانجان',
    nameEn: 'Changan',
    slug: 'changan',
    isPopular: true,
    models: [
      { id: 'mod-ch-eado', brandId: 'brand-changan', nameAr: 'إيدو', nameEn: 'Eado', slug: 'changan-eado' },
      { id: 'mod-ch-cs35', brandId: 'brand-changan', nameAr: 'CS35', nameEn: 'CS35', slug: 'changan-cs35' },
      { id: 'mod-ch-cs55', brandId: 'brand-changan', nameAr: 'CS55', nameEn: 'CS55', slug: 'changan-cs55' },
      { id: 'mod-ch-unik', brandId: 'brand-changan', nameAr: 'UNI-K', nameEn: 'UNI-K', slug: 'changan-uni-k' },
    ],
  },
];

export const MAIN_CATEGORIES_LIST: CategoryItem[] = [
  { id: 'cat-1', nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles', icon: '🚗', sortOrder: 1 },
  { id: 'cat-2', nameAr: 'العقارات والأراضي', nameEn: 'Real Estate & Land', slug: 'real-estate', icon: '🏢', sortOrder: 2 },
  { id: 'cat-3', nameAr: 'الأجهزة الإلكترونية', nameEn: 'Electronics', slug: 'electronics', icon: '💻', sortOrder: 3 },
  { id: 'cat-4', nameAr: 'الجوالات والهواتف', nameEn: 'Mobiles & Phones', slug: 'mobiles-phones', icon: '📱', sortOrder: 4 },
  { id: 'cat-5', nameAr: 'الأثاث والمفروشات', nameEn: 'Furniture & Decor', slug: 'furniture', icon: '🛋️', sortOrder: 5 },
  { id: 'cat-6', nameAr: 'الوظائف والخدمات', nameEn: 'Jobs & Services', slug: 'jobs-services', icon: '💼', sortOrder: 6 },
  { id: 'cat-7', nameAr: 'الحيوانات والطيور', nameEn: 'Animals & Birds', slug: 'animals-birds', icon: '🦅', sortOrder: 7 },
  { id: 'cat-8', nameAr: 'المعدات الثقيلة', nameEn: 'Heavy Equipment', slug: 'heavy-equipment', icon: '🚜', sortOrder: 8 },
  { id: 'cat-9', nameAr: 'مستلزمات المنزل', nameEn: 'Home Supplies', slug: 'home-supplies', icon: '🏠', sortOrder: 9 },
  { id: 'cat-10', nameAr: 'الملابس والإكسسوارات', nameEn: 'Clothing & Accessories', slug: 'clothing-accessories', icon: '👔', sortOrder: 10 },
  { id: 'cat-11', nameAr: 'الخدمات العامة', nameEn: 'Public Services', slug: 'public-services', icon: '🛠️', sortOrder: 11 },
  { id: 'cat-12', nameAr: 'إعلانات متنوعة', nameEn: 'Miscellaneous', slug: 'miscellaneous', icon: '📦', sortOrder: 12 },
];

export async function fetchGovernoratesFromApi(): Promise<GovernorateWithLocations[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/locations/governorates`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return INITIAL_JORDAN_GOVERNORATES;
    const data = (await res.json()) as GovernorateWithLocations[];
    return data.length > 0 ? data : INITIAL_JORDAN_GOVERNORATES;
  } catch {
    return INITIAL_JORDAN_GOVERNORATES;
  }
}

export async function fetchVehicleBrandsFromApi(): Promise<VehicleBrandWithModels[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/vehicles/brands`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return INITIAL_VEHICLE_BRANDS;
    const data = (await res.json()) as VehicleBrandWithModels[];
    return data.length > 0 ? data : INITIAL_VEHICLE_BRANDS;
  } catch {
    return INITIAL_VEHICLE_BRANDS;
  }
}
