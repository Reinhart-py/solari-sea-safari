import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solari Sea Safari | JBR, Dubai',
  description:
    'A memorable escape along Dubai’s coastline, combining the Arabian Gulf with an exceptional beachfront experience.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
