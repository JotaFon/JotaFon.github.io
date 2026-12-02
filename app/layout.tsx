import type { Metadata } from 'next';
import { pt } from '@/lib/locales/pt';
import '@fontsource-variable/manrope';
import '@fontsource/lilita-one/latin-400.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  title: pt.meta.title,
  description: pt.meta.description,
  metadataBase: new URL('https://jotafon.github.io'),
  alternates: { canonical: '/' },
  authors: [{ name: pt.brand.name, url: 'https://github.com/JotaFon' }],
  openGraph: { type: 'profile', url: '/', siteName: pt.brand.name, title: pt.meta.title, description: pt.meta.description, locale: 'pt_BR', alternateLocale: 'en_US', images: [{ url: '/icon.png', width: 1254, height: 1254, alt: pt.brand.name }] },
  twitter: { card: 'summary', title: pt.meta.title, description: pt.meta.description, images: ['/icon.png'] },
  icons: { icon: '/favicon.png', shortcut: '/favicon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

  return <html lang="pt-BR"><body><noscript><style>{`.page-loader { display: none !important; } .portfolio-root { opacity: 1 !important; }`}</style></noscript>{children}</body></html>;
}
