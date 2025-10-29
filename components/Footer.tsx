import { Locale } from '@/app/i18n/config';
import Link from 'next/link';

type NavDict = {
    [key: string]: string;
}

export function Footer({ dict, lang }: { dict: NavDict, lang: Locale }) {
  const links = [
    { href: `/${lang}/nosotros`, label: dict.about },
    { href: `/${lang}/partners`, label: dict.partners },
    { href: `/${lang}/recursos`, label: dict.resources },
    { href: `/${lang}/contacto`, label: dict.contact },
  ];
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Smart Industries. Todos los derechos reservados.
        </p>
        <nav className="flex gap-4">
            {links.map(link => (
                <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.label}
                </Link>
            ))}
        </nav>
      </div>
    </footer>
  );
}
