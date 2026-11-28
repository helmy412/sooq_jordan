// ============================================================================
// SOOQJORDAN - DEVELOPMENT DEMO ADS SEED (Real Ads stored in PostgreSQL)
// Prices are ALWAYS in JOD (دينار أردني). Images are S3/CDN URLs only.
// This is development-only demo content; it is not hardcoded in the frontend.
// ============================================================================

import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const DEMO_ADS = [
  {
    referenceNumber: 'SJ-DEMO-101',
    title: 'كيا نيرو 2022 هايبرد فحص كامل 7 جيد جمرك أردني - إربد',
    description:
      'سيارة كيا نيرو موديل 2022 بحالة ممتازة، فحص شامل 7 جيد، جمرك أردني مرخص، وارد كوري، ماشية 42000 كم، بحالة الوكالة، والسعر 15000 دينار أردني قابل للتفاوض للجادين.',
    priceJod: 15000,
    governorateSlug: 'irbid',
    locationSlug: 'irbid-city',
    categorySlug: 'cars-vehicles',
    brandSlug: 'kia',
    modelSlug: 'kia-niro',
    manufacturingYear: 2022,
    mileageKm: 42000,
    fuelType: 'HYBRID' as const,
    transmission: 'AUTOMATIC' as const,
    condition: 'USED' as const,
    importOrigin: 'KOREA' as const,
    customsStatus: 'CUSTOMS_PAID' as const,
    bodyType: 'SUV' as const,
    isFeatured: true,
  },
  {
    referenceNumber: 'SJ-DEMO-102',
    title: 'بي واي دي أتو 3 2024 كهرباء بالكامل - وكالة الأردن - عمّان',
    description:
      'سيارة BYD Atto 3 موديل 2024 كهرباء 100%، وكالة الأردن، بطارية كبيرة، ماشية 11000 كم، بحالة الوكالة مع كامل الإضافات والضمان.',
    priceJod: 18500,
    governorateSlug: 'amman',
    locationSlug: 'amman-khalda',
    categorySlug: 'cars-vehicles',
    brandSlug: 'byd',
    modelSlug: 'byd-atto-3',
    manufacturingYear: 2024,
    mileageKm: 11000,
    fuelType: 'ELECTRIC' as const,
    transmission: 'AUTOMATIC' as const,
    condition: 'USED' as const,
    importOrigin: 'JORDAN' as const,
    customsStatus: 'CUSTOMS_PAID' as const,
    bodyType: 'SUV' as const,
    isFeatured: true,
  },
  {
    referenceNumber: 'SJ-DEMO-103',
    title: 'هيونداي أفانتي 2020 وارد كوري المنطقة الحرة الزرقاء',
    description:
      'هيونداي أفانتي موديل 2020، وارد كوري من المنطقة الحرة الزرقاء، بنزين، أوتوماتيك، ماشية 68000 كم، بحالة جيدة جداً.',
    priceJod: 11800,
    governorateSlug: 'zarqa',
    locationSlug: 'zarqa-free-zone',
    categorySlug: 'cars-vehicles',
    brandSlug: 'hyundai',
    modelSlug: 'hyundai-avante',
    manufacturingYear: 2020,
    mileageKm: 68000,
    fuelType: 'PETROL' as const,
    transmission: 'AUTOMATIC' as const,
    condition: 'USED' as const,
    importOrigin: 'KOREA' as const,
    customsStatus: 'CUSTOMS_UNPAID' as const,
    bodyType: 'SEDAN' as const,
    isFeatured: false,
  },
  {
    referenceNumber: 'SJ-DEMO-104',
    title: 'تويوتا كامري 2021 هايبرد وارد أمريكي فحص كامل - عمان',
    description:
      'تويوتا كامري 2021 هايبرد وارد أمريكي، جمرك أردني مدفوع، فحص كامل، ماشية 54000 كم، بحالة ممتازة.',
    priceJod: 17200,
    governorateSlug: 'amman',
    locationSlug: 'amman-tla-al-ali',
    categorySlug: 'cars-vehicles',
    brandSlug: 'toyota',
    modelSlug: 'toyota-camry',
    manufacturingYear: 2021,
    mileageKm: 54000,
    fuelType: 'HYBRID' as const,
    transmission: 'AUTOMATIC' as const,
    condition: 'USED' as const,
    importOrigin: 'USA' as const,
    customsStatus: 'CUSTOMS_PAID' as const,
    bodyType: 'SEDAN' as const,
    isFeatured: false,
  },
];

