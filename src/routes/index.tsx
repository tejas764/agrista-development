import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Globe2 } from "lucide-react";
import { BrandLockup } from "@/components/brand";
import { CropPhoto } from "@/components/crop-photo";
import { findCrop, type Lang } from "@/lib/crops";
import { langNames, useLang } from "@/lib/i18n";
import { buildPageHead, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => buildPageHead({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" }),
  component: LandingPage,
});

const featuredCrops = ["onion", "wheat", "cotton", "turmeric"].map((id) => findCrop(id)!);
const paddy = findCrop("paddy")!;

function LandingPage() {
  const { lang, setLang, t } = useLang();
  const hydrated = useHydrated();

  return (
    <div className="vista-landing">
      <header className="vista-mast">
        <div className="vista-wrap vista-mast-inner">
          <Link to="/" aria-label="AgriVista">
            <BrandLockup />
          </Link>
          <nav className="vista-links" aria-label={t("home")}>
            <Link to="/crops">{t("markets")}</Link>
            <Link to="/weather">{t("weather")}</Link>
            <Link to="/schemes">{t("schemes")}</Link>
          </nav>
          <label className="vista-language">
            <Globe2 size={16} aria-hidden="true" />
            <span className="sr-only">{t("language")}</span>
            <select
              value={lang}
              disabled={!hydrated}
              onChange={(event) => setLang(event.target.value as Lang)}
            >
              {Object.entries(langNames).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </label>
        </div>
      </header>

      <main className="vista-wrap">
        <section className="vista-hero" aria-labelledby="hero-title">
          <div className="vista-hero-copy">
            <h1 id="hero-title">
              {t("landingLead")} <em>{t("landingAccent")}</em>
            </h1>
            <p>{t("landingSummary")}</p>
            <div className="vista-actions">
              <Link to="/crops" className="vista-primary">
                {t("compareMandi")} <ArrowRight size={18} />
              </Link>
              <Link to="/home" className="vista-secondary">
                {t("openDashboard")} <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <figure className="vista-field">
            <img
              src="/paddy-field-1200.webp"
              srcSet="/paddy-field-640.webp 640w, /paddy-field-1200.webp 1200w"
              sizes="(min-width: 1250px) 604px, (min-width: 760px) 48vw, 94vw"
              width={1200}
              height={800}
              fetchPriority="high"
              alt={t("paddyField")}
            />
            <figcaption>
              <Link
                to="/crops"
                search={{ crop: paddy.id }}
                aria-label={`${t("viewCrop")} · ${paddy.name[lang]}`}
              >
                {paddy.name[lang]} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </section>

        <section className="vista-explore" aria-labelledby="explore-title">
          <div className="vista-section-head">
            <h2 id="explore-title">{t("exploreCrops")}</h2>
            <Link className="vista-text-link" to="/crops">
              {t("allCrops")} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="vista-featured">
            {featuredCrops.map((crop) => (
              <Link
                key={crop.id}
                to="/crops"
                search={{ crop: crop.id }}
                className="vista-crop-card"
              >
                <div className="vista-crop-art">
                  <CropPhoto crop={crop} />
                </div>
                <div className="vista-crop-label">
                  <div>
                    <p>{t(crop.group)}</p>
                    <h3>{crop.name[lang]}</h3>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="vista-wrap vista-footer">
        <span>© AgriVista</span>
        <nav aria-label={t("aboutApp")}>
          <Link to="/about">{t("aboutApp")}</Link>
          <Link to="/terms">{t("termsLabel")}</Link>
        </nav>
      </footer>
    </div>
  );
}
