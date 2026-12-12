// Prints a league table with the Nidromo client (nidromo-js).
//
//   npm install
//   node standings.mjs                       # keyless: the example table
//   NIDROMO_API_KEY=nid_… NIDROMO_SEASON=<season id> node standings.mjs
import { Nidromo, NidromoError } from 'nidromo';

const api = new Nidromo({
  apiKey: process.env.NIDROMO_API_KEY,
  baseUrl: process.env.NIDROMO_BASE_URL || undefined,
});

/** The season to show: NIDROMO_SEASON, else the season of the keyless example table. */
async function seasonId() {
  if (process.env.NIDROMO_SEASON) return process.env.NIDROMO_SEASON;
  const examples = await api.listExamples();
  const standings = examples.data.find((e) => e.key === 'standings');
  if (!standings) throw new Error('no example table listed at /v1/examples');
  return new URL(standings.url, 'https://api.nidromo.io').searchParams.get('season');
}

try {
  const season = await seasonId();
  const { data: info } = await api.getSeason(season);
  const { data: rows } = await api.getStandings({ season });

  console.log(`${info.competition?.name ?? 'Season'} ${info.name ?? ''}\n`);
  console.log(' #  Team                              P    W    L  Pts');
  for (const r of rows) {
    console.log(`${String(r.rank).padStart(2)}  ${(r.team ?? "").padEnd(32).slice(0, 32)} ${String(r.played).padStart(3)} ${String(r.won).padStart(4)} ${String(r.lost).padStart(4)} ${String(r.points).padStart(4)}`);
  }
  const rl = api.lastRateLimit;
  if (rl?.dailyRemaining != null) console.log(`\n${rl.dailyRemaining} requests left today`);
} catch (err) {
  if (err instanceof NidromoError) {
    console.error(`${err.message}${err.status === 401 || err.status === 403 ? ' (without a key only the example URLs answer)' : ''}`);
    process.exit(1);
  }
  throw err;
}
