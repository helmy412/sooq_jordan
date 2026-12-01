import Link from 'next/link';
import { NavbarAccount } from './NavbarAccount';
import { NavbarFilter } from './NavbarFilter';
import { INITIAL_JORDAN_GOVERNORATES, MAIN_CATEGORIES_LIST } from '@/services/api';

const categories = MAIN_CATEGORIES_LIST.map(({ slug, nameAr }) => ({ slug, nameAr }));
const governorates = INITIAL_JORDAN_GOVERNORATES.map(({ slug, nameAr }) => ({ slug, nameAr }));

function ListingMenus() {
  return <>
    <NavbarFilter label="الأقسام (12)" parameter="category" allLabel="كل الأقسام" options={categories} />
    <NavbarFilter label="محافظات الأردن" parameter="governorate" allLabel="جميع المحافظات" options={governorates} />
  </>;
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-brand-800 text-white border-b border-brand-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-brand-700 border border-premium flex items-center justify-center font-extrabold text-lg text-premium shadow-sm">SJ</div>
              <div className="flex flex-col"><span className="whitespace-nowrap text-base font-extrabold tracking-tight text-white sm:text-xl">سوق الأردن</span><span className="hidden text-[11px] text-brand-100 font-medium -mt-1 sm:block">SooqJordan.com · المملكة الأردنية الهاشمية</span></div>
            </Link>
            <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-brand-100">
              <Link href="/" className="hover:text-white transition-colors">الرئيسية</Link>
              <ListingMenus />
            </nav>
          </div>
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-700 text-brand-100 border border-brand-500/30"><span>🇯🇴</span><span>الأردن · د.أ (JOD)</span></span>
            <Link href="/ads/new" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-brand-700 hover:bg-brand-500 text-white border border-premium/60 shadow-sm transition-all"><span>+ أضف إعلانك مجاناً</span></Link>
            <NavbarAccount />
          </div>
        </div>
        <nav aria-label="التنقل الرئيسي" className="lg:hidden -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 whitespace-nowrap px-4 pb-2 text-xs font-semibold text-brand-100">
          <Link href="/" className="hover:text-white">الرئيسية</Link>
          <ListingMenus />
          <Link href="/ads/new" className="hover:text-white sm:hidden">+ أضف إعلانك مجاناً</Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-500/30 bg-brand-700 px-2.5 py-1"><span>🇯🇴</span><span>الأردن · د.أ (JOD)</span></span>
        </nav>
      </div>
    </header>
  );
}
