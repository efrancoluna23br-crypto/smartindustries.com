import { z } from 'zod';

// Usado en componentes cliente, por eso no usa i18n directamente
export const leadSchema = z.object({
  name: z.string().min(2, { message: 'Ingresa tu nombre' }),
  email: z.string().email({ message: 'Email inválido' }).optional().or(z.literal('')),
  phone: z.string().optional(),
  source: z.string().optional(),
  note: z.string().optional(),
  consent: z.boolean().optional(),
  utm: z.string().optional(),
  honeypot: z.string().optional(), // Anti-spam
});

export type LeadSchema = z.infer<typeof leadSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, { message: 'Ingresa tu nombre' }),
  email: z.string().email({ message: 'Ingresa un email válido' }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres' }),
});

export type ContactSchema = z.infer<typeof contactSchema>;
