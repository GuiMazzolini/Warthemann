'use client';

import { FormEvent, useState } from 'react';

type Fields = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: '', email: '', message: '' };

function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = 'Bitte geben Sie Ihren Namen an.';

  if (!values.email.trim()) {
    errors.email = 'Bitte geben Sie Ihre E-Mail-Adresse an.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Bitte prüfen Sie die E-Mail-Adresse.';
  }

  if (!values.message.trim()) errors.message = 'Bitte schreiben Sie eine Nachricht.';

  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-card px-6 py-12 text-left text-stone-900 sm:px-10 lg:px-14 lg:py-16">
        <p className="font-serif text-2xl">Danke für Ihre Nachricht.</p>
        <button
          type="button"
          className="mt-8 border-b border-[#c4a574] pb-1 font-serif text-stone-900"
          onClick={() => {
            setFields(empty);
            setSent(false);
          }}
        >
          Weitere Nachricht
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="bg-card px-6 py-12 text-left text-stone-900 sm:px-10 lg:px-14 lg:py-16"
    >
      <p className="text-sm text-stone-600">Alle Felder sind Pflichtfelder.</p>

      <div className="mt-8">
        <label htmlFor="name" className="font-serif text-lg">
          Ihr Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          onChange={(event) => update('name', event.target.value)}
          className="mt-2 w-full border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none focus-visible:outline-2 focus-visible:outline-[#c4a574]"
        />
        {errors.name ? (
          <p id="name-error" className="mt-2 text-sm text-red-700">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <label htmlFor="email" className="font-serif text-lg">
          Ihre E-Mail-Adresse
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          onChange={(event) => update('email', event.target.value)}
          className="mt-2 w-full border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none focus-visible:outline-2 focus-visible:outline-[#c4a574]"
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-sm text-red-700">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="font-serif text-lg">
          Ihre Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={fields.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          onChange={(event) => update('message', event.target.value)}
          className="mt-2 w-full border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none focus-visible:outline-2 focus-visible:outline-[#c4a574]"
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="mt-8 bg-stone-900 px-6 py-3 font-serif text-white"
      >
        Senden
      </button>
    </form>
  );
}
