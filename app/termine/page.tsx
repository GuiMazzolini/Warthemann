import { Suspense } from 'react';
import { connection } from 'next/server';
import { events, type EventKind, type TermineEvent } from './events';

const kindClass: Record<EventKind, string> = {
  schule: 'bg-[#d7e6f2]',
  oeffentlich: 'bg-card',
  fortbildung: 'border-l-4 border-[#c4a574] bg-card',
  lesekreis: 'bg-[#f3e0d4]',
};

const sampleIds = ['2026-07-21-8', '2026-09-19-6', '2026-07-17-10'];

const legend: { kind: EventKind; label: string; swatch: string }[] = [
  { kind: 'schule', label: 'Schule', swatch: 'bg-[#d7e6f2]' },
  { kind: 'oeffentlich', label: 'Buchabend', swatch: 'border border-stone-300 bg-card' },
  { kind: 'fortbildung', label: 'Fortbildung', swatch: 'border-l-4 border-[#c4a574] bg-card' },
  { kind: 'lesekreis', label: 'Lesekreis', swatch: 'bg-[#f3e0d4]' },
];

function numberClass(day: string, size: 'featured' | 'next' | 'past') {
  if (day.length > 5) return size === 'past' ? 'text-base' : 'text-xl';
  if (day.length > 2) return size === 'featured' ? 'text-4xl' : size === 'next' ? 'text-3xl' : 'text-2xl';
  if (size === 'featured') return 'text-6xl';
  if (size === 'next') return 'text-4xl';
  return 'text-3xl';
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M7 5 L12 10 L7 15" />
    </svg>
  );
}

function DateBlock({ day, month, size }: { day: string; month: string; size: 'featured' | 'next' | 'past' }) {
  const tone = size === 'past' ? 'text-stone-500' : 'text-stone-900';

  return (
    <div className={`w-28 shrink-0 text-center ${tone}`}>
      <p className={`font-serif leading-none ${numberClass(day, size)}`}>{day}</p>
      {month ? <p className="mt-2 text-xs uppercase tracking-widest">{month}</p> : null}
    </div>
  );
}

function Upcoming({ event, featured }: { event: TermineEvent; featured: boolean }) {
  return (
    <article
      className={`-mx-6 flex flex-col items-center gap-6 px-6 text-center text-stone-900 sm:flex-row sm:items-center sm:gap-10 sm:text-left lg:mx-0 ${
        featured ? 'py-14 sm:px-12' : 'py-10 sm:px-10'
      } ${kindClass[event.kind]}`}
    >
      <DateBlock day={event.day} month={event.month} size={featured ? 'featured' : 'next'} />
      <div>
        <h2 className={`font-serif ${featured ? 'text-3xl' : 'text-2xl'}`}>{event.title}</h2>
        <p className="mt-2 leading-relaxed text-stone-700">{event.place}</p>
      </div>
    </article>
  );
}

async function TermineLists() {
  await connection();

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const upcoming = events
    .filter((event) => event.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
  const past = events
    .filter((event) => event.end < today)
    .sort((a, b) => b.start.localeCompare(a.start));

  const samples = sampleIds
    .map((id) => events.find((event) => event.id === id))
    .filter((event): event is TermineEvent => event !== undefined);

  const pastYears: { year: string; items: TermineEvent[] }[] = [];

  for (const event of past) {
    const year = event.start.slice(0, 4);
    const group = pastYears[pastYears.length - 1];

    if (group && group.year === year) group.items.push(event);
    else pastYears.push({ year, items: [event] });
  }

  return (
    <>
      {upcoming.length > 0 ? (
        <div className="mt-14 space-y-6">
          {upcoming.map((event, index) => (
            <Upcoming key={event.id} event={event} featured={index === 0} />
          ))}
        </div>
      ) : null}

      <p className="mt-16 text-center text-sm text-stone-500">
        So wirken Schule und Lesekreis. Diese drei Termine liegen schon zurück.
      </p>
      <div className="mt-6 space-y-6">
        {samples.map((event) => (
          <Upcoming key={event.id} event={event} featured={false} />
        ))}
      </div>

      <h2 className="mx-auto mt-20 w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-2xl">
        Vergangene Termine
      </h2>

      <div className="mt-10">
        {pastYears.map((group) => (
          <details key={group.year} className="group border-b border-stone-200">
            <summary className="flex cursor-pointer list-none items-center justify-center gap-3 py-4 font-serif text-xl text-stone-500 marker:content-none [&::-webkit-details-marker]:hidden">
              {group.year}
              <Arrow />
            </summary>
            <ul>
              {group.items.map((event) => (
                <li
                  key={event.id}
                  className="flex flex-col items-center gap-3 border-t border-stone-200 py-6 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left"
                >
                  <DateBlock day={event.day} month={event.month} size="past" />
                  <div>
                    <p className="font-serif text-lg text-stone-700">{event.title}</p>
                    <p className="mt-1 text-sm text-stone-500">{event.place}</p>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}

export default function TerminePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-center font-serif text-4xl">Termine</h1>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-stone-600">
        {legend.map((item) => (
          <li key={item.kind} className="flex items-center gap-2">
            <span className={`inline-block h-4 w-4 ${item.swatch}`} />
            {item.label}
          </li>
        ))}
      </ul>

      <Suspense fallback={<p className="mt-14 text-center text-sm text-stone-500">Termine werden geladen.</p>}>
        <TermineLists />
      </Suspense>
    </main>
  );
}
