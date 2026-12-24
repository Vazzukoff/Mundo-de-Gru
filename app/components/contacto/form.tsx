import type { ChangeEvent, FormEvent } from 'react';
import type { ContactFormData, ContactFormErrors } from '@/schemas/schemas';
import FormInput from '@/components/contacto/form-input';
import FormTextarea from '@/components/contacto/text-area';
import StatusMessage, { type FormStatus } from '@/components/contacto/status-message';

type ContactFormProps = {
  formData: ContactFormData;
  errors: ContactFormErrors;
  status: FormStatus;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

export default function ContactForm({
  formData,
  errors,
  status,
  onSubmit,
  onChange,
}: ContactFormProps) {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10">
      <h2 className="text-3xl font-bold tracking-[-0.02em] text-ink">¡Ven a conocernos!</h2>
      <p className="mt-3 leading-relaxed text-pretty text-ink-soft">
        Agenda tu visita guiada y descubre nuestro nido lleno de juegos, colores y aprendizajes
      </p>

      <form className="mt-8 space-y-5" onSubmit={onSubmit}>
        <FormInput
          label="Nombre del adulto"
          id="name"
          type="text"
          value={formData.name}
          onChange={onChange}
          placeholder="¿Cómo te llamas?"
          error={errors.name}
        />

        <FormInput
          label="Correo Electrónico"
          id="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          placeholder="nombre@email.com"
          error={errors.email}
        />

        <FormInput
          label="Número telefónico"
          id="phone"
          type="text"
          value={formData.phone}
          onChange={onChange}
          placeholder="¿Cuál es tu número?"
          error={errors.phone}
        />

        <FormTextarea
          label="Mensaje o consulta"
          id="message"
          value={formData.message}
          onChange={onChange}
          placeholder="¿Hay algo que quieras preguntarnos?"
          error={errors.message}
        />

        <button type="submit" className="button-main h-14 w-full px-6">
          <span className="relative">Enviar mensaje</span>
        </button>

        <StatusMessage status={status} />
      </form>
    </div>
  );
}
