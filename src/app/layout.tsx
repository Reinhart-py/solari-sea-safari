import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/lib/site';
import './globals.css';

const display = localFont({
  src: '../../public/assets/cormorant.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '300 700',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Solari Sea Safari | JBR, Dubai',
  description:
    'Discover Dubai by sea, then return to Solari for food, live entertainment and an evening at the JBR camp.',
  icons: {
    icon: [
      { url: '/assets/solari-icon-32-v1.png', sizes: '32x32' },
      { url: '/assets/solari-icon-48-v1.png', sizes: '48x48' },
    ],
    apple: '/assets/solari-icon-180-v1.png',
  },
  openGraph: {
    title: 'Solari Sea Safari | JBR, Dubai',
    description:
      'Discover Dubai by sea, then return to Solari for food, live entertainment and an evening at the JBR camp.',
    url: SITE.url,
    type: 'website',
    locale: 'en_GB',
    images: ['/assets/solari-share-v1.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#081220',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
