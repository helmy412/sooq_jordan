import Link from 'next/link';
import {
  fetchGovernoratesFromApi,
  fetchVehicleBrandsFromApi,
  MAIN_CATEGORIES_LIST,
} from '@/services/api';
import { MarketplaceExplorer } from '@/components/MarketplaceExplorer';

export default async function HomePage({ searchParams }: {
  searchParams: Promise<{ category?: string | string[]; governorate?: string | string[] }>;
}) {
  const [governorates, brands] = await Promise.all([
    fetchGovernoratesFromApi(),
    fetchVehicleBrandsFromApi(),
  ]);
  const query = await searchParams;
  const category = MAIN_CATEGORIES_LIST.find(item => item.slug === query.category)?.slug ?? 'ALL';
  const governorate = governorates.find(item => item.slug === query.governorate)?.slug ?? 'ALL';

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Banner - Royal Navy Identity */}
      <section className="bg-brand-800 text-white border-b border-brand-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-brand-700 text-premium border border-premium/50">
              <span>🇯🇴</span>
              <span>منصة الإعلانات المبوبة الأردنية الأولى · SooqJordan</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              بيع واشتري في{' '}
              <span className="text-premium">سوق الأردن</span> بكل سهولة وأمان
            </h1>

            <p className="text-base sm:text-lg text-brand-100 leading-relaxed">
              تصفح آلاف الإعلانات للسيارات، العقارات، الجوالات، والأجهزة في عمّان، إربد، الزرقاء وكافة محافظات المملكة الـ 12 بالدينار الأردني (د.أ).
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/ads/new"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold bg-brand-500 hover:bg-brand-700 text-white shadow-sm transition-colors"
              >
                <span>+ أضف إعلان سيارة أو عقار الآن</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <MarketplaceExplorer
          key={`${category}:${governorate}`}
          initialCategory={category}
          initialGovernorate={governorate}
          governorates={governorates}
          brands={brands}
          categories={MAIN_CATEGORIES_LIST}
        />

        {/* Jordanian 12 Governorates Directory Section */}
        <section id="governorates" className="card-surface p-6 bg-surface">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl font-extrabold text-brand-700">
                دليل محافظات ومدن المملكة الأردنية الهاشمية (12 محافظة)
              </h2>
              <p className="text-xs text-muted">
                تقسيم جغرافي وإداري دقيق يفصل بين المحافظة واللواء والمدينة والمنطقة دون تكرار
              </p>
            </div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-brand-50 text-brand-700">
              الأردن فقط · JO (+962)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {governorates.map((gov) => (
              <div
                key={gov.id}
                className="p-4 rounded-xl border border-line bg-page hover:border-brand-500 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-extrabold text-brand-700">
                    محافظة {gov.nameAr}
                  </h3>
                  <span className="text-[11px] font-semibold text-muted">
                    {gov.locations.length} مناطق
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {gov.locations.map((l) => l.nameAr).join('، ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
