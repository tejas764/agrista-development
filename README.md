# Agrista Development

MarketMitra helps farmers compare mandi prices, estimate transport costs, and plan around local weather. It brings market data and government schemes into one interface in English, Marathi, and Hindi.

## What you can use

- **Market comparison** Browse crops, compare reported APMC prices, and estimate net proceeds after transport.
- **Farm weather** Use GPS or select a location to see current conditions and forecasts.
- **Government schemes** Browse agricultural programs and open their official portals.
- **Local preferences** Save crops, location, language, and accessibility preferences in the browser.

This development build opens in guest mode. Sign-in and password recovery are paused along with profiles, notifications, Mitra AI, crop diagnosis, resource sharing, and the admin console. Guest preferences stay on the device.

## Run locally

Install Git and Node.js 24, then open a terminal in the cloned `agrista-development` directory.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 3000
```

Open `http://127.0.0.1:3000`. Use **Get Started** to open the dashboard. Guest mode starts without Supabase credentials.

## Configure data sources

Copy [`.env.example`](.env.example) to `.env.local` to enable provider integrations. Configure preview and production environments on the hosting platform.

| Variable | Purpose |
| --- | --- |
| `AGMARKNET_API_KEY` | Server-side key for the official mandi-price feed on data.gov.in. |
| `MET_NORWAY_USER_AGENT` | App identification and an operational contact for the optional MET Norway forecast fallback. |
| `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` | Supabase project settings for account workflows. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only credential for database integrations and administrative functions. |
| `VITE_SITE_URL` | Optional deployment origin for canonical URLs and link previews. |

Use a separate Supabase project for this repository. Apply the migrations in [`supabase/migrations/`](supabase/migrations) when setting up database-backed features. Keep provider credentials and service-role keys in server-side environment variables.

Prices use the source's reporting date. The dashboard shows an unavailable state when there are no usable records. Weather uses Open-Meteo with an optional MET Norway fallback. [MET Norway API identification requirements](https://api.met.no/doc/FAQ)

## Develop

```sh
npm run build
npm run lint
npm exec --yes --package=tsx -- tsx --test 'src/lib/*.test.ts'
```

The web app uses React, TypeScript, TanStack Start, Vite, and Tailwind CSS. Routes are in [`src/routes/`](src/routes), shared UI is in [`src/components/`](src/components), and provider integrations are in [`src/lib/`](src/lib).

The temporary login switch is in [`src/lib/access.ts`](src/lib/access.ts). When account development resumes, configure the Supabase project and callback URLs, then enable `LOGIN_ENABLED`. Account APIs enforce authentication on the server.

[Android build and signing instructions](android/README.md)
