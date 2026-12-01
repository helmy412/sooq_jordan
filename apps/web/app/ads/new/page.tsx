'use client';

import { useState, useMemo, useEffect } from 'react';
import { getAccountSession, refreshAccountSession } from '@/services/account-session';
import {
  fetchGovernoratesFromApi,
  fetchVehicleBrandsFromApi,
  INITIAL_JORDAN_GOVERNORATES,
  INITIAL_VEHICLE_BRANDS,
} from '@/services/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production' ? '/api/v1' : 'http://localhost:4000/api/v1');

async function readPublishResponse(response: Response, fallback: string) {
  const data = await response.json().catch(() => null);
  if (response.status === 401) {
    throw new Error('انتهت جلسة الدخول. سجّل الدخول مجددًا ثم حاول نشر الإعلان.');
  }
  if (!response.ok || !data) {
    const message = data?.message;
    throw new Error((Array.isArray(message) ? message.join('، ') : message) || fallback);
  }
  return data;
}

const FUEL_ENUM: Record<string, string> = {
  هايبرد: 'HYBRID',
  كهرباء: 'ELECTRIC',
  بنزين: 'PETROL',
  ديزل: 'DIESEL',
  'هايبرد قابل للشحن': 'PLUGIN_HYBRID',
};
const TRANSMISSION_ENUM: Record<string, string> = { أوتوماتيك: 'AUTOMATIC', عادي: 'MANUAL' };
const ORIGIN_ENUM: Record<string, string> = {
  'وارد كوري': 'KOREA',
  'وارد أمريكي': 'USA',
  'وارد خليجي': 'GULF',
  'وارد أوروبي': 'EUROPE',
  'وارد ياباني': 'JAPAN',
  'وكالة الأردن (محلي)': 'JORDAN',
  أخرى: 'OTHER',
};
const CUSTOMS_ENUM: Record<string, string> = {
  'جمرك أردني (مرخصة)': 'CUSTOMS_PAID',
  'حرة (جمرك غير مدفوع)': 'CUSTOMS_UNPAID',
  'ترانزيت / إدخال مؤقت': 'TRANSIT',
  أخرى: 'OTHER',
};

interface SelectedImage {
  file: File;
  previewUrl: string;
}

