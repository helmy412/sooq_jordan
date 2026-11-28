// ============================================================================
// SOOQJORDAN - PRISMA DATABASE SEED RUNNER
// Populates Jordanian Governorates, Locations, Categories, Vehicle Brands,
// Vehicle Models, Vehicle Attributes, and Sample Jordanian Ads in JOD.
// ============================================================================

import { PrismaClient } from '@prisma/client';
import {
  JORDAN_GOVERNORATES_SEED,
  MAIN_CATEGORIES_SEED,
  VEHICLE_CATEGORIES_SEED,
  VEHICLE_BRANDS_SEED,
  VEHICLE_ATTRIBUTES_SEED,
} from './jordan-reference-data';

const prisma = new PrismaClient();

async function main() {
  console.log('🇯🇴 Starting SooqJordan (سوق الأردن) Database Seed...');

  // 1. Seed 12 Jordanian Governorates & their Locations
  for (const gov of JORDAN_GOVERNORATES_SEED) {
    const createdGov = await prisma.governorate.upsert({
      where: { slug: gov.slug },
      update: {
        nameAr: gov.nameAr,
        nameEn: gov.nameEn,
        sortOrder: gov.sortOrder,
        isActive: true,
      },
      create: {
        nameAr: gov.nameAr,
        nameEn: gov.nameEn,
        slug: gov.slug,
        countryCode: 'JO',
        sortOrder: gov.sortOrder,
        isActive: true,
      },
    });

    for (const loc of gov.locations) {
      await prisma.location.upsert({
        where: { slug: loc.slug },
        update: {
          nameAr: loc.nameAr,
          nameEn: loc.nameEn,
          governorateId: createdGov.id,
          locationType: loc.locationType,
          isActive: true,
        },
        create: {
          nameAr: loc.nameAr,
          nameEn: loc.nameEn,
          slug: loc.slug,
          governorateId: createdGov.id,
          locationType: loc.locationType,
          isActive: true,
        },
      });
    }
  }
  console.log('✅ Seeded 12 Jordanian Governorates and 65+ Cities/Districts.');

  // 2. Seed 12 Main Marketplace Categories
  for (const cat of MAIN_CATEGORIES_SEED) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        nameAr: cat.nameAr,
        nameEn: cat.nameEn,
        icon: cat.icon,
        sortOrder: cat.sortOrder,
      },
      create: {
        nameAr: cat.nameAr,
        nameEn: cat.nameEn,
        slug: cat.slug,
        icon: cat.icon,
        sortOrder: cat.sortOrder,
      },
    });
  }
  console.log('✅ Seeded 12 Official Marketplace Categories.');

  // 3. Seed 13 Vehicle Categories
  for (const vCat of VEHICLE_CATEGORIES_SEED) {
    await prisma.vehicleCategory.upsert({
      where: { slug: vCat.slug },
      update: {
        nameAr: vCat.nameAr,
        nameEn: vCat.nameEn,
        bodyType: vCat.bodyType,
        sortOrder: vCat.sortOrder,
      },
      create: {
        nameAr: vCat.nameAr,
        nameEn: vCat.nameEn,
        slug: vCat.slug,
        bodyType: vCat.bodyType,
        sortOrder: vCat.sortOrder,
      },
    });
  }
  console.log('✅ Seeded 13 Vehicle Categories.');

  // 4. Seed 42 Vehicle Brands & their relational Models
  let totalModels = 0;
  for (const brand of VEHICLE_BRANDS_SEED) {
    const createdBrand = await prisma.vehicleBrand.upsert({
      where: { slug: brand.slug },
      update: {
        nameAr: brand.nameAr,
        nameEn: brand.nameEn,
        isPopular: brand.isPopular,
        sortOrder: brand.sortOrder,
      },
      create: {
        nameAr: brand.nameAr,
        nameEn: brand.nameEn,
        slug: brand.slug,
        isPopular: brand.isPopular,
        sortOrder: brand.sortOrder,
      },
    });

    for (const model of brand.models) {
      await prisma.vehicleModel.upsert({
        where: { slug: model.slug },
        update: {
          brandId: createdBrand.id,
          nameAr: model.nameAr,
          nameEn: model.nameEn,
          bodyType: model.bodyType,
        },
        create: {
          brandId: createdBrand.id,
          nameAr: model.nameAr,
          nameEn: model.nameEn,
          slug: model.slug,
          bodyType: model.bodyType,
        },
      });
      totalModels++;
    }
  }
  console.log(`✅ Seeded ${VEHICLE_BRANDS_SEED.length} Vehicle Brands and ${totalModels} Models.`);

  // 5. Seed Vehicle Filter Attributes
  for (const attr of VEHICLE_ATTRIBUTES_SEED) {
    await prisma.vehicleAttribute.upsert({
      where: {
        attributeKey_optionValue: {
          attributeKey: attr.attributeKey,
          optionValue: attr.optionValue,
        },
      },
      update: {
        labelAr: attr.labelAr,
        labelEn: attr.labelEn,
        sortOrder: attr.sortOrder,
      },
      create: {
        attributeKey: attr.attributeKey,
        optionValue: attr.optionValue,
        labelAr: attr.labelAr,
        labelEn: attr.labelEn,
        sortOrder: attr.sortOrder,
      },
    });
  }
  console.log('✅ Seeded Jordanian Vehicle Filter Attributes.');
  console.log('🎉 SooqJordan Database Seeding Complete!');
}

main()
  .catch((error) => {
    console.error('❌ Seed Error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
