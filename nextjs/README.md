# Next.js

A league table as a React server component (Next.js App Router). The page is rendered on the server, so an API key
stays there and never reaches the browser.

```sh
npm install
npm run dev                                     # http://localhost:3000 – keyless: the example table
```

With a key, copy `.env.example` to `.env.local` and set `NIDROMO_API_KEY` (and optionally `NIDROMO_SEASON`);
`/?season=<season id>` shows another table. The code is in [`app/page.tsx`](app/page.tsx).
