import { CaseGrid } from '@/components/CaseGrid';
import { FeatureSections } from '@/components/FeatureSections';
import { Hero } from '@/components/Hero';
import { KPIs } from '@/components/KPIs';
import { LogosMarcas } from '@/components/LogosMarcas';
import { getDictionary } from '@/app/i18n/dicts';
import { getCases, getKpis } from '@/lib/api';
import { Locale } from '@/app/i18n/config';

export default async function HomePage({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const dict = await getDictionary(lang);
  const kpis = await getKpis();
  const cases = (await getCases()).slice(0, 3); // Muestra solo 3 casos en la home

  return (
    <>
      <Hero dict={dict.hero} />
      <KPIs kpis={kpis} />
      <LogosMarcas />
      <FeatureSections />
      <CaseGrid cases={cases} lang={lang} />
    </>
  );
}