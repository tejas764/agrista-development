import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ArrowRight, Check, Minus, Plus, Search, X } from "lucide-react";
import { Screen, TopBar } from "@/components/app-shell";
import { BrandLoader } from "@/components/brand-loader";
import { CropPhoto } from "@/components/crop-photo";
import { LocationCard } from "@/components/location-card";
import { track } from "@/lib/analytics";
import { crops, findCrop, searchCrops } from "@/lib/crops";
import { formatIstDate, inr } from "@/lib/format";
import { useLang } from "@/lib/i18n";
import { useLocationContext } from "@/lib/location";
import { latestPerMarket, marketPricesQuery } from "@/lib/market-queries";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/crops")({
  validateSearch: (search): { crop?: string } => {
    const crop = typeof search["crop"] === "string" ? findCrop(search["crop"]) : undefined;
    return crop ? { crop: crop.id } : {};
  },
  head: () =>
    buildPageHead({
      title: "Choose a Crop & Compare Mandi Prices | AgriVista",
      description:
        "Choose your crop, harvest quantity and district to compare reported APMC mandi prices.",
      path: "/crops",
    }),
  component: CropsPage,
});

// Keep the current lot when moving between the picker and comparison in this tab.
const lastLot = { crop: "onion", quantity: 20 };

function CropsPage() {
  const { t, lang } = useLang();
  const { crop: requestedCrop } = Route.useSearch();
  const navigate = useNavigate();
  const { location } = useLocationContext();
  const crop = findCrop(requestedCrop ?? lastLot.crop) ?? crops[0]!;
  useEffect(() => {
    lastLot.crop = crop.id;
  }, [crop.id]);
  const [search, setSearch] = useState("");
  const [quantity, setQuantity] = useState(() => String(lastLot.quantity));
  const qty = Number(quantity);
  const validQuantity = Number.isInteger(qty) && qty >= 1 && qty <= 500;
  const hasDistrict = Boolean(location?.district && location.state);
  const matches = searchCrops(search);

  const priceQuery = useQuery(
    marketPricesQuery({
      commodity: crop.commodity,
      ...(location?.state ? { state: location.state } : {}),
      ...(location?.district ? { district: location.district } : {}),
    }),
  );
  const record = latestPerMarket(priceQuery.data?.records ?? [])[0];

  function changeQuantity(value: string) {
    setQuantity(value);
    const parsed = Number(value);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 500) lastLot.quantity = parsed;
  }

  return (
    <Screen>
      <TopBar title={t("selectCrop")} back="/home" />
      <main className="crop-workspace">
        <section className="crop-catalogue" aria-labelledby="catalogue-title">
          <div className="crop-heading">
            <h2 id="catalogue-title">{t("exploreCrops")}</h2>
            <a href="#lot-details" className="crop-jump">
              {t("goToQuantity")} <ArrowDown size={15} />
            </a>
          </div>
          <label className="crop-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">{t("cropSearch")}</span>
            <input
              type="search"
              placeholder={t("cropSearchHint")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <div className="crop-grid" aria-label={t("selectCrop")} role="group">
            {matches.map((item) => (
              <button
                key={item.id}
                type="button"
                className="crop-choice"
                aria-pressed={item.id === crop.id}
                onClick={() => {
                  void navigate({
                    to: "/crops",
                    search: { crop: item.id },
                    replace: true,
                    resetScroll: false,
                  });
                  track("crop_selected", { label: item.commodity });
                }}
              >
                <CropPhoto crop={item} />
                {item.id === crop.id && (
                  <span className="crop-check" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
                <span>{item.name[lang]}</span>
              </button>
            ))}
          </div>
          {matches.length === 0 && (
            <div className="crop-empty">
              <p role="status">{t("noCropMatch")}</p>
              <button type="button" onClick={() => setSearch("")}>
                <X size={15} /> {t("clearSearch")}
              </button>
            </div>
          )}
        </section>

        <section
          className="crop-summary"
          id="lot-details"
          tabIndex={-1}
          aria-labelledby="lot-title"
        >
          <div className="crop-lot">
            <header>
              <CropPhoto crop={crop} className="size-14 rounded-xl" />
              <div>
                <p>{t("lotDetails")}</p>
                <h2 id="lot-title">{crop.name[lang]}</h2>
              </div>
            </header>
            <div className="crop-quantity">
              <label htmlFor="lot-quantity">
                {t("quantity")} <small>({t("quintals")})</small>
              </label>
              <div className="crop-stepper">
                <button
                  type="button"
                  aria-label={t("decreaseQty")}
                  disabled={validQuantity && qty === 1}
                  onClick={() =>
                    changeQuantity(
                      String(Math.max(1, (validQuantity ? qty : lastLot.quantity) - 1)),
                    )
                  }
                >
                  <Minus size={16} />
                </button>
                <input
                  id="lot-quantity"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={500}
                  step={1}
                  value={quantity}
                  onChange={(e) => changeQuantity(e.target.value)}
                  aria-invalid={!validQuantity}
                  aria-describedby={!validQuantity ? "quantity-help" : undefined}
                />
                <button
                  type="button"
                  aria-label={t("increaseQty")}
                  disabled={validQuantity && qty === 500}
                  onClick={() =>
                    changeQuantity(
                      String(Math.min(500, (validQuantity ? qty : lastLot.quantity) + 1)),
                    )
                  }
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            {!validQuantity && (
              <p id="quantity-help" className="crop-hint" role="status">
                {t("qtyHint")}
              </p>
            )}
          </div>
          <LocationCard />
          <div className="crop-comparison">
            {!hasDistrict ? (
              <p>{t("pickDistrict")}</p>
            ) : priceQuery.isPending ? (
              <BrandLoader variant="inline" message={t("fetchPrices")} />
            ) : record ? (
              <div className="crop-estimate">
                <div>
                  <span>
                    {t("modalPrice")} · {t("perQuintal")}
                  </span>
                  <strong>{inr(record.modalPrice)}</strong>
                </div>
                {validQuantity && (
                  <div>
                    <span>{t("grossValue")}</span>
                    <strong>{inr(record.modalPrice * qty)}</strong>
                  </div>
                )}
                <p>
                  {record.market} · {t("reported")} {formatIstDate(record.date)}
                </p>
              </div>
            ) : (
              <p>{t("noPrices")}</p>
            )}
            <button
              type="button"
              disabled={!hasDistrict || !validQuantity}
              onClick={() => void navigate({ to: "/markets", search: { crop: crop.id, qty } })}
            >
              {t("compareMarkets")} <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </main>
    </Screen>
  );
}
