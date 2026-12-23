// IDs refer to rows in the schedule, which is sorted newest first.
export interface ShowClock { id: number; city: string; date: string; archiveAt: number }

export function scheduleView(clocks: ShowClock[], now: number) {
  const archive = clocks.filter(show => now >= show.archiveAt);
  const upcoming = clocks.filter(show => now < show.archiveAt).sort((a,b) => a.date.localeCompare(b.date));
  const cities = new Map<string, { count: number; first: number }>();
  for (const show of archive) {
    const key = show.city.toLowerCase();
    const entry = cities.get(key);
    if (entry) entry.count++;
    else cities.set(key, { count: 1, first: show.id });
  }
  return { archive, upcoming, cities };
}