async function main() {
  console.log('🚗 Seeding SooqJordan demo vehicle ads (JOD)...');

  const passwordHash = await argon2.hash('DemoSeller#2026', { type: argon2.argon2id });
  const seller = await prisma.user.upsert({
    where: { phone: '+962790000001' },
    update: {},
    create: {
      phone: '+962790000001',
      fullName: 'معرض سوق الأردن التجريبي',
      passwordHash,
      role: 'DEALER',
      isVerified: true,
      whatsappEnabled: true,
    },
  });

  for (const ad of DEMO_ADS) {
    const governorate = await prisma.governorate.findUnique({
      where: { slug: ad.governorateSlug },
    });
    const location = await prisma.location.findUnique({ where: { slug: ad.locationSlug } });
    const category = await prisma.category.findUnique({ where: { slug: ad.categorySlug } });
    const brand = await prisma.vehicleBrand.findUnique({ where: { slug: ad.brandSlug } });
    const model = await prisma.vehicleModel.findUnique({ where: { slug: ad.modelSlug } });
    const vehicleCategory = await prisma.vehicleCategory.findFirst({
      where: { bodyType: ad.bodyType },
    });

    if (!governorate || !location || !category || !brand || !model) {
      throw new Error(`Missing reference data for ad ${ad.referenceNumber}`);
    }
    if (location.governorateId !== governorate.id || model.brandId !== brand.id) {
      throw new Error(`Invalid relational data for ad ${ad.referenceNumber}`);
    }

    const existing = await prisma.ad.findUnique({
      where: { referenceNumber: ad.referenceNumber },
    });
    if (existing) continue;

    await prisma.ad.create({
      data: {
        referenceNumber: ad.referenceNumber,
        userId: seller.id,
        categoryId: category.id,
        governorateId: governorate.id,
        locationId: location.id,
        title: ad.title,
        slug: `${ad.referenceNumber.toLowerCase()}-${ad.modelSlug}`,
        description: ad.description,
        priceJod: ad.priceJod,
        currency: 'JOD',
        adType: 'FOR_SALE',
        status: 'ACTIVE',
        isFeatured: ad.isFeatured,
        contactPhone: '+962795551234',
        allowWhatsapp: true,
        publishedAt: new Date(Date.now() - Math.random() * 86400000),
        images: {
          create: [
            {
              s3Key: `demo/${ad.referenceNumber.toLowerCase()}-1.jpg`,
              imageUrl: `https://media.sooqjordan.com/demo/${ad.referenceNumber.toLowerCase()}-1.jpg`,
              altText: ad.title,
              isPrimary: true,
              sortOrder: 0,
            },
          ],
        },
        vehicleListing: {
          create: {
            brandId: brand.id,
            modelId: model.id,
            vehicleCategoryId: vehicleCategory?.id,
            manufacturingYear: ad.manufacturingYear,
            mileageKm: ad.mileageKm,
            fuelType: ad.fuelType,
            transmission: ad.transmission,
            bodyType: ad.bodyType,
            condition: ad.condition,
            importOrigin: ad.importOrigin,
            customsStatus: ad.customsStatus,
          },
        },
      },
    });
  }

  console.log(`✅ Created ${DEMO_ADS.length} Jordanian vehicle ads priced in JOD.`);
}

main()
  .catch((error) => {
    console.error('❌ Demo ads seed error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
