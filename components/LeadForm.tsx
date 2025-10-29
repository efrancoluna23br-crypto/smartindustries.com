'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadSchema, LeadSchema } from '@/lib/validators';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from './ui/use-toast';
import { Textarea } from './ui/textarea';
import { useState } from 'react';

export function LeadForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadSchema>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadSchema) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'HeroForm' }),
      });

      if (!response.ok) throw new Error('Network response was not ok.');
      
      toast({
        title: "¡Gracias!",
        description: "Un especialista se pondrá en contacto pronto.",
      });
      reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema. Por favor, intenta de nuevo.",
        variant: 'destructive',
      });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Input placeholder="Nombre" {...register('name')} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <Input placeholder="Email (Opcional)" {...register('email')} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <Input placeholder="Teléfono (Opcional)" {...register('phone')} />
      </div>
       <div>
        <Textarea placeholder="Nota (Opcional)" {...register('note')} />
      </div>
      {/* Honeypot field for anti-spam */}
      <input type="text" {...register('honeypot')} className="hidden" />

      <Button type="submit" disabled={isLoading} className="w-full bg-neon text-neon-foreground hover:bg-neon/90">
        {isLoading ? 'Enviando...' : 'Solicitar Demo'}
      </Button>
    </form>
  );
}
