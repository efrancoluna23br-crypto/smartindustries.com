'use client';
import { motion } from 'framer-motion';

type Kpi = {
  value: string;
  label: string;
};

export function KPIs({ kpis }: { kpis: Kpi[] }) {
  return (
    <section className="bg-secondary py-12">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {kpis.map((kpi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl md:text-5xl font-bold text-neon">{kpi.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{kpi.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
