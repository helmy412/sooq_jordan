// ============================================================================
// SOOQJORDAN (سوق الأردن) - JORDAN REFERENCE DATA SEED
// Includes:
// 1. All 12 Jordanian Governorates + Verified Cities/Districts/Areas
//    (Note: الرصيفة belongs strictly to الزرقاء Governorate, never duplicated in عمّان)
// 2. All 12 Official SooqJordan Marketplace Categories
// 3. 13 Vehicle Categories
// 4. All 42 Vehicle Brands (Arabic + English)
// 5. All Popular Jordanian Market Vehicle Models relational to their Brand
// 6. Vehicle Attributes (Fuel, Transmission, Condition, Import Origin, Customs)
// ============================================================================

export interface SeedGovernorate {
  nameAr: string;
  nameEn: string;
  slug: string;
  sortOrder: number;
  locations: Array<{
    nameAr: string;
    nameEn: string;
    slug: string;
    locationType: 'DISTRICT_CITY' | 'TOWN_AREA';
  }>;
}

export const JORDAN_GOVERNORATES_SEED: SeedGovernorate[] = [
  {
    nameAr: 'عمّان',
    nameEn: 'Amman',
    slug: 'amman',
    sortOrder: 1,
    locations: [
      { nameAr: 'عمّان (العاصمة)', nameEn: 'Amman City', slug: 'amman-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'تلاع العلي', nameEn: 'Tla Al-Ali', slug: 'amman-tla-al-ali', locationType: 'TOWN_AREA' },
      { nameAr: 'خلدا', nameEn: 'Khalda', slug: 'amman-khalda', locationType: 'TOWN_AREA' },
      { nameAr: 'عبدون', nameEn: 'Abdoun', slug: 'amman-abdoun', locationType: 'TOWN_AREA' },
      { nameAr: 'صويلح', nameEn: 'Sweileh', slug: 'amman-sweileh', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الجبيهة', nameEn: 'Al-Jubeiha', slug: 'amman-jubeiha', locationType: 'TOWN_AREA' },
      { nameAr: 'طبربور', nameEn: 'Tabarbour', slug: 'amman-tabarbour', locationType: 'TOWN_AREA' },
      { nameAr: 'مرج الحمام', nameEn: 'Marj Al-Hamam', slug: 'amman-marj-al-hamam', locationType: 'DISTRICT_CITY' },
      { nameAr: 'ماركا', nameEn: 'Marka', slug: 'amman-marka', locationType: 'DISTRICT_CITY' },
      { nameAr: 'المقابلين', nameEn: 'Al-Muqabalayn', slug: 'amman-muqabalayn', locationType: 'TOWN_AREA' },
      { nameAr: 'أبو نصير', nameEn: 'Abu Nseir', slug: 'amman-abu-nseir', locationType: 'TOWN_AREA' },
      { nameAr: 'شفا بدران', nameEn: 'Shafa Badran', slug: 'amman-shafa-badran', locationType: 'TOWN_AREA' },
      { nameAr: 'سحاب', nameEn: 'Sahab', slug: 'amman-sahab', locationType: 'DISTRICT_CITY' },
      { nameAr: 'وادي السير', nameEn: 'Wadi Al-Seer', slug: 'amman-wadi-al-seer', locationType: 'DISTRICT_CITY' },
      { nameAr: 'ناعور', nameEn: 'Naour', slug: 'amman-naour', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الجيزة', nameEn: 'Al-Jizah', slug: 'amman-jizah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الموقر', nameEn: 'Al-Muwaqqar', slug: 'amman-muwaqqar', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'إربد',
    nameEn: 'Irbid',
    slug: 'irbid',
    sortOrder: 2,
    locations: [
      { nameAr: 'إربد (المدينة)', nameEn: 'Irbid City', slug: 'irbid-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الرمثا', nameEn: 'Ar-Ramtha', slug: 'irbid-ramtha', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الحصن', nameEn: 'Al-Husun', slug: 'irbid-husun', locationType: 'TOWN_AREA' },
      { nameAr: 'بني كنانة', nameEn: 'Bani Kinanah', slug: 'irbid-bani-kinanah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الطيبة', nameEn: 'At-Taybeh', slug: 'irbid-taybeh', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الكورة', nameEn: 'Al-Kourah', slug: 'irbid-kourah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الأغوار الشمالية', nameEn: 'Northern Jordan Valley', slug: 'irbid-northern-agwar', locationType: 'DISTRICT_CITY' },
      { nameAr: 'المزار الشمالي', nameEn: 'Northern Mazar', slug: 'irbid-northern-mazar', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'الزرقاء',
    nameEn: 'Zarqa',
    slug: 'zarqa',
    sortOrder: 3,
    locations: [
      { nameAr: 'الزرقاء (المدينة)', nameEn: 'Zarqa City', slug: 'zarqa-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الزرقاء الجديدة', nameEn: 'New Zarqa', slug: 'zarqa-new', locationType: 'TOWN_AREA' },
      { nameAr: 'المنطقة الحرة - الزرقاء', nameEn: 'Zarqa Free Zone', slug: 'zarqa-free-zone', locationType: 'TOWN_AREA' },
      { nameAr: 'الرصيفة', nameEn: 'Russeifa', slug: 'zarqa-russeifa', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الهاشمية', nameEn: 'Al-Hashimiyyah', slug: 'zarqa-hashimiyyah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'بيرين', nameEn: 'Birayn', slug: 'zarqa-birayn', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الأزرق', nameEn: 'Al-Azraq', slug: 'zarqa-azraq', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'البلقاء',
    nameEn: 'Balqa',
    slug: 'balqa',
    sortOrder: 4,
    locations: [
      { nameAr: 'السلط', nameEn: 'As-Salt', slug: 'balqa-salt', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الفحيص', nameEn: 'Fuheis', slug: 'balqa-fuheis', locationType: 'DISTRICT_CITY' },
      { nameAr: 'ماحص', nameEn: 'Mahis', slug: 'balqa-mahis', locationType: 'DISTRICT_CITY' },
      { nameAr: 'عين الباشا', nameEn: 'Ain Al-Basha', slug: 'balqa-ain-al-basha', locationType: 'DISTRICT_CITY' },
      { nameAr: 'دير علا', nameEn: 'Deir Alla', slug: 'balqa-deir-alla', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الشونة الجنوبية', nameEn: 'South Shuna', slug: 'balqa-south-shuna', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'مادبا',
    nameEn: 'Madaba',
    slug: 'madaba',
    sortOrder: 5,
    locations: [
      { nameAr: 'مادبا (المدينة)', nameEn: 'Madaba City', slug: 'madaba-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'ذيبان', nameEn: 'Dhiban', slug: 'madaba-dhiban', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'جرش',
    nameEn: 'Jerash',
    slug: 'jerash',
    sortOrder: 6,
    locations: [
      { nameAr: 'جرش (المدينة)', nameEn: 'Jerash City', slug: 'jerash-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'سوف', nameEn: 'Souf', slug: 'jerash-souf', locationType: 'TOWN_AREA' },
      { nameAr: 'ساكب', nameEn: 'Sakib', slug: 'jerash-sakib', locationType: 'TOWN_AREA' },
      { nameAr: 'برما', nameEn: 'Burma', slug: 'jerash-burma', locationType: 'TOWN_AREA' },
      { nameAr: 'المصطبة', nameEn: 'Al-Mastabah', slug: 'jerash-mastabah', locationType: 'TOWN_AREA' },
    ],
  },
  {
    nameAr: 'عجلون',
    nameEn: 'Ajloun',
    slug: 'ajloun',
    sortOrder: 7,
    locations: [
      { nameAr: 'عجلون (المدينة)', nameEn: 'Ajloun City', slug: 'ajloun-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'عنجرة', nameEn: 'Anjara', slug: 'ajloun-anjara', locationType: 'TOWN_AREA' },
      { nameAr: 'كفرنجة', nameEn: 'Kufranjah', slug: 'ajloun-kufranjah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'صخرة', nameEn: 'Sakhrah', slug: 'ajloun-sakhrah', locationType: 'TOWN_AREA' },
      { nameAr: 'عبين', nameEn: 'Ebbin', slug: 'ajloun-ebbin', locationType: 'TOWN_AREA' },
    ],
  },
  {
    nameAr: 'المفرق',
    nameEn: 'Mafraq',
    slug: 'mafraq',
    sortOrder: 8,
    locations: [
      { nameAr: 'المفرق (المدينة)', nameEn: 'Mafraq City', slug: 'mafraq-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'رحاب', nameEn: 'Rihab', slug: 'mafraq-rihab', locationType: 'TOWN_AREA' },
      { nameAr: 'بلعما', nameEn: 'Balama', slug: 'mafraq-balama', locationType: 'TOWN_AREA' },
      { nameAr: 'الصفاوي', nameEn: 'As-Safawi', slug: 'mafraq-safawi', locationType: 'TOWN_AREA' },
      { nameAr: 'الرويشد', nameEn: 'Ar-Ruwaished', slug: 'mafraq-ruwaished', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'الكرك',
    nameEn: 'Karak',
    slug: 'karak',
    sortOrder: 9,
    locations: [
      { nameAr: 'الكرك (المدينة)', nameEn: 'Karak City', slug: 'karak-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'المزار الجنوبي', nameEn: 'Southern Mazar', slug: 'karak-southern-mazar', locationType: 'DISTRICT_CITY' },
      { nameAr: 'مؤتة', nameEn: 'Mutah', slug: 'karak-mutah', locationType: 'TOWN_AREA' },
      { nameAr: 'القصر', nameEn: 'Al-Qasr', slug: 'karak-qasr', locationType: 'DISTRICT_CITY' },
      { nameAr: 'عي', nameEn: 'Ayy', slug: 'karak-ayy', locationType: 'DISTRICT_CITY' },
      { nameAr: 'غور الصافي', nameEn: 'Ghor Al-Safi', slug: 'karak-ghor-al-safi', locationType: 'DISTRICT_CITY' },
    ],
  },
  {
    nameAr: 'الطفيلة',
    nameEn: 'Tafilah',
    slug: 'tafilah',
    sortOrder: 10,
    locations: [
      { nameAr: 'الطفيلة (المدينة)', nameEn: 'Tafilah City', slug: 'tafilah-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'بصيرا', nameEn: 'Buseira', slug: 'tafilah-buseira', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الحسا', nameEn: 'Al-Hasa', slug: 'tafilah-hasa', locationType: 'DISTRICT_CITY' },
      { nameAr: 'القادسية', nameEn: 'Al-Qadisiyyah', slug: 'tafilah-qadisiyyah', locationType: 'TOWN_AREA' },
    ],
  },
  {
    nameAr: 'معان',
    nameEn: 'Maan',
    slug: 'maan',
    sortOrder: 11,
    locations: [
      { nameAr: 'معان (المدينة)', nameEn: 'Maan City', slug: 'maan-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'وادي موسى (البتراء)', nameEn: 'Wadi Musa', slug: 'maan-wadi-musa', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الشوبك', nameEn: 'Shoubak', slug: 'maan-shoubak', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الحسينية', nameEn: 'Al-Husseiniyah', slug: 'maan-husseiniyah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الجفر', nameEn: 'Al-Jafr', slug: 'maan-jafr', locationType: 'TOWN_AREA' },
    ],
  },
  {
    nameAr: 'العقبة',
    nameEn: 'Aqaba',
    slug: 'aqaba',
    sortOrder: 12,
    locations: [
      { nameAr: 'العقبة (المدينة)', nameEn: 'Aqaba City', slug: 'aqaba-city', locationType: 'DISTRICT_CITY' },
      { nameAr: 'القويرة', nameEn: 'Al-Quwayrah', slug: 'aqaba-quwayrah', locationType: 'DISTRICT_CITY' },
      { nameAr: 'الديسة', nameEn: 'Ad-Disah', slug: 'aqaba-disah', locationType: 'TOWN_AREA' },
      { nameAr: 'وادي رم', nameEn: 'Wadi Rum', slug: 'aqaba-wadi-rum', locationType: 'TOWN_AREA' },
    ],
  },
];

export const MAIN_CATEGORIES_SEED = [
  { nameAr: 'السيارات والمركبات', nameEn: 'Cars & Vehicles', slug: 'cars-vehicles', icon: 'car', sortOrder: 1 },
  { nameAr: 'العقارات والأراضي', nameEn: 'Real Estate & Land', slug: 'real-estate', icon: 'building', sortOrder: 2 },
  { nameAr: 'الأجهزة الإلكترونية', nameEn: 'Electronics', slug: 'electronics', icon: 'laptop', sortOrder: 3 },
  { nameAr: 'الجوالات والهواتف', nameEn: 'Mobiles & Phones', slug: 'mobiles-phones', icon: 'smartphone', sortOrder: 4 },
  { nameAr: 'الأثاث والمفروشات', nameEn: 'Furniture & Decor', slug: 'furniture', icon: 'sofa', sortOrder: 5 },
  { nameAr: 'الوظائف والخدمات', nameEn: 'Jobs & Services', slug: 'jobs-services', icon: 'briefcase', sortOrder: 6 },
  { nameAr: 'الحيوانات والطيور', nameEn: 'Animals & Birds', slug: 'animals-birds', icon: 'paw', sortOrder: 7 },
  { nameAr: 'المعدات الثقيلة', nameEn: 'Heavy Equipment', slug: 'heavy-equipment', icon: 'truck', sortOrder: 8 },
  { nameAr: 'مستلزمات المنزل', nameEn: 'Home Supplies', slug: 'home-supplies', icon: 'home', sortOrder: 9 },
  { nameAr: 'الملابس والإكسسوارات', nameEn: 'Clothing & Accessories', slug: 'clothing-accessories', icon: 'shirt', sortOrder: 10 },
  { nameAr: 'الخدمات العامة', nameEn: 'Public Services', slug: 'public-services', icon: 'wrench', sortOrder: 11 },
  { nameAr: 'إعلانات متنوعة', nameEn: 'Miscellaneous', slug: 'miscellaneous', icon: 'grid', sortOrder: 12 },
] as const;

export const VEHICLE_CATEGORIES_SEED = [
  { nameAr: 'سيارات ركوب', nameEn: 'Passenger Cars', slug: 'passenger-cars', bodyType: 'PASSENGER_CAR', sortOrder: 1 },
  { nameAr: 'صالون / سيدان', nameEn: 'Sedan', slug: 'sedan', bodyType: 'SEDAN', sortOrder: 2 },
  { nameAr: 'دفع رباعي / جيب', nameEn: 'SUV', slug: 'suv', bodyType: 'SUV', sortOrder: 3 },
  { nameAr: 'هاتشباك', nameEn: 'Hatchback', slug: 'hatchback', bodyType: 'HATCHBACK', sortOrder: 4 },
  { nameAr: 'كوبيه', nameEn: 'Coupe', slug: 'coupe', bodyType: 'COUPE', sortOrder: 5 },
  { nameAr: 'بك أب', nameEn: 'Pickup', slug: 'pickup', bodyType: 'PICKUP', sortOrder: 6 },
  { nameAr: 'فان', nameEn: 'Van', slug: 'van', bodyType: 'VAN', sortOrder: 7 },
  { nameAr: 'ميني فان', nameEn: 'Minivan', slug: 'minivan', bodyType: 'MINIVAN', sortOrder: 8 },
  { nameAr: 'باص', nameEn: 'Buses', slug: 'buses', bodyType: 'BUS', sortOrder: 9 },
  { nameAr: 'شاحنة', nameEn: 'Trucks', slug: 'trucks', bodyType: 'TRUCK', sortOrder: 10 },
  { nameAr: 'مقطورة', nameEn: 'Trailers', slug: 'trailers', bodyType: 'TRAILER', sortOrder: 11 },
  { nameAr: 'دراجة نارية', nameEn: 'Motorcycles', slug: 'motorcycles', bodyType: 'MOTORCYCLE', sortOrder: 12 },
  { nameAr: 'معدات ثقيلة', nameEn: 'Heavy Equipment', slug: 'heavy-equipment-vehicles', bodyType: 'HEAVY_EQUIPMENT', sortOrder: 13 },
] as const;

export interface SeedBrandWithModels {
  nameAr: string;
  nameEn: string;
  slug: string;
  isPopular: boolean;
  sortOrder: number;
  models: Array<{
    nameAr: string;
    nameEn: string;
    slug: string;
    bodyType: 'SEDAN' | 'SUV' | 'HATCHBACK' | 'PICKUP' | 'VAN' | 'MINIVAN' | 'COUPE';
  }>;
}

export const VEHICLE_BRANDS_SEED: SeedBrandWithModels[] = [
  {
    nameAr: 'هيونداي',
    nameEn: 'Hyundai',
    slug: 'hyundai',
    isPopular: true,
    sortOrder: 1,
    models: [
      { nameAr: 'أفانتي', nameEn: 'Avante', slug: 'hyundai-avante', bodyType: 'SEDAN' },
      { nameAr: 'أكسنت', nameEn: 'Accent', slug: 'hyundai-accent', bodyType: 'SEDAN' },
      { nameAr: 'إلنترا', nameEn: 'Elantra', slug: 'hyundai-elantra', bodyType: 'SEDAN' },
      { nameAr: 'سوناتا', nameEn: 'Sonata', slug: 'hyundai-sonata', bodyType: 'SEDAN' },
      { nameAr: 'توسان', nameEn: 'Tucson', slug: 'hyundai-tucson', bodyType: 'SUV' },
      { nameAr: 'سنتافي', nameEn: 'Santa Fe', slug: 'hyundai-santa-fe', bodyType: 'SUV' },
      { nameAr: 'أيونيك', nameEn: 'Ioniq', slug: 'hyundai-ioniq', bodyType: 'HATCHBACK' },
      { nameAr: 'جيتز', nameEn: 'Getz', slug: 'hyundai-getz', bodyType: 'HATCHBACK' },
      { nameAr: 'i10', nameEn: 'i10', slug: 'hyundai-i10', bodyType: 'HATCHBACK' },
      { nameAr: 'i20', nameEn: 'i20', slug: 'hyundai-i20', bodyType: 'HATCHBACK' },
      { nameAr: 'H1', nameEn: 'H1', slug: 'hyundai-h1', bodyType: 'VAN' },
    ],
  },
  {
    nameAr: 'كيا',
    nameEn: 'Kia',
    slug: 'kia',
    isPopular: true,
    sortOrder: 2,
    models: [
      { nameAr: 'سيفيا', nameEn: 'Sephia', slug: 'kia-sephia', bodyType: 'SEDAN' },
      { nameAr: 'بيكانتو', nameEn: 'Picanto', slug: 'kia-picanto', bodyType: 'HATCHBACK' },
      { nameAr: 'ريو', nameEn: 'Rio', slug: 'kia-rio', bodyType: 'SEDAN' },
      { nameAr: 'سيراتو', nameEn: 'Cerato', slug: 'kia-cerato', bodyType: 'SEDAN' },
      { nameAr: 'فورتي', nameEn: 'Forte', slug: 'kia-forte', bodyType: 'SEDAN' },
      { nameAr: 'أوبتيما', nameEn: 'Optima', slug: 'kia-optima', bodyType: 'SEDAN' },
      { nameAr: 'K5', nameEn: 'K5', slug: 'kia-k5', bodyType: 'SEDAN' },
      { nameAr: 'سبورتاج', nameEn: 'Sportage', slug: 'kia-sportage', bodyType: 'SUV' },
      { nameAr: 'سورينتو', nameEn: 'Sorento', slug: 'kia-sorento', bodyType: 'SUV' },
      { nameAr: 'نيرو', nameEn: 'Niro', slug: 'kia-niro', bodyType: 'SUV' },
      { nameAr: 'كارنفال', nameEn: 'Carnival', slug: 'kia-carnival', bodyType: 'MINIVAN' },
    ],
  },
  {
    nameAr: 'تويوتا',
    nameEn: 'Toyota',
    slug: 'toyota',
    isPopular: true,
    sortOrder: 3,
    models: [
      { nameAr: 'كورولا', nameEn: 'Corolla', slug: 'toyota-corolla', bodyType: 'SEDAN' },
      { nameAr: 'كامري', nameEn: 'Camry', slug: 'toyota-camry', bodyType: 'SEDAN' },
      { nameAr: 'بريوس', nameEn: 'Prius', slug: 'toyota-prius', bodyType: 'HATCHBACK' },
      { nameAr: 'يارس', nameEn: 'Yaris', slug: 'toyota-yaris', bodyType: 'SEDAN' },
      { nameAr: 'راف فور', nameEn: 'RAV4', slug: 'toyota-rav4', bodyType: 'SUV' },
      { nameAr: 'لاند كروزر', nameEn: 'Land Cruiser', slug: 'toyota-land-cruiser', bodyType: 'SUV' },
      { nameAr: 'هايلكس', nameEn: 'Hilux', slug: 'toyota-hilux', bodyType: 'PICKUP' },
      { nameAr: 'برادو', nameEn: 'Prado', slug: 'toyota-prado', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'مرسيدس بنز',
    nameEn: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    isPopular: true,
    sortOrder: 4,
    models: [
      { nameAr: 'A-Class', nameEn: 'A-Class', slug: 'mercedes-a-class', bodyType: 'SEDAN' },
      { nameAr: 'C-Class', nameEn: 'C-Class', slug: 'mercedes-c-class', bodyType: 'SEDAN' },
      { nameAr: 'E-Class', nameEn: 'E-Class', slug: 'mercedes-e-class', bodyType: 'SEDAN' },
      { nameAr: 'S-Class', nameEn: 'S-Class', slug: 'mercedes-s-class', bodyType: 'SEDAN' },
      { nameAr: 'GLA', nameEn: 'GLA', slug: 'mercedes-gla', bodyType: 'SUV' },
      { nameAr: 'GLC', nameEn: 'GLC', slug: 'mercedes-glc', bodyType: 'SUV' },
      { nameAr: 'GLE', nameEn: 'GLE', slug: 'mercedes-gle', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'ميتسوبيشي',
    nameEn: 'Mitsubishi',
    slug: 'mitsubishi',
    isPopular: true,
    sortOrder: 5,
    models: [
      { nameAr: 'لانسر', nameEn: 'Lancer', slug: 'mitsubishi-lancer', bodyType: 'SEDAN' },
      { nameAr: 'أوتلاندر', nameEn: 'Outlander', slug: 'mitsubishi-outlander', bodyType: 'SUV' },
      { nameAr: 'باجيرو', nameEn: 'Pajero', slug: 'mitsubishi-pajero', bodyType: 'SUV' },
      { nameAr: 'ASX', nameEn: 'ASX', slug: 'mitsubishi-asx', bodyType: 'SUV' },
      { nameAr: 'L200', nameEn: 'L200', slug: 'mitsubishi-l200', bodyType: 'PICKUP' },
    ],
  },
  {
    nameAr: 'نيسان',
    nameEn: 'Nissan',
    slug: 'nissan',
    isPopular: true,
    sortOrder: 6,
    models: [
      { nameAr: 'صني', nameEn: 'Sunny', slug: 'nissan-sunny', bodyType: 'SEDAN' },
      { nameAr: 'ألتيما', nameEn: 'Altima', slug: 'nissan-altima', bodyType: 'SEDAN' },
      { nameAr: 'سنترا', nameEn: 'Sentra', slug: 'nissan-sentra', bodyType: 'SEDAN' },
      { nameAr: 'قشقاي', nameEn: 'Qashqai', slug: 'nissan-qashqai', bodyType: 'SUV' },
      { nameAr: 'إكس تريل', nameEn: 'X-Trail', slug: 'nissan-x-trail', bodyType: 'SUV' },
      { nameAr: 'نافارا', nameEn: 'Navara', slug: 'nissan-navara', bodyType: 'PICKUP' },
      { nameAr: 'باترول', nameEn: 'Patrol', slug: 'nissan-patrol', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'فورد',
    nameEn: 'Ford',
    slug: 'ford',
    isPopular: true,
    sortOrder: 7,
    models: [
      { nameAr: 'فيوجن', nameEn: 'Fusion', slug: 'ford-fusion', bodyType: 'SEDAN' },
      { nameAr: 'فوكس', nameEn: 'Focus', slug: 'ford-focus', bodyType: 'SEDAN' },
      { nameAr: 'إكسبلورر', nameEn: 'Explorer', slug: 'ford-explorer', bodyType: 'SUV' },
      { nameAr: 'إيدج', nameEn: 'Edge', slug: 'ford-edge', bodyType: 'SUV' },
      { nameAr: 'إسكايب', nameEn: 'Escape', slug: 'ford-escape', bodyType: 'SUV' },
      { nameAr: 'F-150', nameEn: 'F-150', slug: 'ford-f-150', bodyType: 'PICKUP' },
    ],
  },
  {
    nameAr: 'شيفروليه',
    nameEn: 'Chevrolet',
    slug: 'chevrolet',
    isPopular: true,
    sortOrder: 8,
    models: [
      { nameAr: 'كروز', nameEn: 'Cruze', slug: 'chevrolet-cruze', bodyType: 'SEDAN' },
      { nameAr: 'ماليبو', nameEn: 'Malibu', slug: 'chevrolet-malibu', bodyType: 'SEDAN' },
      { nameAr: 'سبارك', nameEn: 'Spark', slug: 'chevrolet-spark', bodyType: 'HATCHBACK' },
      { nameAr: 'كابتيفا', nameEn: 'Captiva', slug: 'chevrolet-captiva', bodyType: 'SUV' },
      { nameAr: 'تاهو', nameEn: 'Tahoe', slug: 'chevrolet-tahoe', bodyType: 'SUV' },
      { nameAr: 'سوبربان', nameEn: 'Suburban', slug: 'chevrolet-suburban', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'بي إم دبليو',
    nameEn: 'BMW',
    slug: 'bmw',
    isPopular: true,
    sortOrder: 9,
    models: [
      { nameAr: 'الفئة الثالثة', nameEn: '3 Series', slug: 'bmw-3-series', bodyType: 'SEDAN' },
      { nameAr: 'الفئة الخامسة', nameEn: '5 Series', slug: 'bmw-5-series', bodyType: 'SEDAN' },
      { nameAr: 'الفئة السابعة', nameEn: '7 Series', slug: 'bmw-7-series', bodyType: 'SEDAN' },
      { nameAr: 'X5', nameEn: 'X5', slug: 'bmw-x5', bodyType: 'SUV' },
      { nameAr: 'iX3', nameEn: 'iX3', slug: 'bmw-ix3', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'هوندا',
    nameEn: 'Honda',
    slug: 'honda',
    isPopular: true,
    sortOrder: 10,
    models: [
      { nameAr: 'سيفيك', nameEn: 'Civic', slug: 'honda-civic', bodyType: 'SEDAN' },
      { nameAr: 'أكورد', nameEn: 'Accord', slug: 'honda-accord', bodyType: 'SEDAN' },
      { nameAr: 'CR-V', nameEn: 'CR-V', slug: 'honda-cr-v', bodyType: 'SUV' },
      { nameAr: 'e:NS1', nameEn: 'e:NS1', slug: 'honda-ens1', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'فولكسفاغن',
    nameEn: 'Volkswagen',
    slug: 'volkswagen',
    isPopular: true,
    sortOrder: 11,
    models: [
      { nameAr: 'جولف', nameEn: 'Golf', slug: 'vw-golf', bodyType: 'HATCHBACK' },
      { nameAr: 'باسات', nameEn: 'Passat', slug: 'vw-passat', bodyType: 'SEDAN' },
      { nameAr: 'تيجوان', nameEn: 'Tiguan', slug: 'vw-tiguan', bodyType: 'SUV' },
      { nameAr: 'ID.4', nameEn: 'ID.4', slug: 'vw-id4', bodyType: 'SUV' },
      { nameAr: 'ID.6', nameEn: 'ID.6', slug: 'vw-id6', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'بي واي دي',
    nameEn: 'BYD',
    slug: 'byd',
    isPopular: true,
    sortOrder: 12,
    models: [
      { nameAr: 'F3', nameEn: 'F3', slug: 'byd-f3', bodyType: 'SEDAN' },
      { nameAr: 'E2', nameEn: 'E2', slug: 'byd-e2', bodyType: 'HATCHBACK' },
      { nameAr: 'E3', nameEn: 'E3', slug: 'byd-e3', bodyType: 'SEDAN' },
      { nameAr: 'دولفين (Dolphin)', nameEn: 'Dolphin', slug: 'byd-dolphin', bodyType: 'HATCHBACK' },
      { nameAr: 'أتو 3 (Atto 3)', nameEn: 'Atto 3', slug: 'byd-atto-3', bodyType: 'SUV' },
      { nameAr: 'سيل (Seal)', nameEn: 'Seal', slug: 'byd-seal', bodyType: 'SEDAN' },
    ],
  },
  {
    nameAr: 'شانجان',
    nameEn: 'Changan',
    slug: 'changan',
    isPopular: true,
    sortOrder: 13,
    models: [
      { nameAr: 'إيدو', nameEn: 'Eado', slug: 'changan-eado', bodyType: 'SEDAN' },
      { nameAr: 'CS35', nameEn: 'CS35', slug: 'changan-cs35', bodyType: 'SUV' },
      { nameAr: 'CS55', nameEn: 'CS55', slug: 'changan-cs55', bodyType: 'SUV' },
      { nameAr: 'CS75', nameEn: 'CS75', slug: 'changan-cs75', bodyType: 'SUV' },
      { nameAr: 'UNI-K', nameEn: 'UNI-K', slug: 'changan-uni-k', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'لكزس',
    nameEn: 'Lexus',
    slug: 'lexus',
    isPopular: true,
    sortOrder: 14,
    models: [
      { nameAr: 'ES', nameEn: 'ES', slug: 'lexus-es', bodyType: 'SEDAN' },
      { nameAr: 'RX', nameEn: 'RX', slug: 'lexus-rx', bodyType: 'SUV' },
      { nameAr: 'LX', nameEn: 'LX', slug: 'lexus-lx', bodyType: 'SUV' },
    ],
  },
  {
    nameAr: 'جي إم سي',
    nameEn: 'GMC',
    slug: 'gmc',
    isPopular: true,
    sortOrder: 15,
    models: [
      { nameAr: 'يوكن', nameEn: 'Yukon', slug: 'gmc-yukon', bodyType: 'SUV' },
      { nameAr: 'تيرين', nameEn: 'Terrain', slug: 'gmc-terrain', bodyType: 'SUV' },
      { nameAr: 'سييرا', nameEn: 'Sierra', slug: 'gmc-sierra', bodyType: 'PICKUP' },
    ],
  },
  {
    nameAr: 'جيب',
    nameEn: 'Jeep',
    slug: 'jeep',
    isPopular: true,
    sortOrder: 16,
    models: [
      { nameAr: 'جراند شيروكي', nameEn: 'Grand Cherokee', slug: 'jeep-grand-cherokee', bodyType: 'SUV' },
      { nameAr: 'رانجلر', nameEn: 'Wrangler', slug: 'jeep-wrangler', bodyType: 'SUV' },
    ],
  },
  // Additional Supported Jordanian Market Brands (total 42 brands)
  { nameAr: 'أودي', nameEn: 'Audi', slug: 'audi', isPopular: false, sortOrder: 17, models: [{ nameAr: 'A4', nameEn: 'A4', slug: 'audi-a4', bodyType: 'SEDAN' }, { nameAr: 'Q5', nameEn: 'Q5', slug: 'audi-q5', bodyType: 'SUV' }] },
  { nameAr: 'أوبل', nameEn: 'Opel', slug: 'opel', isPopular: false, sortOrder: 18, models: [{ nameAr: 'أسترا', nameEn: 'Astra', slug: 'opel-astra', bodyType: 'SEDAN' }, { nameAr: 'كورسا', nameEn: 'Corsa', slug: 'opel-corsa', bodyType: 'HATCHBACK' }] },
  { nameAr: 'بيجو', nameEn: 'Peugeot', slug: 'peugeot', isPopular: false, sortOrder: 19, models: [{ nameAr: '3008', nameEn: '3008', slug: 'peugeot-3008', bodyType: 'SUV' }, { nameAr: '208', nameEn: '208', slug: 'peugeot-208', bodyType: 'HATCHBACK' }] },
  { nameAr: 'رينو', nameEn: 'Renault', slug: 'renault', isPopular: false, sortOrder: 20, models: [{ nameAr: 'ميجان', nameEn: 'Megane', slug: 'renault-megane', bodyType: 'SEDAN' }, { nameAr: 'داستر', nameEn: 'Duster', slug: 'renault-duster', bodyType: 'SUV' }] },
  { nameAr: 'سوزوكي', nameEn: 'Suzuki', slug: 'suzuki', isPopular: false, sortOrder: 21, models: [{ nameAr: 'سويفت', nameEn: 'Swift', slug: 'suzuki-swift', bodyType: 'HATCHBACK' }, { nameAr: 'فيتارا', nameEn: 'Vitara', slug: 'suzuki-vitara', bodyType: 'SUV' }] },
  { nameAr: 'مازدا', nameEn: 'Mazda', slug: 'mazda', isPopular: false, sortOrder: 22, models: [{ nameAr: 'مازدا 3', nameEn: 'Mazda 3', slug: 'mazda-3', bodyType: 'SEDAN' }, { nameAr: 'CX-5', nameEn: 'CX-5', slug: 'mazda-cx-5', bodyType: 'SUV' }] },
  { nameAr: 'جيلي', nameEn: 'Geely', slug: 'geely', isPopular: false, sortOrder: 23, models: [{ nameAr: 'كول راي', nameEn: 'Coolray', slug: 'geely-coolray', bodyType: 'SUV' }, { nameAr: 'إمجراند', nameEn: 'Emgrand', slug: 'geely-emgrand', bodyType: 'SEDAN' }] },
  { nameAr: 'شيري', nameEn: 'Chery', slug: 'chery', isPopular: false, sortOrder: 24, models: [{ nameAr: 'تيجو 7', nameEn: 'Tiggo 7', slug: 'chery-tiggo-7', bodyType: 'SUV' }, { nameAr: 'تيجو 8', nameEn: 'Tiggo 8', slug: 'chery-tiggo-8', bodyType: 'SUV' }] },
  { nameAr: 'جريت وول', nameEn: 'Great Wall', slug: 'great-wall', isPopular: false, sortOrder: 25, models: [{ nameAr: 'وينجل', nameEn: 'Wingle', slug: 'great-wall-wingle', bodyType: 'PICKUP' }, { nameAr: 'باور', nameEn: 'Poer', slug: 'great-wall-poer', bodyType: 'PICKUP' }] },
  { nameAr: 'هافال', nameEn: 'Haval', slug: 'haval', isPopular: false, sortOrder: 26, models: [{ nameAr: 'H6', nameEn: 'H6', slug: 'haval-h6', bodyType: 'SUV' }, { nameAr: 'جوليان', nameEn: 'Jolion', slug: 'haval-jolion', bodyType: 'SUV' }] },
  { nameAr: 'إم جي', nameEn: 'MG', slug: 'mg', isPopular: false, sortOrder: 27, models: [{ nameAr: 'MG5', nameEn: 'MG5', slug: 'mg-5', bodyType: 'SEDAN' }, { nameAr: 'ZS', nameEn: 'ZS', slug: 'mg-zs', bodyType: 'SUV' }] },
  { nameAr: 'تسلا', nameEn: 'Tesla', slug: 'tesla', isPopular: false, sortOrder: 28, models: [{ nameAr: 'Model 3', nameEn: 'Model 3', slug: 'tesla-model-3', bodyType: 'SEDAN' }, { nameAr: 'Model Y', nameEn: 'Model Y', slug: 'tesla-model-y', bodyType: 'SUV' }] },
  { nameAr: 'فولفو', nameEn: 'Volvo', slug: 'volvo', isPopular: false, sortOrder: 29, models: [{ nameAr: 'XC60', nameEn: 'XC60', slug: 'volvo-xc60', bodyType: 'SUV' }, { nameAr: 'XC90', nameEn: 'XC90', slug: 'volvo-xc90', bodyType: 'SUV' }] },
  { nameAr: 'جاكوار', nameEn: 'Jaguar', slug: 'jaguar', isPopular: false, sortOrder: 30, models: [{ nameAr: 'XF', nameEn: 'XF', slug: 'jaguar-xf', bodyType: 'SEDAN' }, { nameAr: 'F-Pace', nameEn: 'F-Pace', slug: 'jaguar-f-pace', bodyType: 'SUV' }] },
  { nameAr: 'لاند روفر', nameEn: 'Land Rover', slug: 'land-rover', isPopular: false, sortOrder: 31, models: [{ nameAr: 'رينج روفر', nameEn: 'Range Rover', slug: 'land-rover-range-rover', bodyType: 'SUV' }, { nameAr: 'ديفندر', nameEn: 'Defender', slug: 'land-rover-defender', bodyType: 'SUV' }] },
  { nameAr: 'بورش', nameEn: 'Porsche', slug: 'porsche', isPopular: false, sortOrder: 32, models: [{ nameAr: 'كايين', nameEn: 'Cayenne', slug: 'porsche-cayenne', bodyType: 'SUV' }, { nameAr: 'ماكان', nameEn: 'Macan', slug: 'porsche-macan', bodyType: 'SUV' }] },
  { nameAr: 'دودج', nameEn: 'Dodge', slug: 'dodge', isPopular: false, sortOrder: 33, models: [{ nameAr: 'تشارجر', nameEn: 'Charger', slug: 'dodge-charger', bodyType: 'SEDAN' }, { nameAr: 'تشالنجر', nameEn: 'Challenger', slug: 'dodge-challenger', bodyType: 'COUPE' }] },
  { nameAr: 'كرايسلر', nameEn: 'Chrysler', slug: 'chrysler', isPopular: false, sortOrder: 34, models: [{ nameAr: '300C', nameEn: '300C', slug: 'chrysler-300c', bodyType: 'SEDAN' }] },
  { nameAr: 'كاديلاك', nameEn: 'Cadillac', slug: 'cadillac', isPopular: false, sortOrder: 35, models: [{ nameAr: 'إسكاليد', nameEn: 'Escalade', slug: 'cadillac-escalade', bodyType: 'SUV' }] },
  { nameAr: 'لينكولن', nameEn: 'Lincoln', slug: 'lincoln', isPopular: false, sortOrder: 36, models: [{ nameAr: 'نافيجيتور', nameEn: 'Navigator', slug: 'lincoln-navigator', bodyType: 'SUV' }] },
  { nameAr: 'جيتور', nameEn: 'Jetour', slug: 'jetour', isPopular: false, sortOrder: 37, models: [{ nameAr: 'T2', nameEn: 'T2', slug: 'jetour-t2', bodyType: 'SUV' }, { nameAr: 'X70', nameEn: 'X70', slug: 'jetour-x70', bodyType: 'SUV' }] },
  { nameAr: 'دونغ فينغ', nameEn: 'Dongfeng', slug: 'dongfeng', isPopular: false, sortOrder: 38, models: [{ nameAr: 'فورتينج T5', nameEn: 'Forthing T5', slug: 'dongfeng-forthing-t5', bodyType: 'SUV' }] },
  { nameAr: 'زيكر', nameEn: 'Zeekr', slug: 'zeekr', isPopular: false, sortOrder: 39, models: [{ nameAr: '001', nameEn: '001', slug: 'zeekr-001', bodyType: 'HATCHBACK' }, { nameAr: 'X', nameEn: 'X', slug: 'zeekr-x', bodyType: 'SUV' }] },
  { nameAr: 'أفاتار', nameEn: 'Avatr', slug: 'avatr', isPopular: false, sortOrder: 40, models: [{ nameAr: '11', nameEn: '11', slug: 'avatr-11', bodyType: 'SUV' }, { nameAr: '12', nameEn: '12', slug: 'avatr-12', bodyType: 'SEDAN' }] },
  { nameAr: 'إكس بينغ', nameEn: 'Xpeng', slug: 'xpeng', isPopular: false, sortOrder: 41, models: [{ nameAr: 'G9', nameEn: 'G9', slug: 'xpeng-g9', bodyType: 'SUV' }, { nameAr: 'P7', nameEn: 'P7', slug: 'xpeng-p7', bodyType: 'SEDAN' }] },
  { nameAr: 'سكاي ويل', nameEn: 'Skywell', slug: 'skywell', isPopular: false, sortOrder: 42, models: [{ nameAr: 'ET5', nameEn: 'ET5', slug: 'skywell-et5', bodyType: 'SUV' }] },
];

export const VEHICLE_ATTRIBUTES_SEED = [
  // Fuel Types
  { attributeKey: 'FUEL_TYPE', optionValue: 'PETROL', labelAr: 'بنزين', labelEn: 'Petrol', sortOrder: 1 },
  { attributeKey: 'FUEL_TYPE', optionValue: 'DIESEL', labelAr: 'ديزل', labelEn: 'Diesel', sortOrder: 2 },
  { attributeKey: 'FUEL_TYPE', optionValue: 'HYBRID', labelAr: 'هايبرد', labelEn: 'Hybrid', sortOrder: 3 },
  { attributeKey: 'FUEL_TYPE', optionValue: 'ELECTRIC', labelAr: 'كهرباء', labelEn: 'Electric', sortOrder: 4 },
  { attributeKey: 'FUEL_TYPE', optionValue: 'PLUGIN_HYBRID', labelAr: 'هايبرد قابل للشحن (Plug-in)', labelEn: 'Plug-in Hybrid', sortOrder: 5 },

  // Transmission
  { attributeKey: 'TRANSMISSION', optionValue: 'AUTOMATIC', labelAr: 'أوتوماتيك', labelEn: 'Automatic', sortOrder: 1 },
  { attributeKey: 'TRANSMISSION', optionValue: 'MANUAL', labelAr: 'عادي', labelEn: 'Manual', sortOrder: 2 },

  // Condition
  { attributeKey: 'CONDITION', optionValue: 'USED', labelAr: 'مستعملة', labelEn: 'Used', sortOrder: 1 },
  { attributeKey: 'CONDITION', optionValue: 'NEW', labelAr: 'جديدة (صفر كم)', labelEn: 'New', sortOrder: 2 },

  // Import Origin
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'KOREA', labelAr: 'وارد كوري', labelEn: 'Korea', sortOrder: 1 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'USA', labelAr: 'وارد أمريكي', labelEn: 'USA', sortOrder: 2 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'GULF', labelAr: 'وارد خليجي', labelEn: 'Gulf', sortOrder: 3 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'EUROPE', labelAr: 'وارد أوروبي', labelEn: 'Europe', sortOrder: 4 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'JAPAN', labelAr: 'وارد ياباني', labelEn: 'Japan', sortOrder: 5 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'JORDAN', labelAr: 'وكالة الأردن (محلي)', labelEn: 'Jordan', sortOrder: 6 },
  { attributeKey: 'IMPORT_ORIGIN', optionValue: 'OTHER', labelAr: 'أخرى', labelEn: 'Other', sortOrder: 7 },

  // Customs Status
  { attributeKey: 'CUSTOMS_STATUS', optionValue: 'CUSTOMS_PAID', labelAr: 'جمرك أردني (مرخصة)', labelEn: 'Customs Paid', sortOrder: 1 },
  { attributeKey: 'CUSTOMS_STATUS', optionValue: 'CUSTOMS_UNPAID', labelAr: 'حرة (جمرك غير مدفوع)', labelEn: 'Customs Unpaid', sortOrder: 2 },
  { attributeKey: 'CUSTOMS_STATUS', optionValue: 'TRANSIT', labelAr: 'ترانزيت / إدخال مؤقت', labelEn: 'Transit', sortOrder: 3 },
  { attributeKey: 'CUSTOMS_STATUS', optionValue: 'OTHER', labelAr: 'أخرى', labelEn: 'Other', sortOrder: 4 },
] as const;
