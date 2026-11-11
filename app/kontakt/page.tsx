import { ContactForm } from './ContactForm';

export default function Kontakt() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="mx-auto w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-4xl">
        Kontakt
      </h1>
      <div className="-mx-6 mt-12 lg:mx-0">
        <ContactForm />
      </div>
    </main>
  );
}
