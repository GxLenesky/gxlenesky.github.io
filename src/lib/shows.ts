import { parse } from 'csv-parse/sync';
import { cityLocations, type CityLocation } from '../data/city-locations.ts';

const required = ['id', 'date', 'city', 'venue', 'event'] as const;
const optional = ['official_url', 'timezone', 'latitude', 'longitude', 'ticket_url'];
export interface Show {
  id: number;
  date: string;
  city: string;
  venue: string;
  event: string;
  official_url?: string;
  ticket_url?: string;
  location: CityLocation;
}

export function readShows(input: string, file: string): Show[] {
  // In a text editor, trailing empty optional cells may be omitted.
  const records: string[][] = parse(input, {
    bom: true, trim: true, skip_empty_lines: true, relax_column_count_less: true,
  });
  const header = records.shift() ?? [];
  const expected = [...required, ...optional.filter(key => header.includes(key))];
  if (header.length !== expected.length || !expected.every(key => header.includes(key))) {
    throw new Error(`${file}: expected columns ${expected.join(',')}`);
  }
  const rows = records.map(row =>
    Object.fromEntries(header.map((key, i) => [key, row[i]?.trim() ?? '']))
  );
  const locations = cityLocations(rows, file);
  const ids = new Set<number>();
  const shows: Show[] = [];
  for (const [index, row] of rows.entries()) {
    const { id: rawId, date, city, venue, event, official_url, ticket_url } = row;
    function invalid(reason: string): never {
      throw new Error(`${file}, record ${index + 1}: ${reason}`);
    }
    const id = Number(rawId);
    if (!/^(0|[1-9]\d*)$/.test(rawId) || !Number.isSafeInteger(id)) {
      invalid('id must be a permanent non-negative integer without leading zeros');
    }
    if (ids.has(id)) invalid(`duplicate show id ${id}, including retired shows`);
    ids.add(id);
    if (date === 'retired') continue;

    if (!event || !venue || !city) invalid('event, venue and city are required');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
      invalid('date must be a real YYYY-MM-DD');
    }
    const location = locations.get(city.toLowerCase()) ??
      invalid(`${city} needs timezone, latitude and longitude on one row in ${file}`);
    for (const url of [official_url, ticket_url]) {
      if (url && (!URL.canParse(url) || !['http:', 'https:'].includes(new URL(url).protocol))) {
        invalid('links must be absolute HTTP(S) URLs');
      }
    }
    shows.push({ id, date, city, venue, event, official_url, ticket_url, location });
  }
  return shows;
}
