import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3 px-6 py-8 text-center text-sm text-stone-600 sm:flex-row sm:justify-between sm:text-left">
        <p>Bücher erleben · Andrea Warthemann</p>
        <Link
          href="/datenschutz"
          className="text-stone-900 underline decoration-[#c4a574] underline-offset-4"
        >
          Datenschutzerklärung
        </Link>
      </div>
    </footer>
  );
}
