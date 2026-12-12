<h1 align="center"><img src="../public/agrivista-mark.svg" width="34" height="34" alt=""> &nbsp;Developer guide</h1>

<p align="center">
  <a href="../README.md">README</a> &nbsp;·&nbsp; <a href="screenshots.md">Screenshots</a> &nbsp;·&nbsp; <a href="product-tour.md">Product tour</a> &nbsp;·&nbsp; <a href="market-calculations.md">Market calculations</a> &nbsp;·&nbsp; <strong>Developer guide</strong>
</p>

## Run locally

With Git and Node.js 24 installed, run:

```sh
git clone https://github.com/tejas764/agrista-development.git
cd agrista-development
npm ci
npm run dev -- --host 127.0.0.1 --port 3000
```

Open [the local app](http://127.0.0.1:3000) and select **Open dashboard**. Guest mode runs without Supabase credentials.

## Configure data sources

Set local integration variables in `.env.local`. Set preview and production variables separately on the hosting platform.

| Variable | Purpose |
| --- | --- |
| `AGMARKNET_API_KEY` | Server-side access to reported mandi prices on data.gov.in |
| `MET_NORWAY_USER_AGENT` | Application identifier and operational contact for the optional MET Norway fallback to Open-Meteo |
| `VITE_SITE_URL` | Optional deployment origin for canonical URLs and link previews |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Project settings for database-backed account workflows |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only access for privileged database operations |

For database-backed development, use a separate Supabase project and apply the [migrations](../supabase/migrations/). The [access switch](../src/lib/access.ts) controls guest mode. Configure the project and authentication callback URLs before enabling account access. Keep provider and service-role credentials on the server. [MET Norway identification requirements](https://api.met.no/doc/FAQ)

## Development

The web app uses React, TypeScript, TanStack Start, Vite, and Tailwind CSS. Start with the [market comparison screen](../src/routes/_authenticated/markets.tsx), [transport calculation](../src/lib/transport.ts), or [market data provider](../src/lib/market-providers.server.ts). The Android package has a separate [build and signing guide](../android/README.md).

```sh
npm run build
npm run lint
npm exec --yes --package=tsx -- tsx --test 'src/lib/*.test.ts'
```
