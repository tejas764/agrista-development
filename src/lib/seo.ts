export const SITE_URL = import.meta.env["VITE_SITE_URL"]?.trim().replace(/\/+$/, "") ?? "";
export const SITE_NAME = "MarketMitra";
export const SITE_LOGO_URL = `${SITE_URL}/icon-512.png`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/icon-512.png`;
export const DEFAULT_TITLE = "MarketMitra | Agriculture Intelligence Platform";
export const DEFAULT_DESCRIPTION =
  "MarketMitra brings agricultural information, mandi prices, weather updates, and useful tools together to help farmers make informed decisions.";

export function canonicalUrl(path: string): string {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

type PageHeadOptions = {
  title: string;
  description: string;
  path?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
  scripts?: Array<{ type: string; children: string }>;
};

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  robots,
  scripts,
}: PageHeadOptions) {
  const url = SITE_URL && path ? canonicalUrl(path) : undefined;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: "website" },
    { property: "og:title", content: resolvedOgTitle },
    { property: "og:description", content: resolvedOgDescription },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: resolvedOgTitle },
    { name: "twitter:description", content: resolvedOgDescription },
    { name: "twitter:image", content: ogImage },
  ];

  if (url) {
    meta.push({ property: "og:url", content: url });
  }

  if (robots) {
    meta.push({ name: "robots", content: robots });
  }

  return {
    meta,
    ...(url ? { links: [{ rel: "canonical", href: url }] } : {}),
    ...(scripts && scripts.length > 0 ? { scripts } : {}),
  };
}

export function buildSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: SITE_LOGO_URL,
        },
        description: DEFAULT_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: DEFAULT_DESCRIPTION,
        inLanguage: ["en", "mr", "hi"],
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}
