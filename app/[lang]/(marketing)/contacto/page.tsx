import { ContactForm } from '@/components/ContactForm';
import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.contact,
    description: "Ponte en contacto con nuestro equipo para consultas o para solicitar una demostración.",
  };
}

export default async function ContactoPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <div className="container py-12">
            <div className="max-w-xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold">{dict.nav.contact}</h1>
                    <p className="mt-4 text-lg text-muted-foreground">¿Listo para empezar? Completa el formulario y nos pondremos en contacto.</p>
                </div>
                <ContactForm dict={dict.contactForm} validation={dict.validation} />
            </div>
        </div>
    );
}
