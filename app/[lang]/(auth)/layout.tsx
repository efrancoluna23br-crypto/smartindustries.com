

import Link from 'next/link';
import { Locale } from '@/app/i18n/config';
import { ArrowLeft } from 'lucide-react';
import { getDictionary } from '@/app/i18n/dicts';
// FIX: Import React to make React namespace available.
import React from 'react';

export default async function AuthLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const dict = await getDictionary(lang);

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <div className="absolute top-4 left-4">
        <Link href={`/${lang}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} />
          {dict.nav.back_to_home}
        </Link>
      </div>
      {children}
    </div>
  );
}