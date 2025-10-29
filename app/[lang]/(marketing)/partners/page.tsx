import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.partners,
    description: "Únete a nuestro programa de partners y crece con nosotros.",
  };
}

export default async function PartnersPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <div className="container py-12 text-center">
            <h1 className="text-4xl font-bold">{dict.nav.partners}</h1>
            <p className="mt-4 text-lg text-muted-foreground">Página en construcción. Información sobre nuestro programa de afiliados y whitelabel.</p>
        </div>
    );
}
