# AgriVista

AgriVista helps Indian farmers decide where to sell a harvest. A distant mandi can offer a higher price per quintal while a nearby one leaves the farmer with more money after the trip. AgriVista compares those outcomes using reported market prices, the quantity for sale, and estimated selling costs.

The dashboard opens in guest mode and supports English, Marathi, and Hindi. Crop, location, language, and accessibility preferences stay in the browser.

## Compare mandis

1. Choose a crop and location. Check the reporting date alongside each market’s minimum, maximum, and modal price.
2. Enter the quantity in quintals and adjust the transport rate and mandi charges to match the planned sale.
3. Sort by distance, price, or estimated net proceeds. Open a market to inspect its reported prices and available price history.

| Calculation | Method |
| --- | --- |
| Gross proceeds | Reported modal price in ₹ per quintal × quantity in quintals |
| Estimated transport | Approximate one-way road distance × 2 × transport rate in ₹ per km, rounded to the nearest rupee |
| Estimated net proceeds | Gross proceeds − estimated transport − commission and handling charges |

Distance is estimated from coordinates. A market needs a transport estimate before AgriVista can calculate net proceeds. Prices carry the source’s reporting date, and the dashboard shows when usable records are unavailable.

## Weather and government schemes

Use GPS or select a location to see current conditions and forecasts. The schemes directory links agricultural programs to their official portals. Account workflows, notifications, AI assistance, crop diagnosis, resource sharing, and administration are paused in this guest build.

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

For database-backed development, use a separate Supabase project and apply the [migrations](supabase/migrations/). The [access switch](src/lib/access.ts) controls guest mode. Configure the project and authentication callback URLs before enabling account access. Keep provider and service-role credentials on the server. [MET Norway identification requirements](https://api.met.no/doc/FAQ)

## Development

The web app uses React, TypeScript, TanStack Start, Vite, and Tailwind CSS. Start with the [market comparison screen](src/routes/_authenticated/markets.tsx), [transport calculation](src/lib/transport.ts), or [market data provider](src/lib/market-providers.server.ts). The Android package has a separate [build and signing guide](android/README.md).

```sh
npm run build
npm run lint
npm exec --yes --package=tsx -- tsx --test 'src/lib/*.test.ts'
```

## Artwork

The [AgriVista mark](public/agrivista-mark.svg) adapts the [original field-and-sun design](https://github.com/tejas764/AgriVista/blob/main/apps/web/src/components/brand-mark.tsx) for the web and Android icons. The [paddy field](public/paddy-field-1200.webp) and [crop illustrations](public/crops/) are generated artwork.
