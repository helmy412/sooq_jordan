// ============================================================================
// SOOQJORDAN - RICH DEMO MARKETPLACE DATA (Jordanian cities, prices in JOD)
// Images: free-to-use Pexels photos saved locally under apps/web/public/media
// ============================================================================

import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

interface DemoAd {
  ref: string;
  category: string;
  title: string;
  description: string;
  priceJod: number;
  gov: string;
  loc: string;
  images: string[];
  featured?: boolean;
  vehicle?: { brand: string; model: string; year: number; km: number; fuel: string };
}

const ADS: DemoAd[] = [
  // ===== Cars & Vehicles =====
  { ref:'SJ-DEMO-201', category:'cars-vehicles', title:'بي إم دبليو الفئة الثالثة 2018 – بحالة ممتازة', description:'سيارة BMW سيرية 3 موديل 2018، بحالة الوكالة، ماشية 78000 كم، بنزين، أوتوماتيك، فحص كامل وجمرك أردني مدفوع.', priceJod:14900, gov:'amman', loc:'amman-abdoun', images:['/media/p_170811.jpg'], featured:true, vehicle:{brand:'bmw',model:'bmw-3-series',year:2018,km:78000,fuel:'PETROL'} },
  { ref:'SJ-DEMO-202', category:'cars-vehicles', title:'سيارة رياضية كوبيه 2019 – صيانة منتظمة', description:'سيارة كوبيه رياضية بحالة ممتازة، صيانة منتظمة في الوكالة، ماشية 42000 كم، أوتوماتيك، جمرك أردني.', priceJod:22500, gov:'amman', loc:'amman-khalda', images:['/media/p_210019.jpg'], featured:true, vehicle:{brand:'bmw',model:'bmw-3-series',year:2019,km:42000,fuel:'PETROL'} },
  { ref:'SJ-DEMO-203', category:'cars-vehicles', title:'سيارة سوبر سبورت للبيع – عمان', description:'سيارة رياضية فاخرة بحالة استثنائية، مسافة قليلة، متوفرة للمعاينة في عمّان.', priceJod:58000, gov:'amman', loc:'amman-tla-al-ali', images:['/media/p_3802510.jpg'] },
  { ref:'SJ-DEMO-204', category:'cars-vehicles', title:'هيونداي توسان 2021 دفع رباعي', description:'هيونداي توسان 2021 فل اوبشن، كاميرات وحساسات، ماشية 35000 كم، جمرك أردني.', priceJod:16900, gov:'irbid', loc:'irbid-city', images:['/media/p_170811.jpg'], vehicle:{brand:'hyundai',model:'hyundai-tucson',year:2021,km:35000,fuel:'PETROL'} },

  // ===== Real Estate =====
  { ref:'SJ-DEMO-205', category:'real-estate', title:'شقة طابقية للبيع في الجبيهة – 185 م²', description:'شقة واسعة طابقية، 3 غرف نوم، صالة كبيرة، مطبخ مجهز، إطلالة مميزة وموقف سيارتين.', priceJod:79000, gov:'amman', loc:'amman-jubeiha', images:['/media/p_6588599.jpg','/media/p_7214166.jpg'], featured:true },
  { ref:'SJ-DEMO-206', category:'real-estate', title:'فيلا للإيجار في خلدا – مفروشة بالكامل', description:'فيلا فاخرة للإيجار السنوي، 5 غرف، مسبح، حديقة، مفروشة بأثاث حديث، قريبة من المدارس والخدمات.', priceJod:14500, gov:'amman', loc:'amman-khalda', images:['/media/p_276724.jpg','/media/p_164595.jpg'] },
  { ref:'SJ-DEMO-207', category:'real-estate', title:'شقة عصرية للبيع في إربد – إطلالة مطلة', description:'شقة حديثة التشطيب، غرفتين، صالة، مطبخ، بالقرب من الجامعة والخدمات، سعر مناسب.', priceJod:42000, gov:'irbid', loc:'irbid-city', images:['/media/p_10982756.jpg'] },
  { ref:'SJ-DEMO-208', category:'real-estate', title:'أرض سكنية للبيع في السلط – موقع مميز', description:'أرض سكنية مساحتها 1200 متر مربع، موقع مميز، خدمات كهرباء وماء، قريبة من الطريق الرئيسي.', priceJod:28500, gov:'balqa', loc:'balqa-salt', images:['/media/p_38645242.jpg'] },

  // ===== Furniture & Tables =====
  { ref:'SJ-DEMO-209', category:'furniture', title:'طاولة سيت خشبية مع 6 كراسي – جديدة', description:'طاولة سيت خشبية فاخرة مع ستة كراسي، خشب طبيعي، بحالة جديدة، مناسبة لغرفة المعيشة أو المكتب.', priceJod:480, gov:'amman', loc:'amman-sweileh', images:['/media/p_19846386.jpg','/media/p_8583931.jpg'], featured:true },
  { ref:'SJ-DEMO-210', category:'furniture', title:'كنبة مودرن بحالة ممتازة', description:'كنبة مودرن ثلاثية المقاعد، قماش عالي الجودة، بحالة ممتازة ونظيفة جداً، الاستلام من عمّان.', priceJod:350, gov:'amman', loc:'amman-tabarbour', images:['/media/p_2440471.jpg'] },
  { ref:'SJ-DEMO-211', category:'furniture', title:'طاولة طعام خشبية مستعملة بحالة جيدة', description:'طاولة طعام خشبية مع أربعة كراسي، بحالة جيدة، مناسبة للمنزل أو المكتب.', priceJod:210, gov:'zarqa', loc:'zarqa-russeifa', images:['/media/p_8583931.jpg'] },

  // ===== Animals & Birds (حمام / طيور) =====
  { ref:'SJ-DEMO-212', category:'animals-birds', title:'حمام زاجل للبيع – طيور مدربة', description:'حمام زاجل أصيل بحالة صحية ممتازة، مطعم ومعتاد، متوفر بعدد محدود، للمعاينة في إربد.', priceJod:85, gov:'irbid', loc:'irbid-ramtha', images:['/media/p_15345153.jpg','/media/p_19896047.jpg'], featured:true },
  { ref:'SJ-DEMO-213', category:'animals-birds', title:'زوج حمام للبيع – من_zone الرمثا', description:'زوج حمام بحالة ممتازة، سليم وصحي، مع القفص، للبيع في الرمثا – محافظة إربد.', priceJod:60, gov:'irbid', loc:'irbid-ramtha', images:['/media/p_28381516.jpg'] },
  { ref:'SJ-DEMO-214', category:'animals-birds', title:'ببغاوات ملونة للبيع', description:'ببغاوات ملونة بحالة ممتازة، تطعم وتعيش في قفص كبير، مناسبة للهواة.', priceJod:120, gov:'amman', loc:'amman-marka', images:['/media/p_1027594.jpg'] },

  // ===== Mobile Phones & Electronics =====
  { ref:'SJ-DEMO-215', category:'mobiles-phones', title:'آيفون 13 برو – 256 جيجا بحالة ممتازة', description:'آيفون 13 برو سعة 256 جيجا، بحالة ممتازة، البطارية ممتازة، مع العلبة والشاحن الأصلي.', priceJod:420, gov:'amman', loc:'amman-abdoun', images:['/media/p_699122.jpg'], featured:true },
  { ref:'SJ-DEMO-216', category:'mobiles-phones', title:'آيفون أبيض مستعمل بحالة جيدة', description:'هاتف آيفون بحالة جيدة، يعمل بكفاءة، الشاشة سليمة، السعر قابل للتفاوض.', priceJod:185, gov:'zarqa', loc:'zarqa-city', images:['/media/p_48605.jpg'] },
  { ref:'SJ-DEMO-217', category:'electronics', title:'لابتوب للبيع – بحالة ممتازة', description:'لابتوب خفيف ومناسب للعمل والدراسة، بحالة ممتازة، البطارية تدوم طويلاً، مع الشاحن.', priceJod:280, gov:'irbid', loc:'irbid-city', images:['/media/p_8092365.jpg'] },

  // ===== Home Supplies =====
  { ref:'SJ-DEMO-218', category:'home-supplies', title:'غسالة ملابس أوتوماتيك بحالة ممتازة', description:'غسالة ملابس تحميل أمامي، سعة 8 كجم، بحالة ممتازة ونظيفة، تعمل بكفاءة عالية.', priceJod:190, gov:'amman', loc:'amman-sahab', images:['/media/p_8774444.jpg','/media/p_17158638.jpg'] },

  // ===== Heavy Equipment =====
  { ref:'SJ-DEMO-219', category:'heavy-equipment', title:'حفار صغير للبيع – بحالة تشغيل ممتازة', description:'حفار صغير مستعمل، بحالة تشغيل ممتازة، يستخدم في أعمال الحفر والبناء، متوفر للمعاينة.', priceJod:14500, gov:'zarqa', loc:'zarqa-free-zone', images:['/media/p_36657008.jpg','/media/p_25559747.jpg'], featured:true },

  // ===== Jobs & Services / Public Services / Misc =====
  { ref:'SJ-DEMO-220', category:'jobs-services', title:'مطلوب مهندس موقع – دوام كامل في عمّان', description:'شركة إنشاءات تطلب مهندس موقع بخبرة سنتين فأكثر، راتب مجزي وفرص تدريب مستمرة.', priceJod:950, gov:'amman', loc:'amman-city', images:['/media/p_8092365.jpg'] },
  { ref:'SJ-DEMO-221', category:'public-services', title:'خدمة نقل وتوصيل داخل عمّان', description:'خدمة نقل سريعة وموثوقة لجميع مناطق عمّان، أسعار تنافسية، تواصل مباشر عبر واتساب.', priceJod:25, gov:'amman', loc:'amman-city', images:['/media/p_170811.jpg'] },
  { ref:'SJ-DEMO-222', category:'miscellaneous', title:'سماعات رأس بحالة ممتازة', description:'سماعات رأس بجودة صوت ممتازة، بحالة ممتازة، مع الحافظة والكابل.', priceJod:45, gov:'balqa', loc:'balqa-salt', images:['/media/p_2440471.jpg'] },
  { ref:'SJ-DEMO-223', category:'clothing-accessories', title:'ساعة يد فاخرة للبيع', description:'ساعة يد بحالة ممتازة، تصميم أنيق، مناسبة للرجال، مع العلبة الأصلية.', priceJod:120, gov:'amman', loc:'amman-jubeiha', images:['/media/p_48605.jpg'] },
];

