'use client';

// FIX: Added missing import for zod.
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, ContactSchema } from '@/lib/validators';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from './ui/use-toast';
import { useState } from 'react';
import { Label } from './ui/label';

type Dict = {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    success: string;
    error: string;
}

type ValidationDict = {
    name_required: string;
    email_invalid: string;
    message_min: string;
}

export function ContactForm({ dict, validation }: { dict: Dict, validation: ValidationDict }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema.extend({
        name: z.string().min(2, { message: validation.name_required }),
        email: z.string().email({ message: validation.email_invalid }),
        message: z.string().min(10, { message: validation.message_min }),
    })),
  });

  const onSubmit = async (data: ContactSchema) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'ContactForm' }),
      });

      if (!response.ok) throw new Error('Network response was not ok.');
      
      toast({
        title: "¡Enviado!",
        description: dict.success,
      });
      reset();
    } catch (error) {
      toast({
        title: "Error",
        description: dict.error,
        variant: 'destructive',
      });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid gap-2">
            <Label htmlFor="name">{dict.name}</Label>
            <Input id="name" placeholder={dict.namePlaceholder} {...register('name')} />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div className="grid gap-2">
            <Label htmlFor="email">{dict.email}</Label>
            <Input id="email" placeholder={dict.emailPlaceholder} {...register('email')} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div className="grid gap-2">
            <Label htmlFor="phone">{dict.phone}</Label>
            <Input id="phone" {...register('phone')} />
        </div>
        <div className="grid gap-2">
            <Label htmlFor="message">{dict.message}</Label>
            <Textarea id="message" placeholder={dict.messagePlaceholder} {...register('message')} />
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? 'Enviando...' : dict.submit}
        </Button>
    </form>
  );
}
