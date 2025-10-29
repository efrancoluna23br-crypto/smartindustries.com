'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { LeadForm } from './LeadForm';

type HeroDict = {
    title: string;
    subtitle: string;
    cta_demo: string;
    cta_simulator: string;
}

export function Hero({ dict }: { dict: HeroDict }) {
  return (
    <section className="container text-center py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
          {dict.title}
        </h1>
        <p className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-muted-foreground">
          {dict.subtitle}
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8"
      >
        <div className="max-w-md mx-auto">
            <LeadForm />
        </div>
      </motion.div>
    </section>
  );
}
