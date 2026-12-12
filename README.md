<h1 align="center"><img src="docs/images/agrivista-cover.jpg" width="100%" alt="AgriVista — Find the right mandi for your crop"></h1>

<p align="center">
  <strong>README</strong> &nbsp;·&nbsp; <a href="docs/screenshots.md">Screenshots</a> &nbsp;·&nbsp; <a href="docs/product-tour.md">Product tour</a> &nbsp;·&nbsp; <a href="docs/market-calculations.md">Market calculations</a> &nbsp;·&nbsp; <a href="docs/developer-guide.md">Developer guide</a>
</p>

AgriVista helps farmers in India decide where to sell a harvest. Compare the price a mandi reports with the cost of getting there, then check local weather before setting out. The guest dashboard is available in **English, मराठी, and हिन्दी**, and saves preferences in the browser.

## Our aim

> Help a farmer answer two questions with confidence: **Where should I sell this harvest, and how much will I keep after a season’s work?**

The first question starts with a mandi price, a load size, and the cost of a trip. The second starts months earlier, when the farmer buys seed, hires equipment, or pays for irrigation. Our aim is to connect those decisions in one crop record that a farmer can read and use in their own language.

Today, the guest dashboard supports mandi comparisons, transport estimates, local weather, and a directory of government schemes with links to official portals.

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

## From sowing to sale

The following services are proposals for future development. Each would add a piece of the season’s history to the same crop record.

| Proposed service | How a farmer could use it |
| --- | --- |
| **Crop expense diary** | Start a record at sowing and log seed, fertiliser, irrigation, labour, and machinery costs as they occur. At harvest, add the quantity sold, sale receipts, freight, and mandi charges to see earnings after recorded expenses. |
| **Community machinery lending** | List a tractor or implement for neighbours, request it for particular dates, and agree on a fee or a free loan. Both farmers could track collection, return, and any payment against the same booking. |
| **Government schemes through official APIs** | Discover relevant schemes by state, crop, or activity. Where an official API is available, show eligibility criteria, deadlines, the source, and the date checked, with a link to the government application portal. |
| **AI guidance in the farmer’s language** | Ask in Marathi, Hindi, or another supported language whether a farther mandi is worth the trip. The assistant could use the farmer’s load size and costs, show the dated prices behind its suggestion, and explain what would change the answer. |
| **On-demand farm transport** | Use an Uber-style booking flow to request a truck from a local driver. Enter the pickup point, destination, load weight, and date, compare quotes, then track the booking from driver acceptance to delivery. The final fare could go straight into the crop diary. |

**One record for the season.** An onion grower could open a single timeline and see when a neighbour’s tractor is due back, which truck is collecting the harvest, and how much the sale earned after expenses. Keeping the booking, receipt, and payment together would also make it easier to spot an unpaid balance or avoid counting freight twice.

## Industry mentorship

**Govardhan Govindha**  
*Director, Global Technology Risk Management · Bengaluru*

We thank Govardhan for helping our team choose agriculture as its project domain during our first mentoring discussion on 23 November 2026. That early conversation gave us a starting point for AgriVista. We have since focused the project on a decision farmers face at harvest: whether a better price at another mandi will cover the cost of getting there.

## Explore the project

- [Product tour](docs/product-tour.md) — follow a sale from crop selection through market comparison, or explore weather and government schemes.
- [Developer guide](docs/developer-guide.md) — run the guest dashboard locally and configure market and weather providers.
- [Contributing](CONTRIBUTING.md) — find the market-data conventions and checks for reviewing a change.

<details>
<summary>Artwork credits</summary>

The [AgriVista mark](public/agrivista-mark.svg) adapts the [original field-and-sun design](https://github.com/tejas764/AgriVista/blob/main/apps/web/src/components/brand-mark.tsx) for the web and Android icons. The [paddy field](public/paddy-field-1200.webp) and [crop illustrations](public/crops/) are generated artwork.

</details>
