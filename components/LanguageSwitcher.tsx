'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { i18n } from '@/app/i18n/config';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const changeLocale = (locale: string) => {
    if (!pathname) return;
    const segments = pathname.split('/');
    segments[1] = locale;
    router.push(segments.join('/'));
  };

  return (
    <div className="flex gap-1">
      {i18n.locales.map((locale) => {
        const isActive = pathname.split('/')[1] === locale;
        return (
          <Button
            key={locale}
            variant={isActive ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => changeLocale(locale)}
          >
            {locale.toUpperCase()}
          </Button>
        );
      })}
    </div>
  );
}
