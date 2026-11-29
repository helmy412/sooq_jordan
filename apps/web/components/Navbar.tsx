import Link from 'next/link';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-brand-800 text-white border-b border-brand-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-brand-700 border border-premium flex items-center justify-center font-extrabold text-lg text-premium shadow-sm">SJ</div>
              <div className="flex flex-col"><span className="text-xl font-extrabold tracking-tight text-white">سوق الأردن</span><span className="text-[11px] text-brand-100 font-medium -mt-1">SooqJordan.com · المملكة الأردنية الهاشمية</span></div>
            </Link>
            <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-brand-100">
              <Link href="/" className="hover:text-white transition-colors">الرئيسية</Link>
              <Link href="/#vehicles" className="hover:text-white transition-colors">حراج السيارات</Link>
              <Link href="/#categories" className="hover:text-white transition-colors">الأقسام (12)</Link>
              <Link href="/#governorates" className="hover:text-white transition-colors">محافظات الأردن</Link>
              <Link href="/messages" className="hover:text-white transition-colors">المحادثات</Link>
              <Link href="/auth" className="hover:text-white transition-colors">حسابي / دخول</Link>
              <Link href="/admin" className="hover:text-premium transition-colors">لوحة الإدارة</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-700 text-brand-100 border border-brand-500/30"><span>🇯🇴</span><span>الأردن · د.أ (JOD)</span></span>
            <Link href="/ads/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-brand-700 hover:bg-brand-500 text-white border border-premium/60 shadow-sm transition-all"><span>+ أضف إعلانك مجاناً</span></Link>
          </div>
        </div>
        <nav aria-label="التنقل الرئيسي" className="md:hidden -mx-4 px-4 pb-2 flex items-center gap-4 overflow-x-auto whitespace-nowrap text-xs font-semibold text-brand-100">
          <Link href="/" className="hover:text-white">الرئيسية</Link>
          <Link href="/#vehicles" className="hover:text-white">حراج السيارات</Link>
          <Link href="/#categories" className="hover:text-white">الأقسام (12)</Link>
          <Link href="/#governorates" className="hover:text-white">محافظات الأردن</Link>
          <Link href="/messages" className="hover:text-white">المحادثات</Link>
          <Link href="/auth" className="hover:text-white">حسابي / دخول</Link>
          <Link href="/admin" className="hover:text-premium">لوحة الإدارة</Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-500/30 bg-brand-700 px-2.5 py-1"><span>🇯🇴</span><span>الأردن · د.أ (JOD)</span></span>
        </nav>
      </div>
    </header>
  );
}
