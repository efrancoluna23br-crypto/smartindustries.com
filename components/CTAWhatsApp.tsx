import { MessageCircle } from 'lucide-react';
import Link from 'next/link';

export function CTAWhatsApp() {
  // El número de teléfono podría venir de una variable de entorno
  const phoneNumber = "5491112345678";
  const message = "Hola, me gustaría recibir más información sobre sus soluciones de IA.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Link 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
    </Link>
  );
}
