import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'سوق الأردن | SooqJordan - بيع وشراء السيارات والعقارات والإعلانات المبوبة في الأردن',
    template: '%s | سوق الأردن SooqJordan',
  },
  description:
    'منصة سوق الأردن (SooqJordan) للإعلانات المبوبة والبيع والشراء في عمّان، إربد، الزرقاء وكافة محافظات المملكة الأردنية الهاشمية بالدينار الأردني.',
  keywords: [
    'سوق الأردن',
    'SooqJordan',
    'حراج الأردن',
    'سيارات للبيع في الأردن',
    'عقارات الأردن',
    'إعلانات مبوبة الأردن',
    'عمان',
    'إربد',
    'الزرقاء',
  ],
  openGraph: {
    title: 'سوق الأردن | SooqJordan',
    description: 'المنصة الأردنية المتكاملة للبيع والشراء والإعلانات المبوبة بالدينار الأردني',
    locale: 'ar_JO',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar-JO" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-page text-content" style={{ fontFamily: "'Cairo', 'Segoe UI', Tahoma, Arial, sans-serif" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
