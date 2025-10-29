import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.resources,
    description: "Guías, artículos y recursos para ayudarte a sacar el máximo provecho de la tecnología IA.",
  };
}

export default async function RecursosPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <div className="container py-12 text-center">
            <h1 className="text-4xl font-bold">{dict.nav.resources}</h1>
            <p className="mt-4 text-lg text-muted-foreground">Página en construcción. Aquí encontrarás nuestro blog y guías.</p>
        </div>
    );
}
