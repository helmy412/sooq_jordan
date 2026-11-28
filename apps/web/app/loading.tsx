export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-3">
      <div className="inline-block w-10 h-10 rounded-full border-4 border-brand-100 border-t-brand-700 animate-spin" />
      <p className="text-sm font-bold text-brand-700">جاري تحميل بيانات سوق الأردن...</p>
    </div>
  );
}