export default function NewVehicleAdPage() {
  const [governorates, setGovernorates] = useState(INITIAL_JORDAN_GOVERNORATES);
  const [brands, setBrands] = useState(INITIAL_VEHICLE_BRANDS);

  useEffect(() => {
    fetchGovernoratesFromApi().then(setGovernorates).catch(() => undefined);
    fetchVehicleBrandsFromApi().then(setBrands).catch(() => undefined);
  }, []);

  const [governorateSlug, setGovernorateSlug] = useState<string>('irbid');
  const [locationSlug, setLocationSlug] = useState<string>('irbid-city');
  const [brandSlug, setBrandSlug] = useState<string>('kia');
  const [modelSlug, setModelSlug] = useState<string>('kia-niro');
  const [manufacturingYear, setManufacturingYear] = useState<string>('');
  const [fuelTypeAr, setFuelTypeAr] = useState<string>('هايبرد');
  const [transmissionAr, setTransmissionAr] = useState<string>('أوتوماتيك');
  const [importOriginAr, setImportOriginAr] = useState<string>('وارد كوري');
  const [customsStatusAr, setCustomsStatusAr] = useState<string>('جمرك أردني (مرخصة)');
  const [mileageKm, setMileageKm] = useState<string>('');
  const [priceJod, setPriceJod] = useState<string>('');
  const [contactMethod, setContactMethod] = useState<'PHONE' | 'EMAIL'>('PHONE');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  // Image upload state
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [imageError, setImageError] = useState<string>('');

  const selectedGovernorate = useMemo(
    () => governorates.find((g) => g.slug === governorateSlug) ?? governorates[1] ?? governorates[0]!,
    [governorates, governorateSlug],
  );
  const availableLocations = selectedGovernorate.locations;
  const selectedLocation = useMemo(
    () => availableLocations.find((l) => l.slug === locationSlug) ?? availableLocations[0]!,
    [availableLocations, locationSlug],
  );
  const selectedBrand = useMemo(
    () => brands.find((b) => b.slug === brandSlug) ?? brands[0]!,
    [brands, brandSlug],
  );
  const availableModels = selectedBrand.models;
  const selectedModel = useMemo(
    () => availableModels.find((m) => m.slug === modelSlug) ?? availableModels[0]!,
    [availableModels, modelSlug],
  );

  function handleGovernorateChange(newGovSlug: string) {
    setGovernorateSlug(newGovSlug);
    const gov = governorates.find((g) => g.slug === newGovSlug);
    if (gov?.locations[0]) setLocationSlug(gov.locations[0].slug);
  }

  function handleBrandChange(newBrandSlug: string) {
    setBrandSlug(newBrandSlug);
    const br = brands.find((b) => b.slug === newBrandSlug);
    if (br?.models[0]) setModelSlug(br.models[0].slug);
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;
    setImageError('');
    const next: SelectedImage[] = [];
    for (const file of Array.from(files)) {
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
        setImageError('يُسمح فقط بصور JPG و PNG و WEBP و AVIF');
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setImageError(`الصورة ${file.name} أكبر من 5 ميجابايت`);
        continue;
      }
      if (images.length + next.length >= 10) {
        setImageError('يمكن إضافة 10 صور كحد أقصى.');
        break;
      }
      next.push({ file, previewUrl: URL.createObjectURL(file) });
    }
    if (next.length) setImages((prev) => [...prev, ...next]);
  }

  function removeImage(index: number) {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index]!.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  }

  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!title.trim() || !description.trim()) {
      setSubmittedMessage('⚠️ اكتب عنوان الإعلان ووصفه.');
      return;
    }
    const session = getAccountSession();
    if (!session.accessToken) {
      setSubmittedMessage('⚠️ يرجى تسجيل الدخول أولاً من صفحة /auth قبل نشر الإعلان ورفع الصور.');
      return;
    }
    if (images.length === 0) {
      setSubmittedMessage('⚠️ يرجى إضافة صورة واحدة على الأقل للإعلان.');
      return;
    }
    if (process.env.NODE_ENV === 'production'
      && [selectedGovernorate, selectedLocation, selectedBrand, selectedModel]
        .some((option) => !option || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(option.id))) {
      setSubmittedMessage('⚠️ بيانات المحافظات والسيارات غير متاحة حاليًا. حدّث الصفحة وحاول مرة أخرى.');
      return;
    }
    setSubmitting(true);
    setSubmittedMessage('');
    try {
      async function publishRequest(path: string, options: RequestInit) {
        const current = getAccountSession();
        if (!current.accessToken || current.userId !== session.userId) {
          throw new Error('انتهت جلسة الدخول. سجّل الدخول مجددًا ثم حاول نشر الإعلان.');
        }
        const send = (token: string) => {
          const headers = new Headers(options.headers);
          headers.set('Authorization', `Bearer ${token}`);
          return fetch(`${API_BASE_URL}${path}`, { ...options, headers });
        };
        const response = await send(current.accessToken);
        if (response.status !== 401) return response;
        const renewed = await refreshAccountSession(API_BASE_URL, current);
        return renewed ? send(renewed) : response;
      }

      const form = new FormData();
      images.forEach((img) => form.append('images', img.file));

      const uploadRes = await publishRequest('/uploads/images', {
        method: 'POST',
        body: form,
      });
      const uploadData = await readPublishResponse(uploadRes, 'خدمة رفع الصور غير متاحة مؤقتًا.');

      const adRes = await publishRequest('/ads/vehicle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          priceJod: Number(priceJod),
          governorateId: selectedGovernorate.id,
          locationId: selectedLocation.id,
          brandId: selectedBrand.id,
          modelId: selectedModel.id,
          manufacturingYear: Number(manufacturingYear),
          mileageKm: Number(mileageKm),
          fuelType: FUEL_ENUM[fuelTypeAr] ?? 'PETROL',
          transmission: TRANSMISSION_ENUM[transmissionAr] ?? 'AUTOMATIC',
          condition: 'USED',
          importOrigin: ORIGIN_ENUM[importOriginAr] ?? 'OTHER',
          customsStatus: CUSTOMS_ENUM[customsStatusAr] ?? 'OTHER',
          contactMethod,
          images: uploadData.uploaded,
        }),
      });
      const adData = await readPublishResponse(adRes, 'خدمة نشر الإعلانات غير متاحة مؤقتًا.');
      setSubmittedMessage(
        adData.referenceNumber.startsWith('PREVIEW-')
          ? `✅ نجح النشر التجريبي برقم ${adData.referenceNumber} مع ${uploadData.count} صورة.`
          : `✅ تم نشر الإعلان برقم ${adData.referenceNumber} مع ${uploadData.count} صورة.`,
      );
    } catch (error) {
      const message = error instanceof Error && !(error instanceof TypeError)
        ? error.message
        : 'تعذّر الاتصال بخدمة النشر. حاول مرة أخرى بعد قليل.';
      setSubmittedMessage(`⚠️ ${message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-brand-50 text-brand-700 mb-2">
          🇯🇴 نموذج أردني رسمي مرتبط بقاعدة البيانات
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-700">
          إضافة إعلان سيارة – SooqJordan (سوق الأردن)
        </h1>
        <p className="text-sm text-muted mt-1">
          اختر المحافظة أولاً ثم المدينة التابعة لها، والماركة أولاً ثم الموديل، والسعر بالدينار الأردني (د.أ)، وأرفق حتى 10 صور.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-2 card-surface p-6 bg-surface space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">المحافظة الأردنية *</label>
              <select
                value={governorateSlug}
                onChange={(e) => handleGovernorateChange(e.target.value)}
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                {governorates.map((gov) => (
                  <option key={gov.id} value={gov.slug}>{gov.nameAr}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">المدينة / اللواء / المنطقة *</label>
              <select
                value={selectedLocation.slug}
                onChange={(e) => setLocationSlug(e.target.value)}
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                {availableLocations.map((loc) => (
                  <option key={loc.id} value={loc.slug}>{loc.nameAr}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">الماركة *</label>
              <select
                value={brandSlug}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.slug}>{brand.nameAr} ({brand.nameEn})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">الموديل (مرتبط بالماركة) *</label>
              <select
                value={selectedModel.slug}
                onChange={(e) => setModelSlug(e.target.value)}
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                {availableModels.map((mod) => (
                  <option key={mod.id} value={mod.slug}>{mod.nameAr} ({mod.nameEn})</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-extrabold text-content mb-1.5">عنوان الإعلان *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="( تعبئة عنوان الإعلان )"
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-extrabold text-content mb-1.5">الوصف التفصيلي *</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="( تعبئة الوصف التفصيلي للإعلان )"
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              />
            </div>

            {[
              { label: 'سنة الصنع *', value: manufacturingYear, set: setManufacturingYear, type: 'number', min: 1980, max: 2027 },
              { label: 'المسافة المقطوعة (كم) *', value: mileageKm, set: setMileageKm, type: 'number', min: 0 },
              { label: 'السعر بالدينار الأردني (د.أ - JOD) *', value: priceJod, set: setPriceJod, type: 'number', min: 100 },
            ].map((field) => (
              <div key={field.label}>
                <label className="block text-xs font-extrabold text-brand-700 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  required
                  min={field.min as number}
                  max={'max' in field ? (field.max as number) : undefined}
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  placeholder="( تعبئة القيمة )"
                  className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">نوع الوقود *</label>
              <select value={fuelTypeAr} onChange={(e) => setFuelTypeAr(e.target.value)} className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                {Object.keys(FUEL_ENUM).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">ناقل الحركة *</label>
              <select value={transmissionAr} onChange={(e) => setTransmissionAr(e.target.value)} className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                {Object.keys(TRANSMISSION_ENUM).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">مصدر السيارة (الوارد) *</label>
              <select value={importOriginAr} onChange={(e) => setImportOriginAr(e.target.value)} className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                {Object.keys(ORIGIN_ENUM).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-content mb-1.5">حالة الجمرك الأردني *</label>
              <select value={customsStatusAr} onChange={(e) => setCustomsStatusAr(e.target.value)} className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                {Object.keys(CUSTOMS_ENUM).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="mb-1.5 text-xs font-extrabold text-content">ما وسيلة التواصل التي تريد إظهارها في الإعلان؟</legend>
              <div className="flex flex-wrap gap-3">
                <label className="flex items-center gap-2 rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                  <input type="radio" name="contactMethod" value="PHONE" checked={contactMethod === 'PHONE'} onChange={() => setContactMethod('PHONE')} />
                  إظهار جوال الحساب
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold">
                  <input type="radio" name="contactMethod" value="EMAIL" checked={contactMethod === 'EMAIL'} onChange={() => setContactMethod('EMAIL')} />
                  إظهار البريد الإلكتروني للحساب
                </label>
              </div>
            </fieldset>
          </div>

          {/* Image Upload Section */}
          <div className="pt-4 border-t border-line space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-extrabold text-content">صور الإعلان *</label>
                <p className="text-[11px] text-muted">حتى 10 صور بصيغة JPG أو PNG أو WEBP أو AVIF، وبحد أقصى 5 ميجابايت للصورة.</p>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-brand-50 text-brand-700">{images.length} صورة</span>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed border-line bg-page hover:border-brand-500 cursor-pointer transition-colors">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <span className="text-2xl">📷</span>
              <span className="text-sm font-extrabold text-brand-700">اضغط لاختيار صور الإعلان أو اسحبها هنا</span>
              <span className="text-[11px] text-muted">الصورة الأولى ستكون الصورة الرئيسية في بطاقة الإعلان</span>
            </label>

            {imageError && (
              <p className="text-xs font-bold text-danger">{imageError}</p>
            )}

            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {images.map((img, index) => (
                  <div key={`${img.file.name}-${index}`} className="relative group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.previewUrl}
                      alt={`معاينة الصورة ${index + 1}`}
                      className="w-full h-24 object-cover rounded-xl border border-line"
                    />
                    {index === 0 && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-brand-700 text-white">رئيسية</span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 left-1 w-6 h-6 rounded-full bg-danger text-white text-xs font-bold opacity-90 hover:opacity-100"
                      aria-label="حذف الصورة"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {submittedMessage && (
            <div className="p-4 rounded-xl bg-brand-50 border border-brand-500 text-xs font-bold text-brand-700">
              {submittedMessage}
              {submittedMessage.includes('تسجيل الدخول') || submittedMessage.includes('سجّل الدخول') ? (
                <a href="/auth" target="_blank" rel="noopener noreferrer" className="ms-2 underline">
                  تسجيل الدخول في تبويب جديد
                </a>
              ) : null}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-xl text-sm font-extrabold bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white shadow-sm transition-colors"
          >
            {submitting ? 'جارٍ رفع الصور ونشر الإعلان...' : 'حفظ ونشر الإعلان في سوق الأردن'}
          </button>
        </form>

        {/* Live Preview */}
        <aside className="card-surface card-premium p-6 bg-surface space-y-4 sticky top-24">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-muted">معاينة الإعلان المباشرة</span>
          </div>

          {images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images[0].previewUrl} alt="الصورة الرئيسية" className="w-full h-40 object-cover rounded-xl border border-line" />
          ) : (
            <div className="w-full h-40 rounded-xl border-2 border-dashed border-line bg-page flex items-center justify-center text-3xl">📷</div>
          )}

          <div className="text-3xl font-extrabold text-brand-700">{priceJod ? Number(priceJod).toLocaleString('ar-JO') : '0'} د.أ</div>
          <div className="text-lg font-extrabold text-content">
            {selectedBrand.nameAr} {selectedModel.nameAr} – {manufacturingYear} – {fuelTypeAr}
          </div>
          <div className="text-sm font-bold text-muted">📍 {selectedGovernorate.nameAr} ({selectedLocation.nameAr})، الأردن</div>

          <div className="pt-3 border-t border-line flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">{transmissionAr}</span>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">{importOriginAr}</span>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-50 text-brand-700">{customsStatusAr}</span>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-surface-secondary text-content">{mileageKm ? Number(mileageKm).toLocaleString('ar-JO') : '0'} كم</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
