<h1 align="center"><img src="../public/agrivista-mark.svg" width="34" height="34" alt=""> &nbsp;Market calculations</h1>

<p align="center">
  <a href="../README.md">README</a> &nbsp;·&nbsp; <a href="screenshots.md">Screenshots</a> &nbsp;·&nbsp; <a href="product-tour.md">Product tour</a> &nbsp;·&nbsp; <strong>Market calculations</strong> &nbsp;·&nbsp; <a href="developer-guide.md">Developer guide</a>
</p>

AgriVista estimates the proceeds from a particular load. The comparison starts with a reported mandi price and deducts the costs of selling that load. Farm production costs fall outside this calculation.

| Step | Calculation |
| --- | --- |
| Gross proceeds | Modal price (₹ per quintal) × quantity (quintals) |
| One-way distance | Straight-line distance between farm and market × 1.3, rounded to whole kilometres with a 1 km minimum |
| Round-trip transport | One-way distance × 2 × vehicle rate (₹ per km), rounded to whole rupees |
| Mandi charges | Gross proceeds × commission and handling percentage ÷ 100, rounded to whole rupees |
| Estimated net proceeds | Gross proceeds − round-trip transport − mandi charges |

## How far is an extra trip worth?

> **₹70 more per quintal** is the break-even price difference for this example trip.

| Extra distance | Extra transport cost | Load | Price increase needed |
| --- | --- | --- | --- |
| 10 km each way | 20 km × ₹35/km = ₹700 | 10 quintals | ₹700 ÷ 10 = **₹70/quintal** |

This example assumes zero mandi charges. To see how an actual market record presents the minimum, modal, and maximum prices, open the [illustrated onion report](screenshots.md#farm-dashboard).

## Reading a comparison

Check the reporting date when comparing prices. The dashboard uses records from a common reporting date to identify the best estimated proceeds and requires a transport estimate for that comparison. Missing coordinates can leave a market with a reported price but no net estimate. The distance multiplier approximates road travel, and the vehicle rate can be adjusted to match a local quote.

[Market comparison implementation](../src/routes/_authenticated/markets.tsx) · [Transport calculation](../src/lib/transport.ts)
