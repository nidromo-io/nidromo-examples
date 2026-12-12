import { Nidromo, NidromoError, type StandingRow } from 'nidromo';

// Rendered on the server for every request: the API key (if any) never reaches the browser.
export const dynamic = 'force-dynamic';

const api = new Nidromo({
  apiKey: process.env.NIDROMO_API_KEY,
  baseUrl: process.env.NIDROMO_BASE_URL || undefined,
});

/** The season to show: ?season=… (needs a key), NIDROMO_SEASON, else the season of the keyless example table. */
async function seasonId(requested?: string): Promise<string> {
  if (requested) return requested;
  if (process.env.NIDROMO_SEASON) return process.env.NIDROMO_SEASON;
  const examples = await api.listExamples();
  const standings = examples.data.find((e) => e.key === 'standings');
  const season = standings && new URL(standings.url, 'https://api.nidromo.io').searchParams.get('season');
  if (!season) throw new Error('no example table listed at /v1/examples');
  return season;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ season?: string }> }) {
  const { season: requested } = await searchParams;
  let title = 'Standings';
  let rows: StandingRow[] = [];
  let error: string | null = null;
  try {
    const season = await seasonId(requested);
    const [info, table] = await Promise.all([api.getSeason(season), api.getStandings({ season })]);
    title = `${info.data.competition.name ?? 'Standings'} ${info.data.name}`;
    rows = table.data;
  } catch (err) {
    if (!(err instanceof NidromoError)) throw err;
    error = err.status === 401 || err.status === 403
      ? `${err.message}. Without an API key only the example URLs answer: set NIDROMO_API_KEY.`
      : err.message;
  }

  // seasons played in groups have one table per group
  const groups = [...new Set(rows.map((r) => r.group ?? ''))];

  return (
    <main>
      <h1>{title}</h1>
      {error && <p className="error">{error}</p>}
      {groups.map((group) => (
        <section key={group}>
          {group && <h2>{group}</h2>}
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th className="team">Team</th>
                <th>P</th>
                <th>W</th>
                <th>L</th>
                <th>Score</th>
                <th>Pts</th>
              </tr>
            </thead>
            <tbody>
              {rows.filter((r) => (r.group ?? '') === group).map((r) => (
                <tr key={r.team_id}>
                  <td>{r.rank}</td>
                  <td className="team">{r.team}</td>
                  <td>{r.played}</td>
                  <td>{r.won}</td>
                  <td>{r.lost}</td>
                  <td>{r.score_for}:{r.score_against}</td>
                  <td><strong>{r.points}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p className="source">
        Data: <a href="https://nidromo.io">Nidromo API</a>
      </p>
    </main>
  );
}
