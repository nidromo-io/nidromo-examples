#!/usr/bin/env sh
# Nidromo API with curl. Without NIDROMO_API_KEY only the example URLs listed at /v1/examples answer;
# with a key every endpoint of your plan does.
set -eu

BASE="${NIDROMO_BASE_URL:-https://api.nidromo.io}"
AUTH=""
if [ -n "${NIDROMO_API_KEY:-}" ]; then
  AUTH="Authorization: Bearer ${NIDROMO_API_KEY}"
fi

get() {
  if [ -n "$AUTH" ]; then
    curl -fsS -H "$AUTH" "$BASE$1"
  else
    curl -fsS "$BASE$1"
  fi
}

echo "== Service status"
get /v1/status
echo

echo "== Keyless example URLs"
get /v1/examples
echo

# The season of the example table (or your own: NIDROMO_SEASON=<season id>)
SEASON="${NIDROMO_SEASON:-}"
if [ -z "$SEASON" ]; then
  SEASON=$(get /v1/examples | grep -o '/v1/standings?season=[0-9a-f-]*' | head -n 1 | sed 's/.*season=//')
fi

echo "== Standings of season $SEASON"
get "/v1/standings?season=$SEASON"
echo
