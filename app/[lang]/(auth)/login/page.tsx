import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function LoginPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-2xl">{dict.nav.login}</CardTitle>
                <CardDescription>Ingresa tus credenciales para acceder a tu panel.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Contraseña</Label>
                    <Input id="password" type="password" required />
                </div>
                <Button className="w-full">Ingresar</Button>
                <div className="mt-4 text-center text-sm">
                    ¿No tienes cuenta?{' '}
                    <Link href={`/${lang}/register`} className="underline">
                        Regístrate
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
