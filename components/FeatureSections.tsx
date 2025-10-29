import { Car, Store, Stethoscope } from 'lucide-react';

const features = [
  {
    icon: Car,
    title: 'Automotriz',
    description: 'Simplificamos la gestión de concesionarios con CRM, simuladores de crédito y software para planes de ahorro.'
  },
  {
    icon: Store,
    title: 'Retail & Servicios',
    description: 'Potenciamos la lealtad de clientes con JoinZenter, Loyalty QR y soluciones de CRM White Label a medida.'
  },
  {
    icon: Stethoscope,
    title: 'Salud',
    description: 'Optimizamos la gestión de clínicas y consultorios con ClinicFlow para turnos, historias clínicas y más.'
  }
];

export function FeatureSections() {
  return (
    <section className="container py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Soluciones por Industria</h2>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
          Tecnología diseñada para los desafíos específicos de tu sector.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-secondary rounded-full">
                <feature.icon className="h-8 w-8 text-neon" />
              </div>
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="mt-2 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
