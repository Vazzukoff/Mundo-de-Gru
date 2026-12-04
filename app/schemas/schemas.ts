// zod/mini: same validation engine and messages as classic zod, with
// tree-shakable functions instead of methods (much smaller client bundle).
import * as z from 'zod/mini';

export const ContactFormSchema = z.object({
  name: z.string().check(
    z.trim(),
    z.minLength(1, 'El nombre es obligatorio'),
    z.maxLength(50, 'El nombre no puede exceder los 50 caracteres'),
  ),

  phone: z.string().check(
    z.trim(),
    z.minLength(1, 'El número de teléfono es obligatorio'),
    z.regex(/^[0-9+\-\s]+$/, 'El teléfono contiene caracteres inválidos'),
    z.maxLength(20, 'El teléfono no puede exceder los 20 caracteres'),
  ),

  email: z.string().check(
    z.trim(),
    z.minLength(1, 'El correo electrónico es obligatorio'),
    z.email('Correo electrónico inválido'),
    z.maxLength(50, 'El correo electrónico no puede exceder los 50 caracteres'),
  ),

  message: z.string().check(
    z.trim(),
    z.minLength(1, 'El mensaje es obligatorio'),
    z.maxLength(500, 'El mensaje no puede exceder los 500 caracteres'),
  ),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;

// One message per field, as the form shows them.
export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
