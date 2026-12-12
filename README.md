<p align="center"><img src="public/agrivista-mark.svg" width="72" alt=""></p>
<h1 align="center">AgriVista</h1>

<p align="center">
  <strong>README</strong> &nbsp;·&nbsp; <a href="docs/screenshots.md">Screenshots</a> &nbsp;·&nbsp; <a href="docs/product-tour.md">Product tour</a> &nbsp;·&nbsp; <a href="docs/market-calculations.md">Market calculations</a> &nbsp;·&nbsp; <a href="docs/developer-guide.md">Developer guide</a>
</p>

**Where should a farmer sell a harvest?** AgriVista compares reported mandi prices with the cost of getting a crop to market. Farmers can see which market is closest, which reports the highest price per quintal, and which offers the highest estimated proceeds for their load.

| Explore | What you’ll find |
| --- | --- |
| [Screenshots](docs/screenshots.md) | See the landing page, read a Bengaluru onion market report, and explore the weather screen with the assistant panel open. |
| [Product tour](docs/product-tour.md) | Follow a crop from the dashboard to a mandi comparison, then check the forecast before the trip. |
| [Market calculations](docs/market-calculations.md) | See how quantity, distance, transport rate, and mandi charges affect the estimate. |
| [Developer guide](docs/developer-guide.md) | Run the guest dashboard locally, connect data providers, and find the code behind the comparison. |

The dashboard supports English, Marathi, and Hindi. Guest preferences stay in the browser.

## Reading a market report

Prices are quoted in rupees per quintal (100 kg). The reporting date tells you when the market recorded those prices. Before comparing returns, check the crop, location, load size, and transport rate. The [dashboard screenshot](docs/screenshots.md#farm-dashboard) shows how to read the range when only one mandi has reported.

## Artwork

The [AgriVista mark](public/agrivista-mark.svg) adapts the [original field-and-sun design](https://github.com/tejas764/AgriVista/blob/main/apps/web/src/components/brand-mark.tsx) for the web and Android icons. The [paddy field](public/paddy-field-1200.webp) and [crop illustrations](public/crops/) are generated artwork.
