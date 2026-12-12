# curl

```sh
sh examples.sh                                  # keyless: status, example URLs, the example table
NIDROMO_API_KEY=nid_… NIDROMO_SEASON=<season id> sh examples.sh
```

Without a key only the URLs listed at https://api.nidromo.io/v1/examples answer. With a key, send it as
`Authorization: Bearer <key>` (or `X-API-Key: <key>`). Pipe the output into `jq` for readable JSON.
