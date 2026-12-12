<h1 align="center"><img src="docs/images/agrivista-cover.jpg" width="100%" alt="AgriVista — Find the right mandi for your crop"></h1>

<p align="center">
  <strong>README</strong> &nbsp;·&nbsp; <a href="docs/screenshots.md">Screenshots</a> &nbsp;·&nbsp; <a href="docs/product-tour.md">Product tour</a> &nbsp;·&nbsp; <a href="docs/market-calculations.md">Market calculations</a> &nbsp;·&nbsp; <a href="docs/developer-guide.md">Developer guide</a>
</p>

AgriVista helps farmers in India decide where to sell a harvest. Compare the price a mandi reports with the cost of getting there, then check local weather before setting out. The guest dashboard is available in **English, मराठी, and हिन्दी**, and saves preferences in the browser.

## Inside AgriVista

<table>
<tr>
<td width="33%" align="center"><a href="docs/screenshots.md#landing-page"><img src="docs/images/preview-landing.webp" alt="Paddy entry on the AgriVista landing page"><br><strong>Choose a crop</strong></a></td>
<td width="33%" align="center"><a href="docs/screenshots.md#farm-dashboard"><img src="docs/images/preview-dashboard.webp" alt="Bengaluru onion prices on the farm dashboard"><br><strong>Read a market report</strong></a></td>
<td width="33%" align="center"><a href="docs/screenshots.md#weather-and-assistant"><img src="docs/images/preview-weather.webp" alt="Bengaluru weather card with temperature, humidity, wind and rain"><br><strong>Check the weather</strong></a></td>
</tr>
</table>

[Open the full screenshot gallery →](docs/screenshots.md)

## Choosing a mandi

A higher price per quintal can still leave a farmer with less money after transport. AgriVista shows three ways to compare the same load.

| When you want to know… | Look at… |
| --- | --- |
| Which market is closest? | Estimated one-way distance from the selected location. |
| Which market reported the highest price? | The modal price for the crop, its reporting date, and the range between minimum and maximum prices. |
| Which trip leaves the most money? | Estimated sale proceeds after round-trip transport and mandi charges for the entered quantity. |

Prices are quoted in rupees per quintal (100 kg). For a worked example of when a longer trip pays off, see [Market calculations](docs/market-calculations.md).

## Explore the project

- [Product tour](docs/product-tour.md) — follow a sale from crop selection through market comparison, or explore weather and government schemes.
- [Developer guide](docs/developer-guide.md) — run the guest dashboard locally and configure market and weather providers.
- [Contributing](CONTRIBUTING.md) — find the market-data conventions and checks for reviewing a change.

<details>
<summary>Artwork credits</summary>

The [AgriVista mark](public/agrivista-mark.svg) adapts the [original field-and-sun design](https://github.com/tejas764/AgriVista/blob/main/apps/web/src/components/brand-mark.tsx) for the web and Android icons. The [paddy field](public/paddy-field-1200.webp) and [crop illustrations](public/crops/) are generated artwork.

</details>
