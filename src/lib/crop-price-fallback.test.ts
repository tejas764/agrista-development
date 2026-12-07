import assert from "node:assert/strict";
import test from "node:test";

import { crops, searchCrops } from "./crops";
import { cropForCommodity, marketCommodityVariants } from "./market-commodity";
import { aggregateMarketPrices } from "./market-providers.server";
import { inr } from "./format";

test("crop search finds localized names and source aliases", () => {
  for (const name of ["cotton", "कापूस", "कपास", "Kapas"]) {
    assert.equal(searchCrops(name)[0]?.id, "cotton");
  }
  assert.deepEqual(searchCrops("unknown commodity"), []);
  assert.equal(searchCrops("").length, crops.length);
});

test("catalogue entries do not advertise a price before a source reports it", () => {
  for (const crop of crops) assert.equal("defaultPrice" in crop, false);
});

test("cropForCommodity finds crop by id, commodity, aliases, or multilingual names", () => {
  assert.equal(cropForCommodity("onion")?.id, "onion");
  assert.equal(cropForCommodity("कांदा")?.id, "onion");
  assert.equal(cropForCommodity("प्याज")?.id, "onion");
  assert.equal(cropForCommodity("tur")?.id, "tur");
  assert.equal(cropForCommodity("Arhar")?.id, "tur");
  assert.equal(cropForCommodity("Chana")?.id, "gram");
  assert.equal(cropForCommodity("bajra")?.id, "bajra");
  assert.equal(cropForCommodity("Pearl Millet")?.id, "bajra");
});

test("marketCommodityVariants places the official commodity name first", () => {
  const turVariants = marketCommodityVariants("tur");
  assert.equal(turVariants[0], "Arhar (Tur/Red Gram)(Whole)");

  const bajraVariants = marketCommodityVariants("bajra");
  assert.equal(bajraVariants[0], "Bajra(Pearl Millet/Cumbu)");
});

test("inr formatter safely handles null, undefined, and valid numbers without breaking", () => {
  assert.equal(inr(null), "—");
  assert.equal(inr(undefined), "—");
  assert.equal(inr(NaN), "—");
  assert.equal(inr(2400), "₹2,400");
  assert.equal(inr(13500), "₹13,500");
});

test("aggregateMarketPrices leaves the result empty without verified records", async () => {
  const result = await aggregateMarketPrices({
    commodity: "Exotic Unlisted Crop",
    state: "Maharashtra",
    district: "Nashik",
  });

  assert.deepEqual(result.records, []);
  assert.deepEqual(result.todayRecords, []);
  assert.equal(result.todayAvailable, false);
  assert.equal(result.latestDate, "");
  assert.equal(result.freshness.level, "unavailable");
});
