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
  openGraph: { type: 'profile', url: '/', siteName: pt.brand.name, title: pt.meta.title, description: pt.meta.description, locale: 'pt_BR', alternateLocale: 'en_US', images: [{ url: '/og.png', width: 1200, height: 630, alt: pt.meta.title }] },
  twitter: { card: 'summary_large_image', title: pt.meta.title, description: pt.meta.description, images: ['/og.png'] },
  icons: { icon: '/favicon.png', shortcut: '/favicon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

  return <html lang="pt-BR"><body><noscript><style>{`.page-loader { display: none !important; } .portfolio-root { opacity: 1 !important; }`}</style></noscript>{children}</body></html>;
}
