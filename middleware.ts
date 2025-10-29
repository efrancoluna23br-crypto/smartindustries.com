import { NextRequest, NextResponse } from 'next/server';
import { i18n } from './app/i18n/config';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignora rutas de sistema, API y archivos estáticos
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) {
    return;
  }
  
  // Verifica si la ruta ya tiene un locale
  const pathnameHasLocale = i18n.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirige según el header 'Accept-Language' o al default
  const acceptLanguage = req.headers.get('accept-language');
  let preferredLocale = i18n.defaultLocale;
  
  if (acceptLanguage) {
    const langs = acceptLanguage.split(',').map(lang => lang.split(';')[0].trim().slice(0, 2));
    preferredLocale = langs.find(lang => i18n.locales.includes(lang as any)) || i18n.defaultLocale;
  }
  
  req.nextUrl.pathname = `/${preferredLocale}${pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = {
  matcher: [
    // Omitir rutas de API, _next/static, _next/image, y archivos
    '/((?!api|_next/static|_next/image|favicon.ico|og|logos).*)'
  ],
};
