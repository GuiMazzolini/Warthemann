import { defineQuery } from 'next-sanity';
import { client } from '../../sanity/client';

export type TermineEvent = {
  id: string;
  start: string;
  end: string;
  day: string;
  month: string;
  place: string;
  title: string;
};

const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const termineQuery = defineQuery(`*[_type == "termin" && defined(start)] | order(start desc) {
  _id,
  title,
  place,
  start,
  end,
  day,
  month
}`);

type SanityTermin = {
  _id: string;
  title: string | null;
  place: string | null;
  start: string;
  end: string | null;
  day: string | null;
  month: string | null;
};

function dateParts(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return { year, month, day };
}

function displayDate(start: string, end: string, day: string | null, month: string | null) {
  if (day) return { day, month: month ?? '' };

  const from = dateParts(start);
  const to = dateParts(end);
  const monthName = months[from.month - 1] ?? '';

  if (start === end) return { day: String(from.day), month: monthName };
  if (from.year === to.year && from.month === to.month) {
    return { day: `${from.day}–${to.day}`, month: monthName };
  }
  if (from.year === to.year) {
    return { day: `${from.day}.${from.month}.–${to.day}.${to.month}.`, month: '' };
  }
  return {
    day: `${from.day}.${from.month}.${from.year}–${to.day}.${to.month}.${to.year}`,
    month: '',
  };
}

function fromSanity(row: SanityTermin): TermineEvent | null {
  if (!row.title || !row.place || !row.start) return null;
  const end = row.end || row.start;
  const shown = displayDate(row.start, end, row.day, row.month);
  return {
    id: row._id,
    start: row.start,
    end,
    day: shown.day,
    month: shown.month,
    place: row.place,
    title: row.title,
  };
}

export async function getEvents(): Promise<TermineEvent[]> {
  if (!client) return [];
  const rows = await client.fetch<SanityTermin[]>(termineQuery);
  const published = rows.flatMap((row) => {
    const event = fromSanity(row);
    return event ? [event] : [];
  });
  return published;
}