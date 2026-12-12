# Contributing to AgriVista

Start with the [developer guide](docs/developer-guide.md) for local setup and the [screenshots](docs/screenshots.md) for a visual reference. The [product tour](docs/product-tour.md) describes the workflows available in guest mode.

## Working on market comparisons

Use the [shared market provider](src/lib/market-providers.server.ts) for AGMARKNET records. Preserve the crop, market, unit, and reporting date when changing how prices are displayed. If a provider returns no usable records, show the unavailable state. Keep provider credentials on the server.

For changes to net proceeds, compare the implementation with the [calculation guide](docs/market-calculations.md). Check a load with a known distance and one with missing coordinates. A missing distance should leave the transport estimate unavailable.

## Reviewing an interface change

Describe the user action, the expected result, and the screen affected. For a layout change, include a screenshot and identify the language and viewport used. For a market-data issue, include the commodity, mandi, and reporting date so another contributor can inspect the same record.

Run the relevant checks in the [developer guide](docs/developer-guide.md). In the pull request, record which checks you ran and whether the workflow was exercised with configured providers or in guest mode.
