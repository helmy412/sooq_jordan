'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
      <div className="card-surface p-8 bg-surface space-y-4">
        <h2 className="text-xl font-extrabold text-brand-700">
          عذراً، حدث خطأ أثناء تحميل الصفحة
        </h2>
        <p className="text-xs text-muted">{error.message}</p>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-brand-700 text-white hover:bg-brand-800"
        >
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}
