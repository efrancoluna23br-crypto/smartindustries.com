// FIX: Import React to make React namespace available.
import React from 'react';

// Este es el layout para todas las rutas que tienen un idioma.
// No incluye Header/Footer para dar flexibilidad a los grupos de rutas (ej. auth vs marketing).
export default function LangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
