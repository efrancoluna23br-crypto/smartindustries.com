import { CaseGrid } from '@/components/CaseGrid';
import { getDictionary } from '@/app/i18n/dicts';
import { getCases } from '@/lib/api';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.cases,
    description: "Explora nuestros casos de éxito y cómo hemos ayudado a empresas a crecer con tecnología.",
  };
}

export default async function CasosPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);
  const cases = await getCases();

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">{dict.nav.cases}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">Vea cómo nuestras soluciones han impulsado el éxito de clientes en diversas industrias.</p>
      </div>
      <CaseGrid cases={cases} lang={lang} />
    </div>
  );
}
