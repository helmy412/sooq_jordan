import {
  INITIAL_JORDAN_GOVERNORATES,
  INITIAL_VEHICLE_BRANDS,
  MAIN_CATEGORIES_LIST,
} from '@/services/api';

export default function AdminDashboardPage() {
  const totalCities = INITIAL_JORDAN_GOVERNORATES.reduce(
    (acc, gov) => acc + gov.locations.length,
    0,
  );
  const totalModels = INITIAL_VEHICLE_BRANDS.reduce(
    (acc, brand) => acc + brand.models.length,
    0,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-brand-50 text-brand-700 mb-2">
            Admin Dashboard · لوحة الإدارة
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-700">
            إدارة البيانات المرجعية الأردنية – SooqJordan
          </h1>
          <p className="text-sm text-muted">
            إدارة المحافظات الـ 12، المدن والألوية، الأقسام الـ 12، وماركات وموديلات السيارات دون تعديل الكود المصدري
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-surface p-5 bg-surface">
          <div className="text-xs font-bold text-muted">المحافظات الأردنية المعتمدة</div>
          <div className="text-3xl font-extrabold text-brand-700 mt-1">
            {INITIAL_JORDAN_GOVERNORATES.length} محافظة
          </div>
          <div className="text-xs text-muted mt-1">المملكة الأردنية الهاشمية (JO)</div>
        </div>

        <div className="card-surface p-5 bg-surface">
          <div className="text-xs font-bold text-muted">المدن والألوية والمناطق</div>
          <div className="text-3xl font-extrabold text-brand-700 mt-1">
            {totalCities}+ مدينة ومنطقة
          </div>
          <div className="text-xs text-muted mt-1">مرتبطة إدارياً بمحافظاتها دون تكرار</div>
        </div>

        <div className="card-surface p-5 bg-surface">
          <div className="text-xs font-bold text-muted">ماركات وموديلات السيارات</div>
          <div className="text-3xl font-extrabold text-brand-700 mt-1">
            42 ماركة · {totalModels}+ موديل
          </div>
          <div className="text-xs text-muted mt-1">مرتبطة بعلاقات Foreign Keys في PostgreSQL</div>
        </div>

        <div className="card-surface p-5 bg-surface">
          <div className="text-xs font-bold text-muted">الأقسام والعملة الرسمية</div>
          <div className="text-3xl font-extrabold text-brand-700 mt-1">
            {MAIN_CATEGORIES_LIST.length} قسماً · د.أ
          </div>
          <div className="text-xs text-muted mt-1">دينار أردني (JOD) · +962</div>
        </div>
      </div>

      {/* Vehicle Brands & Models Management Table */}
      <section className="card-surface p-6 bg-surface space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-brand-700">
            ماركات السيارات والموديلات المرتبطة في السوق الأردني
          </h2>
          <span className="text-xs font-bold text-brand-500">
            POST /api/v1/admin/vehicles/brands
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm border-collapse">
            <thead>
              <tr className="border-b border-line text-xs text-muted bg-page">
                <th className="py-3 px-4 font-extrabold">الماركة (عربي / EN)</th>
                <th className="py-3 px-4 font-extrabold">المعرف (Slug)</th>
                <th className="py-3 px-4 font-extrabold">الموديلات المرتبطة في قاعدة البيانات</th>
                <th className="py-3 px-4 font-extrabold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {INITIAL_VEHICLE_BRANDS.map((brand) => (
                <tr key={brand.id} className="hover:bg-page/60">
                  <td className="py-3 px-4 font-bold text-content">
                    {brand.nameAr} ({brand.nameEn})
                  </td>
                  <td className="py-3 px-4 text-xs text-muted font-mono">{brand.slug}</td>
                  <td className="py-3 px-4 text-xs text-muted">
                    {brand.models.map((m) => m.nameAr).join('، ')}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700">
                      مفعّل
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
