// Show IDs are permanent CSV keys, independent of the current display order.
export interface ShowClock { id: number; city: string; date: string; archiveAt: number }

export function scheduleView<T extends ShowClock>(clocks: T[], now: number) {
  const archive = clocks.filter(show => now >= show.archiveAt);
  const upcoming = clocks.filter(show => now < show.archiveAt).sort((a,b) => a.date.localeCompare(b.date));
  const cities = new Map<string, { count: number; first: number; name: string }>();
  for (const show of archive) {
    const key = show.city.toLowerCase();
    const entry = cities.get(key);
    if (entry) entry.count++;
    else cities.set(key, { count: 1, first: show.id, name: show.city });
  }
  return { archive, upcoming, cities };
}
