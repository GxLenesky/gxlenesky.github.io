import { parse } from 'csv-parse/sync';

const columns = [
  'date', 'city', 'venue', 'event',
  'official_url',
] as const;
export type Show = Record<typeof columns[number], string> & { timezone?: string; ticket_url?: string };

export function readShows(input: string, file: string): Show[] {
  const rows: string[][] = parse(input, { bom: true, trim: true, skip_empty_lines: true });
  const header = rows.shift() ?? [];
  const expected = [...columns, ...['timezone', 'ticket_url'].filter(key => header.includes(key))];
  if (header.length !== expected.length || !expected.every(key => header.includes(key))) {
    throw new Error(`${file}: expected columns ${columns.join(',')}`);
  }
  return rows.map((row, index) => {
    const show = Object.fromEntries(header.map((key, i) => [key, row[i].trim()])) as Show;
    function invalid(reason: string): never {
      throw new Error(`${file}, record ${index + 1}: ${reason}`);
    }
    if (!show.event || !show.venue || !show.city) invalid('event, venue and city are required');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(show.date) ||
        isNaN(Date.parse(show.date)) || new Date(show.date).toISOString().slice(0, 10) !== show.date) {
      invalid('date must be a real YYYY-MM-DD');
    }
    if (show.timezone) {
      try { new Intl.DateTimeFormat('en', { timeZone: show.timezone }); }
      catch { invalid('unknown timezone'); }
    }
    for (const url of [show.official_url, show.ticket_url]) {
      if (url && (!URL.canParse(url) || !['http:', 'https:'].includes(new URL(url).protocol))) {
        invalid('links must be absolute HTTP(S) URLs');
      }
    }
    return show;
  });
}
