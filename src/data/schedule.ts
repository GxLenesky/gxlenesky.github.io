import input from './shows.csv?raw';
import { readShows } from '../lib/shows';
import { archiveInstant } from '../lib/show-clock';
import { scheduleView } from '../lib/schedule-view';

export const shows = readShows(input, 'shows.csv')
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(show => ({ ...show, archiveAt: archiveInstant(show.date, show.location.timezone) }));
export const snapshot = scheduleView(shows, Date.now());
// Only send the fields needed for browser-side rollover.
export const clocks = shows.map(({ id, city, date, archiveAt }) => ({ id, city, date, archiveAt }));
