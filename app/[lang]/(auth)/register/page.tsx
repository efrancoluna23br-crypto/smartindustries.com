import { getDictionary } from '@/app/i18n/dicts';
import { Locale } from '@/app/i18n/config';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function RegisterPage({ params: { lang } }: { params: { lang: Locale } }) {
    const dict = await getDictionary(lang);
    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-2xl">Registro</CardTitle>
                <CardDescription>Crea tu cuenta para empezar.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" placeholder="Max Robinson" required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Contraseña</Label>
                    <Input id="password" type="password" required />
                </div>
                <Button className="w-full">Crear Cuenta</Button>
                 <div className="mt-4 text-center text-sm">
                    ¿Ya tienes cuenta?{' '}
                    <Link href={`/${lang}/login`} className="underline">
                        Ingresar
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
