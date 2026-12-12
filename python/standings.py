"""Prints a league table with the Nidromo client (nidromo-python).

    pip install -r requirements.txt
    python standings.py                                      # keyless: the example table
    NIDROMO_API_KEY=nid_… NIDROMO_SEASON=<season id> python standings.py
"""
import os
import sys
from urllib.parse import parse_qs, urlparse

from nidromo import Nidromo, NidromoError

api = Nidromo(os.environ.get("NIDROMO_API_KEY"), base_url=os.environ.get("NIDROMO_BASE_URL") or "https://api.nidromo.io")


def season_id() -> str:
    """The season to show: NIDROMO_SEASON, else the season of the keyless example table."""
    if os.environ.get("NIDROMO_SEASON"):
        return os.environ["NIDROMO_SEASON"]
    examples = api.list_examples()["data"]
    standings = next(e for e in examples if e["key"] == "standings")
    return parse_qs(urlparse(standings["url"]).query)["season"][0]


def main() -> int:
    try:
        season = season_id()
        info = api.get_season(season)["data"]
        rows = api.get_standings(season=season)["data"]
    except NidromoError as err:
        hint = " (without a key only the example URLs answer)" if err.status in (401, 403) else ""
        print(f"{err}{hint}", file=sys.stderr)
        return 1

    print(f"{info['competition']['name'] or 'Season'} {info['name']}\n")
    print(" #  Team                              P    W    L  Pts")
    for r in rows:
        print(f"{r['rank'] or '':>2}  {(r['team'] or '')[:32]:<32} {r['played'] or 0:>3} {r['won'] or 0:>4} "
              f"{r['lost'] or 0:>4} {r['points'] or 0:>4}")
    rl = api.last_rate_limit
    if rl and rl.daily_remaining is not None:
        print(f"\n{rl.daily_remaining} requests left today")
    return 0


if __name__ == "__main__":
    sys.exit(main())
