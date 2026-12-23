import input from './shows.csv?raw';
import { readShows } from '../lib/shows';
import { archiveInstant } from '../lib/show-clock';
import { scheduleView } from '../lib/schedule-view';

export const shows = readShows(input, 'shows.csv').sort((a,b) => b.date.localeCompare(a.date))
  .map((show, id) => ({ ...show, id }));
export const clocks = shows.map(({ date, city, timezone, id }) => ({
  id, city, date, archiveAt: archiveInstant(date, city, timezone),
}));
export const snapshot = scheduleView(clocks, Date.now());
