import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'طلب حذف حساب سوق الاردن' };

const supportEmail = 'helmy412@gmail.com';
const subject = 'طلب حذف حساب سوق الاردن';

export default function AccountDeletionPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 py-10">
      <h1 className="text-2xl font-bold">طلب حذف حساب سوق الاردن</h1>
      <p>أرسل طلب الحذف من عنوان البريد المرتبط بحسابك. سيتحقق فريق الدعم من ملكيتك للحساب قبل تنفيذ الطلب. لا ترسل كلمة مرورك أو رمز التحقق.</p>
      <p>يشمل طلب الحذف بيانات الحساب وإعلاناتك وصورها وبيانات المراسلات المرتبطة بحسابك. قد تُحفظ بيانات محدودة بقدر ما يلزم للوفاء بالتزام قانوني أو معالجة نزاع أو منع إساءة الاستخدام.</p>
      <p>يفتح الزر تطبيق البريد. أرسل الرسالة منه لإتمام تقديم طلبك. يمكنك أيضًا إرسال الطلب مباشرة إلى <b dir="ltr">{supportEmail}</b>.</p>
      <a className="inline-block rounded-lg bg-brand-700 px-4 py-3 font-bold text-white" href={`mailto:${supportEmail}?subject=${encodeURIComponent(subject)}`}>
        إرسال طلب حذف الحساب بالبريد
      </a>
      <p><Link className="underline" href="/privacy">سياسة الخصوصية</Link></p>
    </article>
  );
}
