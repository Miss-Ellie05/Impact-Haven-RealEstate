import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { MotionProvider } from '@/components/ui/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Impact Haven — Surveyed. Verified. Yours.',
  description:
    'Sovereign verified real estate liaison platform in Ghana. Physical boundary audits, cadastral surveying documentation, and anti-fraud title checks.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col text-slate-900 bg-white antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
