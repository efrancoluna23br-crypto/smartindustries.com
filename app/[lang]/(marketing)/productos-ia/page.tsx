import { ProductCard } from '@/components/ProductCard';
import { getDictionary } from '@/app/i18n/dicts';
import { getProducts } from '@/lib/api';
import { Locale } from '@/app/i18n/config';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.products,
    description: "Conoce nuestra suite de productos y agentes de IA diseñados para optimizar tu negocio.",
  };
}

export default async function ProductosPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);
  const products = await getProducts();

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">{dict.nav.products}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">Agentes de IA y soluciones SaaS listas para transformar tu operación.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          // FIX: Wrapped ProductCard in a div and moved the key prop to fix a typing error.
          <div key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}