export function LogosMarcas() {
    // En una implementación real, los logos vendrían de un CMS o de la carpeta /public
    const logos = ['Logo1', 'Logo2', 'Logo3', 'Logo4', 'Logo5', 'Logo6'];
  
    return (
      <section className="container py-12">
        <h2 className="text-center text-sm font-semibold text-muted-foreground tracking-wider uppercase">
          Confían en nosotros
        </h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-4 text-center items-center">
          {logos.map((logo) => (
            <div key={logo} className="flex justify-center">
              <span className="text-muted-foreground text-2xl font-medium">{logo}</span>
            </div>
          ))}
        </div>
      </section>
    );
}
