export interface CityLocation {
  timezone: string;
  latitude: number;
  longitude: number;
}

// Resolve city metadata before sorting or removing retired shows. A single
// declaration in any row supplies every performance in that city.
export function cityLocations(rows: Record<string, string>[], file: string) {
  const locations = new Map<string, CityLocation>();
  for (const { id, city, timezone, latitude, longitude } of rows) {
    if (!timezone && !latitude && !longitude) continue;
    const label = `${file}, show ${id} (${city})`;
    if (!city || !timezone || !latitude || !longitude) {
      throw new Error(`${label}: supply city, timezone, latitude and longitude together`);
    }
    try { new Intl.DateTimeFormat('en-US', { timeZone: timezone }); }
    catch { throw new Error(`${label}: unknown timezone "${timezone}"`); }

    function coordinate(value: string, max: number, name: string) {
      if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) || Math.abs(Number(value)) > max) {
        throw new Error(`${label}: ${name} must be between -${max} and ${max}`);
      }
      return Number(value);
    }
    const lat = coordinate(latitude, 90, 'latitude');
    const lon = coordinate(longitude, 180, 'longitude');
    const key = city.toLowerCase();
    const prior = locations.get(key);
    if (prior && (prior.timezone !== timezone || prior.latitude !== lat || prior.longitude !== lon)) {
      throw new Error(`${label}: conflicting city locations. Use distinct names for different cities`);
    }
    locations.set(key, { timezone, latitude: lat, longitude: lon });
  }
  return locations;
}
