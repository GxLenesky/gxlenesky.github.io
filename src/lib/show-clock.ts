// Dates on the schedule refer to the city where the show takes place.
const zones: Record<string, string> = {
  beijing: 'Asia/Shanghai', chengdu: 'Asia/Shanghai', chifeng: 'Asia/Shanghai',
  guangzhou: 'Asia/Shanghai', hangzhou: 'Asia/Shanghai', hefei: 'Asia/Shanghai',
  nanjing: 'Asia/Shanghai', qingdao: 'Asia/Shanghai', shanghai: 'Asia/Shanghai',
  shenyang: 'Asia/Shanghai', tianjin: 'Asia/Shanghai',
  newark: 'America/New_York', miami: 'America/New_York', 'new york city': 'America/New_York',
  chantilly: 'America/New_York', fairfax: 'America/New_York',
  'monterey park': 'America/Los_Angeles', tulsa: 'America/Chicago', 'los angeles': 'America/Los_Angeles',
};

export function archiveInstant(date: string, city: string, timezone?: string) {
  const zone = timezone || (Object.hasOwn(zones, city.toLowerCase()) ? zones[city.toLowerCase()] : 'UTC');
  const calendar = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
  });
  // Find the first second whose local calendar date is later, including DST changes.
  const midnight = Date.parse(date) / 1000;
  let low = midnight - 86400;
  let high = midnight + 2 * 86400;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (calendar.format(mid * 1000) > date) high = mid;
    else low = mid;
  }
  return high * 1000;
}
