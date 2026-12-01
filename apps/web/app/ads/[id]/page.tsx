'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { getAccountSession, refreshAccountSession, subscribeToAccountSession } from '@/services/account-session';
import {
  fetchAdByIdFromApi,
  resolveImageUrl,
  type AdDetail,
} from '@/services/ads';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production' ? '/api/v1' : 'http://localhost:4000/api/v1');
const countryNames = new Intl.DisplayNames(['ar'], { type: 'region', fallback: 'none' });

const FUEL: Record<string, string> = {
  PETROL: 'بنزين',
  DIESEL: 'ديزل',
  HYBRID: 'هايبرد',
  ELECTRIC: 'كهرباء',
  PLUGIN_HYBRID: 'هايبرد قابل للشحن (Plug-in)',
};
const TRANSMISSION: Record<string, string> = { AUTOMATIC: 'أوتوماتيك', MANUAL: 'عادي' };
const CONDITION: Record<string, string> = { NEW: 'جديدة (صفر كم)', USED: 'مستعملة' };
const ORIGIN: Record<string, string> = {
  KOREA: 'وارد كوري',
  USA: 'وارد أمريكي',
  GULF: 'وارد خليجي',
  EUROPE: 'وارد أوروبي',
  JAPAN: 'وارد ياباني',
  JORDAN: 'وكالة الأردن (محلي)',
  OTHER: 'أخرى',
};
const CUSTOMS: Record<string, string> = {
  CUSTOMS_PAID: 'جمرك أردني (مرخصة)',
  CUSTOMS_UNPAID: 'حرة (جمرك غير مدفوع)',
  TRANSIT: 'ترانزيت / إدخال مؤقت',
  OTHER: 'أخرى',
};
const BODY: Record<string, string> = {
  SEDAN: 'صالون / سيدان',
  SUV: 'دفع رباعي / جيب',
  HATCHBACK: 'هاتشباك',
  COUPE: 'كوبيه',
  PICKUP: 'بك أب',
  VAN: 'فان',
  MINIVAN: 'ميني فان',
  PASSENGER_CAR: 'سيارة ركوب',
  TRUCK: 'شاحنة',
};
const PROPERTY: Record<string, string> = {
  APARTMENT: 'شقة',
  VILLA: 'فيلا',
  HOUSE: 'منزل',
  RESIDENTIAL_LAND: 'أرض سكنية',
  COMMERCIAL_LAND: 'أرض تجارية',
  AGRICULTURAL_LAND: 'أرض زراعية',
  OFFICE: 'مكتب',
  SHOP: 'محل',
  WAREHOUSE: 'مستودع',
  FARM: 'مزرعة',
};
const PURPOSE: Record<string, string> = {
  SALE: 'للبيع',
  RENT_MONTHLY: 'للإيجار الشهري',
  RENT_YEARLY: 'للإيجار السنوي',
  RENT_DAILY: 'للإيجار اليومي',
};

