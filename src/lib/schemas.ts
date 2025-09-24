import { z } from 'zod';

export const faqSchema = z.object({
  question: z
    .string()
    .min(10, { message: 'La pregunta debe tener al menos 10 caracteres.' }),
  answer: z
    .string()
    .min(20, { message: 'La respuesta debe tener al menos 20 caracteres.' }),
  modality: z.enum(['Secundaria', 'Técnica', 'Ambas'], {
    required_error: 'Debe seleccionar una modalidad.',
  }),
  cycle: z.enum(['Básico', 'Superior', 'Ambos'], {
    required_error: 'Debe seleccionar un ciclo.',
  }),
});
