'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveAccountSession } from '../../services/account-session';
import IntlTelInput from '@intl-tel-input/react/with-utils';
import { ar as arabicPhoneTranslations } from 'intl-tel-input/locale';
import 'intl-tel-input/styles';
import styles from './phone-input.module.css';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production' ? '/api/v1' : 'http://localhost:4000/api/v1');
const REQUIRE_EMAIL_CODE = process.env.NEXT_PUBLIC_REQUIRE_REGISTRATION_EMAIL_CODE === 'true';
const EMAIL_CODE_PREVIEW = process.env.NODE_ENV === 'development'
  && process.env.NEXT_PUBLIC_EMAIL_CODE_PREVIEW === 'true';

const PHONE_COUNTRIES = [
  'jo', 'ps', 'il', 'sa', 'dz', 'sd', 'so', 'iq', 'kw', 'ma',
  'ye', 'tr', 'tn', 'km', 'dj', 'sy', 'om', 'qa', 'lb', 'ly', 'eg', 'mr', 'bh', 'ae',
] as const;

const LOGIN_PHONE_COUNTRIES = [...PHONE_COUNTRIES.slice(0, -2), 'gb', ...PHONE_COUNTRIES.slice(-2)] as const;

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneIsValid, setPhoneIsValid] = useState(false);
  const [email, setEmail] = useState('');
  const [codeEmail, setCodeEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [codeConfirmed, setCodeConfirmed] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  async function requestEmailCode(action: 'send-code' | 'check-code') {
    const recipient = email.trim().toLowerCase();
    if (!recipient) {
      setStatusMessage('⚠️ أدخل بريدك الإلكتروني أولًا.');
      return;
    }
    setBusy(true);
    setStatusMessage('');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(action === 'check-code' ? { email: recipient, verificationCode } : { email: recipient }),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatusMessage(`⚠️ ${Array.isArray(result.message) ? result.message.join('، ') : result.message}`);
        return;
      }
      if (action === 'check-code') {
        setCodeConfirmed(true);
        setStatusMessage('✅ تم التأكد من البريد الإلكتروني.');
      } else {
        setCodeEmail(recipient);
        setVerificationCode('');
        setCodeConfirmed(false);
        setStatusMessage(EMAIL_CODE_PREVIEW
          ? 'استخدم الرمز التجريبي 123456. المعاينة لا ترسل رسالة بريد.'
          : '✅ أُرسل الرمز إلى بريدك الإلكتروني. الرمز صالح لمدة 10 دقائق.');
      }
    } catch {
      setStatusMessage('⚠️ تعذّر الاتصال بخدمة التحقق. حاول مرة أخرى بعد قليل.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phoneIsValid) {
      setStatusMessage('⚠️ أدخل رقم الجوال مع مفتاح الدولة، مثل +962791234567');
      return;
    }
    const recipient = email.trim().toLowerCase();
    if (mode === 'REGISTER' && REQUIRE_EMAIL_CODE
      && (!recipient || recipient !== codeEmail || !codeConfirmed)) {
      setStatusMessage('⚠️ أدخل الرمز المكوّن من 6 أرقام واضغط التأكد قبل إنشاء الحساب.');
      return;
    }
    setBusy(true);
    setStatusMessage('');
    try {
      const payload =
        mode === 'LOGIN'
          ? { identifier: phone, password }
          : { fullName, phone, email: REQUIRE_EMAIL_CODE ? recipient : email || undefined, password,
              ...(REQUIRE_EMAIL_CODE ? { verificationCode } : {}) };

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
      saveAccountSession(data);
      router.replace('/');
    } catch {
      setStatusMessage('⚠️ تعذّر الاتصال بخدمة الحسابات. حاول مرة أخرى بعد قليل.');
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
            disabled={busy}
            onClick={() => {
              setMode('LOGIN');
              setPhone('');
              setPhoneIsValid(false);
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
            disabled={busy}
            onClick={() => {
              setMode('REGISTER');
              setPhone('');
              setPhoneIsValid(false);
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
              <label htmlFor="auth-name" className="block text-xs font-extrabold text-content mb-1">الاسم</label>
              <input
                id="auth-name"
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
                key={mode}
                initialCountry="jo"
                onlyCountries={[...(mode === 'LOGIN' ? LOGIN_PHONE_COUNTRIES : PHONE_COUNTRIES)]}
                countryOrder={[...(mode === 'LOGIN' ? LOGIN_PHONE_COUNTRIES : PHONE_COUNTRIES)]}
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
              <label htmlFor="auth-email" className="block text-xs font-extrabold text-content mb-1">
                {REQUIRE_EMAIL_CODE ? 'البريد الإلكتروني *' : 'البريد الإلكتروني (اختياري)'}
              </label>
              <input
                type="email"
                id="auth-email"
                autoComplete="email"
                required={REQUIRE_EMAIL_CODE}
                disabled={busy}
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setCodeConfirmed(false);
                  setStatusMessage('');
                }}
                placeholder="( تعبئة البريد الإلكتروني )"
                className="w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm font-semibold text-left focus:outline-none focus:border-brand-500"
              />
              {REQUIRE_EMAIL_CODE && (
                <div className="mt-2 space-y-2">
                  <button type="button" disabled={busy || !email}
                    onClick={() => requestEmailCode('send-code')}
                    className="rounded-lg border border-brand-500 px-3 py-2 text-xs font-bold text-brand-700 disabled:opacity-50">
                    {codeEmail === email.trim().toLowerCase() ? 'إعادة إرسال الرمز' : 'إرسال رمز التحقق'}
                  </button>
                  <label htmlFor="auth-email-code" className="block text-xs font-extrabold text-content">رمز البريد الإلكتروني *</label>
                  <div className="flex gap-2">
                    <input id="auth-email-code" type="text" inputMode="numeric" autoComplete="one-time-code"
                      dir="ltr" maxLength={6} required disabled={busy} value={verificationCode}
                      onChange={(event) => {
                        setVerificationCode(event.target.value.replace(/[^0-9]/g, ''));
                        setCodeConfirmed(false);
                        setStatusMessage('');
                      }}
                      className="min-w-0 flex-1 rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm" />
                    <button type="button" disabled={busy || codeConfirmed || codeEmail !== email.trim().toLowerCase() || !/^\d{6}$/.test(verificationCode)}
                      onClick={() => requestEmailCode('check-code')}
                      className="rounded-lg border border-brand-500 px-3 py-2 text-xs font-bold text-brand-700 disabled:opacity-50">
                      التأكد
                    </button>
                  </div>
                </div>
              )}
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
