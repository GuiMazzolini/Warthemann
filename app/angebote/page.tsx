import Link from 'next/link';
import { Caveat } from 'next/font/google';
import { groups } from './groups';
import { OfferPhotos } from './OfferPhotos';

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
});

export default function Angebote() {
  return (
      <main
        className={`${caveat.variable} relative z-10 mx-auto w-full max-w-6xl px-6 py-16 text-center`}
      >
        <h1 className="font-serif text-4xl">Angebote</h1>
        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm justify-center">
          {groups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="underline">
              {group.nav}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-14">
          {groups.map((group, index) => {
            const imagesOnRight = index % 2 === 0;

            return (
              <section
                key={group.id}
                id={group.id}
                className="relative -mx-6 scroll-mt-8 bg-card lg:mx-0"
              >
                <div className="px-6 py-12 text-stone-900 sm:px-10 lg:px-12 lg:py-16">
                  <h2 className="mx-auto w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-2xl">
                    {group.title}
                  </h2>
                  <div className="mt-10 flex flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-stretch">
                    <ul className="min-w-0 space-y-8 text-center lg:flex lg:flex-col lg:justify-center lg:text-left">
                      {group.offers.map((offer) => (
                        <li key={offer.title}>
                          <h3 className="mx-auto w-fit border-b border-[#c4a574] pb-1 font-serif text-lg lg:mx-0">
                            {offer.title}
                          </h3>
                          {offer.line ? (
                            <p className="mt-2 font-serif text-base leading-snug text-stone-700">
                              {offer.line}
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                    <OfferPhotos
                      images={group.images}
                      className={imagesOnRight ? undefined : 'lg:order-first'}
                    />
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <p className="mt-14 border-t border-stone-300 pt-10">
          Das ist nur eine Auswahl aus meinem Angebot, gerne können wir
          gemeinsam ganz individuell und aktuell ein Konzept für Sie und/oder
          Ihre Einrichtung erstellen!{' '}
          <Link href="/kontakt" className="underline">
            Anfrage schreiben
          </Link>
        </p>
      </main>
  );
}