export default function AdDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id ?? '';
  const [ad, setAd] = useState<AdDetail | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [deleting, setDeleting] = useState(false);
  const viewerId = useSyncExternalStore(
    subscribeToAccountSession,
    () => getAccountSession().userId,
    () => null,
  );

  async function deleteAd() {
    const session = getAccountSession();
    if (deleting || !session.accessToken || !session.userId || session.userId !== ad?.user?.id) return;
    if (!window.confirm('هل تريد حذف هذا الإعلان من سوق الأردن؟')) return;

    setDeleting(true);
    setActionMessage('');
    try {
      const send = (token: string) => fetch(`${API_BASE_URL}/ads/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      let response = await send(session.accessToken);
      if (response.status === 401) {
        const renewed = await refreshAccountSession(API_BASE_URL, session);
        if (renewed) response = await send(renewed);
      }
      if (response.status === 401) {
        setActionMessage('⚠️ سجّل الدخول مجددًا لحذف الإعلان.');
      } else if (response.status === 204) {
        router.replace('/');
      } else {
        setActionMessage('⚠️ تعذّر حذف الإعلان. حاول مرة أخرى.');
      }
    } catch {
      setActionMessage('⚠️ تعذّر حذف الإعلان. حاول مرة أخرى.');
    } finally {
      setDeleting(false);
    }
  }

  useEffect(() => {
    let active = true;
    setError('');
    setAd(null);
    setActiveImage(0);
    setLoading(true);
    fetchAdByIdFromApi(id)
      .then((data) => {
        if (!active) return;
        setAd(data);
        setLoading(false);
      })
      .catch((e) => {
        if (!active) return;
        setError(e instanceof Error ? e.message : 'تعذر تحميل الإعلان');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function authAction(path: string, body: Record<string, unknown>, success: string) {
    const token = localStorage.getItem('sooqjordan_access_token');
    const userId = localStorage.getItem('sooqjordan_user_id');
    if (!token || !userId) {
      setActionMessage('⚠️ يرجى تسجيل الدخول أولاً من صفحة /auth.');
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...body, userId }),
      });
      if (!res.ok) {
        const data = await res.json();
        setActionMessage(`⚠️ ${Array.isArray(data.message) ? data.message.join('، ') : data.message}`);
        return;
      }
      setActionMessage(`✅ ${success}`);
    } catch {
      setActionMessage('⚠️ تعذر الاتصال بالخادم.');
    }
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-3">
        <div className="inline-block w-10 h-10 rounded-full border-4 border-brand-100 border-t-brand-700 animate-spin" />
        <p className="text-sm font-bold text-brand-700">جاري تحميل تفاصيل الإعلان من سوق الأردن...</p>
      </div>
    );
  }

  if (error || !ad) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="card-surface p-8 bg-surface space-y-3 text-center">
          <h1 className="text-xl font-extrabold text-brand-700">عذراً، لم نتمكن من عرض الإعلان</h1>
          <p className="text-xs text-danger">{error}</p>
          <Link href="/" className="inline-block mt-3 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-brand-700 text-white">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  const images = ad.images ?? [];
  const price = Number(ad.priceJod);
  const sellerName = ad.user?.fullName ?? 'معلن من سوق الأردن';
  const countryCode = ad.user?.phoneCountry;
  const sellerCountry = countryCode === 'IL' || countryCode === 'PS'
    ? 'فلسطين'
    : countryCode && /^[A-Z]{2}$/.test(countryCode) ? countryNames.of(countryCode) : undefined;
  const phone = ad.contactPhone;
  const whatsappEnabled = ad.allowWhatsapp && (ad.user?.whatsappEnabled ?? true);

  const specs: Array<[string, string]> = [];
  if (ad.vehicleListing) {
    const v = ad.vehicleListing;
    specs.push(
      ['الماركة', `${v.brand.nameAr} (${v.brand.nameEn})`],
      ['الموديل', `${v.model.nameAr} (${v.model.nameEn})`],
      ['سنة الصنع', String(v.manufacturingYear)],
      ['المسافة المقطوعة', `${v.mileageKm.toLocaleString('ar-JO')} كم`],
      ['نوع الوقود', FUEL[v.fuelType] ?? v.fuelType],
      ['ناقل الحركة', TRANSMISSION[v.transmission] ?? v.transmission],
      ['نوع الهيكل', BODY[v.bodyType] ?? v.bodyType],
      ['حالة السيارة', CONDITION[v.condition] ?? v.condition],
      ['مصدر الوارد', ORIGIN[v.importOrigin] ?? v.importOrigin],
      ['حالة الجمرك', CUSTOMS[v.customsStatus] ?? v.customsStatus],
      ...(v.exteriorColor ? ([['اللون الخارجي', v.exteriorColor]] as Array<[string, string]>) : []),
      ...(v.engineCapacityCc ? ([['سعة المحرك', `${v.engineCapacityCc} سم³`]] as Array<[string, string]>) : []),
    );
  }
  if (ad.realEstate) {
    const r = ad.realEstate;
    specs.push(
      ['نوع العقار', PROPERTY[r.propertyType] ?? r.propertyType],
      ['الغرض', PURPOSE[r.purpose] ?? r.purpose],
      ['المساحة', `${r.areaSqm} م²`],
      ...(r.bedrooms ? ([['غرف النوم', String(r.bedrooms)]] as Array<[string, string]>) : []),
      ...(r.bathrooms ? ([['الحمامات', String(r.bathrooms)]] as Array<[string, string]>) : []),
      ['مفروش', r.isFurnished ? 'نعم' : 'لا'],
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-brand-700">الرئيسية</Link>
        <span>/</span>
        <Link href="/#categories" className="hover:text-brand-700">{ad.category?.nameAr ?? 'الإعلانات'}</Link>
        <span>/</span>
        <span className="font-bold text-content">{ad.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Gallery + Description */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-surface bg-surface p-4">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveImageUrl(images[activeImage]?.imageUrl ?? '/media/p_276724.jpg')}
                alt={ad.title}
                className="w-full h-80 sm:h-96 object-cover rounded-xl border border-line bg-surface-secondary"
              />
              {ad.isFeatured && (
                <span className="absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-extrabold bg-premium-soft text-premium-dark border border-premium">
                  ★ إعلان مميز
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`flex-none w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === activeImage ? 'border-brand-700' : 'border-line hover:border-brand-500'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolveImageUrl(image.imageUrl)}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <section className="card-surface bg-surface p-6 space-y-3">
            <h2 className="text-lg font-extrabold text-brand-700">وصف الإعلان</h2>
            <p className="text-sm leading-loose text-content whitespace-pre-line">{ad.description}</p>
          </section>

          {/* Specifications */}
          {specs.length > 0 && (
            <section className="card-surface bg-surface p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-brand-700">
                مواصفات {ad.vehicleListing ? 'السيارة' : 'العقار'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-page border border-line">
                    <span className="text-xs font-bold text-muted">{label}</span>
                    <span className="text-sm font-extrabold text-content text-left">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Location */}
          <section className="card-surface bg-surface p-6 space-y-2">
            <h2 className="text-lg font-extrabold text-brand-700">موقع الإعلان</h2>
            <p className="text-sm font-bold text-content">
              📍 محافظة {ad.governorate?.nameAr ?? '—'} · {ad.location?.nameAr ?? '—'} · المملكة الأردنية الهاشمية
            </p>
          </section>
        </div>

        {/* Sidebar: Price + Seller + Actions */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="card-surface bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted">رقم الإعلان</span>
              <span className="text-xs font-mono font-bold text-content">{ad.referenceNumber}</span>
            </div>

            <div className="text-3xl font-extrabold text-brand-700">
              {price.toLocaleString('ar-JO')} <span className="text-lg">د.أ</span>
            </div>

            {ad.isNegotiable && (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700">
                السعر قابل للتفاوض
              </span>
            )}

            <h1 className="text-lg font-extrabold text-content leading-snug">{ad.title}</h1>

            <div className="flex items-center justify-between text-xs text-muted pt-2 border-t border-line">
              <span>تاريخ النشر: {new Date(ad.publishedAt).toLocaleDateString('ar-JO')}</span>
              <span>المشاهدات: {ad.viewsCount}</span>
            </div>
          </div>

          {/* Seller Card */}
          <div className="card-surface bg-surface p-6 space-y-3">
            <h2 className="text-sm font-extrabold text-brand-700">معلن الإعلان</h2>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-brand-50 border border-brand-500 flex items-center justify-center font-extrabold text-brand-700">
                {sellerName.slice(0, 1)}
              </div>
              <div>
                <div className="text-sm font-extrabold text-content">{sellerName}</div>
                <div className="text-xs text-muted">
                  {[sellerCountry, ad.user?.isVerified && 'موثّق ✓'].filter(Boolean).join(' · ')}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              {ad.contactEmail && (
                <a
                  href={`mailto:${ad.contactEmail}`}
                  className="w-full text-center py-3 rounded-xl text-xs font-extrabold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
                >
                  راسل المعلن بالبريد الإلكتروني
                </a>
              )}
              {phone && <a
                href={`tel:${phone}`}
                className="w-full text-center py-3 rounded-xl text-xs font-extrabold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
              >
                📞 اتصال: {phone}
              </a>}
              {phone && whatsappEnabled && (
                <a
                  href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center py-3 rounded-xl text-xs font-extrabold bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-500/30 transition-colors"
                >
                  💬 مراسلة واتساب
                </a>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="card-surface bg-surface p-6 space-y-3">
            <h2 className="text-sm font-extrabold text-brand-700">إجراءات</h2>
            {viewerId && viewerId === ad.user?.id && (
              <button
                type="button"
                onClick={deleteAd}
                disabled={deleting}
                className="w-full rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-extrabold text-red-700 hover:bg-red-100 disabled:opacity-60"
              >
                {deleting ? 'جارٍ حذف الإعلان…' : 'حذف الإعلان'}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                authAction(
                  '/favorites',
                  { adId: ad.id },
                  'تمت إضافة الإعلان إلى المفضلة',
                )
              }
              className="w-full py-2.5 rounded-xl text-xs font-extrabold bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-500/30"
            >
              ♡ حفظ في المفضلة
            </button>
            <button
              type="button"
              onClick={() =>
                authAction(
                  '/reports',
                  { adId: ad.id, reason: 'إعلان مخالف' },
                  'تم إرسال البلاغ للإدارة',
                )
              }
              className="w-full py-2.5 rounded-xl text-xs font-extrabold bg-surface-secondary text-danger hover:bg-surface border border-line"
            >
              ⚑ الإبلاغ عن إعلان مخالف
            </button>
            <Link
              href={viewerId === ad.user?.id ? '/messages' : `/messages?ad=${encodeURIComponent(ad.id)}`}
              className="block w-full text-center py-2.5 rounded-xl text-xs font-extrabold bg-brand-700 text-white hover:bg-brand-800"
            >
              {viewerId === ad.user?.id ? 'رسائلي' : '✉️ رسالة للمعلن'}
            </Link>
            {actionMessage && (
              <p className="p-3 rounded-xl bg-brand-50 border border-brand-500 text-xs font-bold text-brand-700">
                {actionMessage}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
