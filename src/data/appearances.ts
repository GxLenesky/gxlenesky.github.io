import { shows } from './schedule';

// Selected performances are keyed by date, independent of CSV order.
const selections = [
  { dates: ['2026-11-21'], title: 'Anime USA', state: 'VA' },
  { dates: ['2026-11-08'], title: 'Mini Iwai', state: 'FL' },
  { dates: ['2026-11-07'], title: 'Toon Fusion Oklahoma', state: 'OK' },
  { dates: ['2026-10-24', '2026-10-25'], title: 'Plum Valley Idol Festival', state: 'CA' },
  { dates: ['2026-10-11'], title: 'Sekaicon', state: 'OH' },
  { dates: ['2026-09-19'], title: 'GAMEmason Idol Fes', state: 'VA' },
  { dates: ['2026-09-12', '2026-09-13'], title: 'JAPAN Fes', state: 'NY' },
];

export const appearances = selections.map(({ dates, title, state }) => {
  const cities = dates.map(date => {
    const show = shows.find(entry => entry.date === date && entry.event.startsWith(title));
    if (!show) throw new Error(`Selected appearance missing from shows.csv: ${title}, ${date}`);
    return show.city;
  });
  return { year: dates[0].slice(0, 4), title, location: [...new Set(cities)].join(' & ') + ', ' + state };
});
