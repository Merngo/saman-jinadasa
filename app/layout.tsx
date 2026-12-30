import type { Metadata, Viewport } from 'next';
import { Archivo, Noto_Sans_Sinhala } from 'next/font/google';
import { contact, siteUrl } from '@/content/site';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });
const sinhala = Noto_Sans_Sinhala({ subsets: ['sinhala'], weight: '400', variable: '--font-sinhala', preload: false });

const title = 'Jayanath Saman Jinadasa | Mechanical Engineer and Consultant';
const description =
  'Find the fault before it finds you. Independent engineering and business consultancy from a mechanical engineer with decades of experience in process plant, transport and ship repair.';

export const metadata: Metadata = {
  metadataBase: new URL(new URL(siteUrl).origin),
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: { type: 'website', url: siteUrl, siteName: contact.name, title, description },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#0F1115' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${sinhala.variable}`}>
      <body>{children}</body>
    </html>
  );
}
