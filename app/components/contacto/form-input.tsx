import type { ChangeEvent } from 'react';

type FormInputProps = {
  label: string;
  id: 'name' | 'email' | 'phone';
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  error?: string;
};

export default function FormInput ({ label, id, type = "text", value, onChange, placeholder, error }: FormInputProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-2" htmlFor={id}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-13 w-full rounded-xl border border-ink/20 bg-white px-4 text-ink placeholder:text-ink-soft/80 focus:border-ink focus:outline-none focus:ring-4 focus:ring-block-g/35 aria-invalid:border-red-600"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        required
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}