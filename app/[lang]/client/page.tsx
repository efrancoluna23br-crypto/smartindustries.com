import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default async function ClientPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <div className="container py-12">
            <Card>
                <CardHeader>
                    <CardTitle>Panel de Cliente</CardTitle>
                    <CardDescription>Esta área será privada y accesible solo para clientes autenticados.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
