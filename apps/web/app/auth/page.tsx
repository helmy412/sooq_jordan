'use client';

import { useState } from 'react';
import IntlTelInput from '@intl-tel-input/react/with-utils';
import { ar as arabicPhoneTranslations } from 'intl-tel-input/locale';
import 'intl-tel-input/styles';
import styles from './phone-input.module.css';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

const PHONE_COUNTRIES = [
  'jo', 'ps', 'il', 'sa', 'dz', 'sd', 'so', 'iq', 'kw', 'ma',
  'ye', 'tr', 'tn', 'km', 'dj', 'sy', 'om', 'qa', 'lb', 'ly', 'eg', 'mr', 'bh', 'ae',
] as const;

export default function AuthPage() {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneIsValid, setPhoneIsValid] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phoneIsValid) {
      setStatusMessage('⚠️ أدخل رقم الجوال مع مفتاح الدولة، مثل +962791234567');
      return;
    }
    setBusy(true);
    setStatusMessage('');
    try {
      const payload =
        mode === 'LOGIN'
          ? { identifier: phone, password }
          : { fullName, phone, email, password };

      const res = await fetch(`${API_BASE_URL}/auth/${mode === 'LOGIN' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(`⚠️ ${Array.isArray(data.message) ? data.message.join('، ') : data.message}`);
        return;
      }
      localStorage.setItem('sooqjordan_access_token', data.accessToken);
      localStorage.setItem('sooqjordan_refresh_token', data.refreshToken);
      localStorage.setItem('sooqjordan_user_id', data.user.id);
      setStatusMessage(
        mode === 'LOGIN'
          ? `✅ تم تسجيل الدخول بنجاح بالرقم ${phone}. يمكنك الآن إضافة إعلان ورفع الصور.`
          : `✅ تم إنشاء حساب ${fullName} برقم ${phone}. يمكنك الآن إضافة إعلان ورفع الصور.`,
      );
    } catch {
      setStatusMessage('⚠️ تعذر الاتصال بالخادم. تأكد من تشغيل API على المنفذ 4000.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="card-surface p-7 bg-surface space-y-6">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-700 text-premium font-extrabold text-xl border border-premium mb-1">
            SJ
          </div>
          <h1 className="text-2xl font-extrabold text-brand-700">
            {mode === 'LOGIN' ? 'تسجيل الدخول إلى سوق الأردن' : 'إنشاء حساب جديد في سوق الأردن'}
          </h1>
          <p className="text-xs text-muted">
            اختر الدولة أو أدخل رقم الجوال بصيغته الدولية
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-page border border-line">
          <button
            type="button"
            onClick={() => {
              setMode('LOGIN');
              setStatusMessage('');
            }}
            className={`py-2 rounded-lg text-xs font-extrabold transition-colors ${
              mode === 'LOGIN'
                ? 'bg-brand-700 text-white shadow-sm'
                : 'text-muted hover:text-content'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('REGISTER');
              setStatusMessage('');
            }}
            className={`py-2 rounded-lg text-xs font-extrabold transition-colors ${
              mode === 'REGISTER'
                ? 'bg-brand-700 text-white shadow-sm'
                : 'text-muted hover:text-content'
            }`}
          >
            تسجيل حساب جديد
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'REGISTER' && (
            <div>
              <label className="block text-xs font-extrabold text-content mb-1">الاسم الكامل *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="( تعبئة الاسم )"
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-phone" className="block text-xs font-extrabold text-content mb-1">رقم الجوال *</label>
            <div dir="ltr">
              <IntlTelInput
                initialCountry="jo"
                onlyCountries={[...PHONE_COUNTRIES]}
                countryOrder={[...PHONE_COUNTRIES]}
                separateDialCode
                allowedNumberTypes={null}
                classNames={{ container: `w-full ${styles.phoneCountries}`, countrySelector: styles.phoneCountries }}
                countryNameLocale="ar"
                countryNameOverrides={{ ps: 'فلسطين', il: 'فلسطين' }}
                uiTranslations={arabicPhoneTranslations}
                onChangeNumber={setPhone}
                onChangeValidity={setPhoneIsValid}
                inputProps={{
                  id: 'auth-phone',
                  autoComplete: 'tel',
                  required: true,
                  className: 'w-full rounded-xl border border-line bg-page py-2.5 pe-3.5 text-left text-sm font-semibold focus:outline-none focus:border-brand-500',
                }}
              />
            </div>
          </div>

          {mode === 'REGISTER' && (
            <div>
              <label className="block text-xs font-extrabold text-content mb-1">
                البريد الإلكتروني (اختياري)
              </label>
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="( تعبئة البريد الإلكتروني )"
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold text-left focus:outline-none focus:border-brand-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-extrabold text-content mb-1">كلمة المرور *</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="( تعبئة كلمة المرور - 8 خانات على الأقل )"
              className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {statusMessage && (
            <div className="p-3.5 rounded-xl bg-brand-50 border border-brand-500 text-xs font-bold text-brand-700">
              {statusMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 rounded-xl text-sm font-extrabold bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white shadow-sm transition-colors"
          >
            {busy ? 'جارٍ المعالجة...' : mode === 'LOGIN' ? 'دخول إلى حسابي' : 'إنشاء الحساب الآن'}
          </button>
        </form>
      </div>
    </div>
  );
}
