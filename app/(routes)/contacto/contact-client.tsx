"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ContactFormSchema,
  type ContactFormData,
  type ContactFormErrors,
} from "@/schemas/schemas";
import ContactForm from "@/components/contacto/form";
import type { FormStatus } from "@/components/contacto/status-message";

const EMPTY_FORM: ContactFormData = { name: "", phone: "", email: "", message: "" };

// Narrows the first segment of a validation issue's path to a form field.
const isFormField = (key: PropertyKey | undefined): key is keyof ContactFormData =>
  typeof key === "string" && Object.hasOwn(ContactFormSchema.shape, key);

export default function ContactoClient() {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);

  const [status, setStatus] = useState<FormStatus>("idle");
  // Ignores repeated submits (double click, Enter + click) while a request is
  // in flight, without changing the button's appearance.
  const sendingRef = useRef(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;
    setErrors({});
    setStatus("idle");

    const result = ContactFormSchema.safeParse(formData);
    if (!result.success) {
      // Same as before: when a field has several issues, the last one is shown.
      const formErrors: ContactFormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (isFormField(field)) formErrors[field] = issue.message;
      });
      setErrors(formErrors);
      setStatus("error");
      return;
    }

    sendingRef.current = true;
    try {
      const response = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!response.ok) throw new Error("Error en el envío");

      setStatus("success");
      setFormData(EMPTY_FORM);
    } catch {
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  };

  return (
    <ContactForm
      formData={formData}
      status={status}
      errors={errors}
      onSubmit={handleSubmit}
      onChange={handleChange}
    />
  );
}