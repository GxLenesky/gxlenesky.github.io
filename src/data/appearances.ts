import { shows } from './schedule';

// Editorial titles can span multiple performances, in the order shown on Booking.
const selections = [
  { ids: [76], title: 'Anime USA', state: 'VA' },
  { ids: [75], title: 'Mini Iwai', state: 'FL' },
  { ids: [74], title: 'Toon Fusion Oklahoma', state: 'OK' },
  { ids: [72, 73], title: 'Plum Valley Idol Festival', state: 'CA' },
  { ids: [71], title: 'Sekaicon', state: 'OH' },
  { ids: [70], title: 'GAMEmason Idol Fes', state: 'VA' },
  { ids: [68, 69], title: 'JAPAN Fes', state: 'NY' },
];

const byId = new Map(shows.map(show => [show.id, show]));
export const appearances = selections.flatMap(({ ids, title, state }) => {
  const active = ids.map(id => byId.get(id)).filter(show => show !== undefined);
  if (!active.length) return [];
  const cities = new Set(active.map(show => show.city));
  return [{ year: active[0].date.slice(0, 4), title, location: [...cities].join(' & ') + ', ' + state }];
});
