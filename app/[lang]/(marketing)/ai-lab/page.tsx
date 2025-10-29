import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';
import { AILab } from '@/components/ai/AILab';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.ai_lab.title,
    description: dict.ai_lab.description,
  };
}

export default async function AILabPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">{dict.ai_lab.title}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{dict.ai_lab.description}</p>
      </div>
      <AILab dict={dict.ai_lab} />
    </div>
  );
}
