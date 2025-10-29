import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import { CTAWhatsApp } from '@/components/CTAWhatsApp';
// FIX: Import React to make React namespace available.
import React from 'react';
import { AIChatbot } from '@/components/AIChatbot';

export default async function MarketingLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dict={dict.nav} lang={lang} />
      <main className="flex-grow pt-16">{children}</main> {/* pt-16 para compensar el header fijo */}
      <Footer dict={dict.nav} lang={lang} />
      <CTAWhatsApp />
      <AIChatbot dict={dict.chatbot} />
    </div>
  );
}