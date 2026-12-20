import Link from 'next/link';
import { INITIAL_JORDAN_GOVERNORATES, MAIN_CATEGORIES_LIST } from '@/services/api';

export function Footer() {
  return (
    <footer className="bg-brand-800 text-white border-t border-brand-700 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-brand-700 border border-premium flex items-center justify-center font-extrabold text-premium">
                SJ
              </div>
              <span className="text-xl font-extrabold">سوق الأردن · SooqJordan</span>
            </div>
            <p className="text-sm text-brand-100 leading-relaxed">
              المنصة الأردنية المتكاملة للإعلانات المبوبة وبيع وشراء السيارات والعقارات والأجهزة في جميع محافظات المملكة الأردنية الهاشمية بالدينار الأردني.
            </p>
            <div className="pt-2 text-xs text-brand-100">
              العملة الرسمية: دينار أردني (د.أ / JOD) · مفتاح الدولة: +962
            </div>
          </div>

          {/* Column 2: Main Categories */}
          <div>
            <h3 className="text-sm font-bold text-premium mb-3">أقسام سوق الأردن</h3>
            <ul className="space-y-2 text-sm text-brand-100">
              {MAIN_CATEGORIES_LIST.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/?category=${encodeURIComponent(cat.slug)}#vehicles`} className="hover:text-white transition-colors">
                    {cat.nameAr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Jordanian Governorates */}
          <div>
            <h3 className="text-sm font-bold text-premium mb-3">المحافظات الأردنية (12 محافظة)</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-brand-100">
              {INITIAL_JORDAN_GOVERNORATES.map((gov) => (
                <span key={gov.id} className="hover:text-white transition-colors">
                  محافظة {gov.nameAr}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-premium mb-3">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-brand-100">
              <li>
                <a href="https://www.facebook.com/profile.php?id=61597600418600" className="hover:text-white">
                  سوق الأردن على فيسبوك
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/sooqjordan412/" className="hover:text-white">
                  سوق الأردن على إنستغرام
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@sooqjordan412" className="hover:text-white">
                  سوق الأردن على تيك توك
                </a>
              </li>
              <li>
                <a href="https://www.snapchat.com/@sooqjordan412" className="hover:text-white">
                  سوق الأردن على سناب شات
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@sooqjordan412" className="hover:text-white">
                  سوق الأردن على يوتيوب
                </a>
              </li>
              <li>
                <Link href="/ads/new" className="hover:text-white transition-colors">
                  إضافة إعلان سيارة أو عقار
                </Link>
              </li>
              <li>
                <span className="text-brand-100/80">توثيق الـ API: /api/docs</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-700 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-100 gap-4">
          <p>© {new Date().getFullYear()} سوق الأردن (SooqJordan). جميع الحقوق محفوظة للمملكة الأردنية الهاشمية.</p>
          <p>الهوية الرسمية: Royal Navy Blue (#1E3A8A) & Premium Gold (#D6A84B)</p>
        </div>
      </div>
    </footer>
  );
}
