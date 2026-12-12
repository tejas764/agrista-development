# Market calculations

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

At the default vehicle rate of ₹35/km, an extra 10 km each way costs ₹700 for the round trip. For a 10-quintal load with mandi charges set to zero, the farther market would need to pay ₹70 more per quintal to break even. This example illustrates the transport calculation. Reported prices in the dashboard come from market records.

## Reading a comparison

Check the reporting date when comparing prices. The dashboard uses records from a common reporting date to identify the best estimated proceeds and requires a transport estimate for that comparison. Missing coordinates can leave a market with a reported price but no net estimate. The distance multiplier approximates road travel, and the vehicle rate can be adjusted to match a local quote.

[Market comparison implementation](../src/routes/_authenticated/markets.tsx) · [Transport calculation](../src/lib/transport.ts)
