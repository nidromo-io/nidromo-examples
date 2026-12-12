# nidromo-examples

[![CI](https://github.com/nidromo-io/nidromo-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/nidromo-io/nidromo-examples/actions/workflows/ci.yml)
[![API status](https://status.nidromo.io/badge.svg)](https://status.nidromo.io)

Small, runnable examples for the [Nidromo API](https://nidromo.io/docs/) (fixtures, results, standings and live scores).
Each one prints or renders a league table.

| Folder | What it shows | Run |
|---|---|---|
| [`curl/`](curl/) | Plain HTTP with curl | `sh curl/examples.sh` |
| [`node/`](node/) | Node.js with the [JavaScript client](https://github.com/nidromo-io/nidromo-js) | `cd node && npm install && node standings.mjs` |
| [`nextjs/`](nextjs/) | Next.js (App Router) server component rendering a React table | `cd nextjs && npm install && npm run dev` |
| [`python/`](python/) | Python with the [Python client](https://github.com/nidromo-io/nidromo-python) | `cd python && pip install -r requirements.txt && python standings.py` |

## API key

**No key needed to try them:** without a key the examples use the URLs listed at
[`https://api.nidromo.io/v1/examples`](https://api.nidromo.io/v1/examples), which answer without a key (served from a cache).
Everything else needs a key ([plans](https://nidromo.io/pricing/)); pass it through the environment, never in code:

```sh
export NIDROMO_API_KEY=nid_…
export NIDROMO_SEASON=<season id>   # optional: show another table
```

The clients send the key as `Authorization: Bearer <key>`. Keep it on the server: whoever has it uses your limits.

## Notes

- The clients are not on npm/PyPI yet; the examples install them from their GitHub releases.
- CI runs every example against the API on each push and once a week.

## Links

- Documentation: https://nidromo.io/docs/
- OpenAPI document: https://nidromo.io/docs/nidromo.openapi.json
- API status: https://status.nidromo.io

## License

MIT. Data received from the API is subject to the [Nidromo terms](https://nidromo.io/terms/).
