import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity.config';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">Studio</h1>
        <p className="mt-6 leading-relaxed">
          Sanity ist noch nicht verbunden. Einmal im Projektordner anmelden und das Projekt anlegen,
          dann erscheint hier der Schreibplatz.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
