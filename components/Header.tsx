'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from './ui/button';
import { Locale } from '@/app/i18n/config';

type NavDict = {
    [key: string]: string;
}

export function Header({ dict, lang }: { dict: NavDict, lang: Locale }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: `/${lang}/soluciones`, label: dict.solutions },
    { href: `/${lang}/casos`, label: dict.cases },
    { href: `/${lang}/productos-ia`, label: dict.products },
    { href: `/${lang}/ai-lab`, label: dict.ai_lab },
    { href: `/${lang}/contacto`, label: dict.contact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="container flex items-center justify-between h-16">
        <Link href={`/${lang}`} className="text-xl font-bold text-neon">
          SmartIndustries
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <Button asChild>
                <Link href={`/${lang}/login`}>{dict.login}</Link>
            </Button>
        </div>
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {isOpen && (
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-background border-t">
          <nav className="container flex flex-col py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
             <div className="pt-4 border-t flex items-center justify-between">
                <LanguageSwitcher />
                <Button asChild>
                    <Link href={`/${lang}/login`}>{dict.login}</Link>
                </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
