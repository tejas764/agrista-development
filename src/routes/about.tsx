import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CloudSun, Landmark, Store } from "lucide-react";
import { Screen, TopBar } from "@/components/app-shell";
import { BrandLockup } from "@/components/brand";
import { useLang } from "@/lib/i18n";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About AgriVista | Markets, Weather & Schemes",
      description:
        "How AgriVista helps farmers compare reported mandi prices, check local weather and find agricultural schemes.",
      path: "/about",
    }),
  component: AboutPage,
});

const tools = [
  { to: "/crops", icon: Store, title: "compareMandi", detail: "aboutMarkets" },
  { to: "/weather", icon: CloudSun, title: "weather", detail: "aboutWeather" },
  { to: "/schemes", icon: Landmark, title: "schemes", detail: "aboutSchemes" },
] as const;

function AboutPage() {
  const { t } = useLang();
  return (
    <Screen>
      <TopBar title={t("aboutApp")} back="/home" />
      <main className="mx-auto max-w-4xl py-6 sm:py-10">
        <section className="dashboard-intro">
          <div>
            <BrandLockup />
            <p className="mt-4 max-w-xl text-base leading-relaxed">{t("landingSummary")}</p>
          </div>
        </section>
        <div className="grid gap-3">
          {tools.map(({ to, icon: Icon, title, detail }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex-1">
                <h2 className="text-base font-bold">{t(title)}</h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {t(detail)}
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <Link to="/home" className="dashboard-compare mt-6">
          {t("openDashboard")} <ArrowUpRight size={16} />
        </Link>
      </main>
    </Screen>
  );
}
