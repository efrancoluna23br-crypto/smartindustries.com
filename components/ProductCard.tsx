'use client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

type Product = {
  id: string;
  name: string;
  description: string;
  type: 'SaaS' | 'Agente';
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
        whileHover={{ y: -5 }}
        className="h-full"
    >
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
                <span className={`text-xs font-semibold uppercase px-2 py-1 rounded ${
                    product.type === 'SaaS' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'
                }`}>
                    {product.type}
                </span>
            </CardContent>
        </Card>
    </motion.div>
  );
}
