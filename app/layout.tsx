import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@/lib/analytics';
import { getDictionary } from './i18n/dicts';
import { i18n } from './i18n/config';
import React from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ToasterProvider } from '@/components/ui/use-toast';

const inter = Inter({ subsets: ['latin'] });

export async function generateStaticParams() {
  return i18n.locales.map(locale => ({ lang: locale }));
}

export async function generateMetadata({ params: { lang } }: { params: { lang: string } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  
  return {
    title: {
      default: dict.seo.defaultTitle,
      template: `%s | ${dict.seo.defaultTitle}`,
    },
    description: dict.seo.defaultDescription,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4086'),
    openGraph: {
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
      url: `/${lang}`,
      siteName: dict.seo.defaultTitle,
      images: [
        {
          url: '/og/default.png',
          width: 1200,
          height: 630,
        },
      ],
      locale: lang,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
      images: ['/og/default.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        'es': '/es',
        'pt': '/pt',
        'en': '/en',
      },
    },
  };
}


export const viewport: Viewport = {
  themeColor: '#09090B', // dark background
};


export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  return (
    <html lang={params.lang} className="dark" style={{ colorScheme: 'dark' }}>
      <body className={inter.className}>
        <ToasterProvider>
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
          <Toaster />
        </ToasterProvider>
        <Analytics />
      </body>
    </html>
  );
}