import type { ChangeEvent } from 'react';

type FormTextareaProps = {
  label: string;
  id: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  error?: string;
};

export default function FormTextarea({ label, id, value, onChange, placeholder, error }: FormTextareaProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-2" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block h-36 w-full resize-none py-3 rounded-xl border border-ink/20 bg-white px-4 text-ink placeholder:text-ink-soft/80 focus:border-ink focus:outline-none focus:ring-4 focus:ring-block-g/35 aria-invalid:border-red-600"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        required
      ></textarea>
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}