'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import Link from 'next/link';
import { Locale } from '@/app/i18n/config';

type Case = {
  id: string;
  title: string;
  description: string;
  vertical: string;
};

export function CaseGrid({ cases, lang }: { cases: Case[], lang: Locale }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {cases.map((caseItem, index) => (
        <motion.div
          key={caseItem.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <Card className="h-full hover:border-neon transition-colors">
            <CardHeader>
              <CardTitle>{caseItem.title}</CardTitle>
              <CardDescription>{caseItem.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <span className="text-xs font-semibold uppercase text-neon bg-neon/10 px-2 py-1 rounded">
                {caseItem.vertical}
              </span>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
