import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { readShows } from '../src/lib/shows.ts';
import { archiveInstant } from '../src/lib/show-clock.ts';
import { scheduleView } from '../src/lib/schedule-view.ts';

const header = 'id,date,city,venue,event,official_url,timezone,latitude,longitude';
const city = '82,2027-01-31,Chicago,"Hall, Chicago",Test,,America/Chicago,41.88,-87.63';
const other = '0,2027-01-30,Chicago,Hall,Test';
const read = (...rows) => readShows([header, ...rows].join('\n'), 'fixture.csv');

test('published schedule parses and reversing CSV order preserves IDs and city details', () => {
  const csv = readFileSync(new URL('../src/data/shows.csv', import.meta.url), 'utf8');
  const shows = readShows(csv, 'shows.csv');
  assert.equal(new Set(shows.map(s => s.id)).size, shows.length);
  assert.deepEqual(read(other, city), read(city, other).reverse());
});

test('insertion, rescheduling and changing venue/title leave existing keys intact', () => {
  const edited = '0,2027-02-01,CHICAGO,Another hall,Renamed';
  const rows = read('101,2027-03-01,Chicago,Hall,Added', edited, city);
  assert.deepEqual(rows.map(s => s.id), [101, 0, 82]);
  assert.deepEqual(rows[1].location, rows[2].location);
  assert.equal(rows[2].venue, 'Hall, Chicago');
});

test('retiring keeps city data and blocks ID reuse', () => {
  const retired = city.replace('2027-01-31', 'retired');
  assert.deepEqual(read(retired, other).map(s => s.id), [0]);
  assert.throws(() => read(retired, city), /duplicate show id/);
  assert.throws(() => read(other, other, city), /duplicate show id/);
  for (const id of ['', '-1', '1.2', '00', '9007199254740992']) {
    assert.throws(() => read(city.replace(/^82/, id)), /id must/);
  }
});

test('missing, conflicting and invalid city data fail before publication', () => {
  assert.throws(() => read(other), /needs timezone/);
  assert.throws(() => read(city, other + ',,America/Chicago,41,0'), /conflicting/);
  assert.throws(() => read(city.replace('41.88', '91')), /latitude/);
  assert.throws(() => read(city.replace('-87.63', '-181')), /longitude/);
  assert.throws(() => read(city.replace('America/Chicago', 'Unknown')), /timezone/);
  assert.throws(() => read(city.replace('-87.63', '')), /longitude/);
});

test('local midnight moves the same show from upcoming to the map, including DST', () => {
  const [show] = read(city);
  const archiveAt = archiveInstant(show.date, show.location.timezone);
  assert.equal(archiveAt, Date.parse('2027-02-01T06:00:00Z'));
  assert.equal(archiveInstant('2027-03-14', show.location.timezone), Date.parse('2027-03-15T05:00:00Z'));
  const entries = [{ ...show, archiveAt }];
  assert.equal(scheduleView(entries, archiveAt - 1).upcoming[0].id, 82);
  assert.equal(scheduleView(entries, archiveAt).cities.get('chicago').first, 82);
});