async function main() {
  const hash = await argon2.hash('DemoSeller#2026', { type: argon2.argon2id });
  const seller = await prisma.user.upsert({
    where: { phone: '+962790000002' },
    update: {},
    create: { phone: '+962790000002', fullName: 'معرض سوق الأردن للإعلانات', passwordHash: hash, role: 'DEALER', isVerified: true, whatsappEnabled: true },
  });

  let created = 0;
  for (const ad of ADS) {
    if (await prisma.ad.findUnique({ where: { referenceNumber: ad.ref } })) continue;
    const cat = await prisma.category.findUnique({ where: { slug: ad.category } });
    const gov = await prisma.governorate.findUnique({ where: { slug: ad.gov } });
    const loc = await prisma.location.findUnique({ where: { slug: ad.loc } });
    if (!cat || !gov || !loc) throw new Error(`Missing reference data for ${ad.ref}`);

    await prisma.ad.create({
      data: {
        referenceNumber: ad.ref,
        userId: seller.id,
        categoryId: cat.id,
        governorateId: gov.id,
        locationId: loc.id,
        title: ad.title,
        slug: `${ad.ref.toLowerCase()}-${Math.random().toString(36).slice(2, 8)}`,
        description: ad.description,
        priceJod: ad.priceJod,
        currency: 'JOD',
        adType: 'FOR_SALE',
        status: 'ACTIVE',
        isFeatured: ad.featured ?? false,
        contactPhone: '+962795551234',
        allowWhatsapp: true,
        publishedAt: new Date(Date.now() - Math.random() * 172800000),
        images: {
          create: ad.images.map((url, index) => ({
            s3Key: `pexels-free/${ad.ref.toLowerCase()}-${index + 1}`,
            imageUrl: url,
            altText: ad.title,
            isPrimary: index === 0,
            sortOrder: index,
          })),
        },
        ...(ad.vehicle
          ? {
              vehicleListing: {
                create: {
                  brandId: (await prisma.vehicleBrand.findUnique({ where: { slug: ad.vehicle.brand } }))!.id,
                  modelId: (await prisma.vehicleModel.findUnique({ where: { slug: ad.vehicle.model } }))!.id,
                  manufacturingYear: ad.vehicle.year,
                  mileageKm: ad.vehicle.km,
                  fuelType: ad.vehicle.fuel as 'PETROL',
                  transmission: 'AUTOMATIC',
                  condition: 'USED',
                  importOrigin: 'KOREA',
                  customsStatus: 'CUSTOMS_PAID',
                  bodyType: 'SEDAN',
                },
              },
            }
          : {}),
      },
    });
    created++;
  }

  console.log(`✅ Seeded ${created} new marketplace ads with ${ADS.length} Pexels image sets.`);
}

main()
  .catch((e) => {
    console.error('❌ Marketplace seed error:', e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
